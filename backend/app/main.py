import hmac
import json
import sqlite3
import ast
from io import BytesIO
from zipfile import BadZipFile, ZipFile

from docx import Document
from docx.opc.exceptions import PackageNotFoundError
from fastapi import Depends, FastAPI, File, HTTPException, Request, Response, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from app.config import API_PREFIX, COOKIE_SECURE, CORS_ORIGINS, GROQ_API_KEY, NORTH_SETUP_KEY
from app.schemas import (
    AccountCredentials,
    ChatRequest,
    ChatResponse,
    ConversationHistoryUpdate,
    SettingsUpdate,
    SetupRequest,
    PythonCheckRequest,
    SpeechRequest,
    UserCreate,
    WorkspaceUpdate,
)
from app.services.ai_router import generate_reply
from app.storage.database import (
    authenticate_user,
    create_first_admin,
    create_session,
    create_user,
    delete_session,
    get_session_user,
    initialize,
    list_users,
    read_settings,
    read_user_data,
    user_count,
    write_settings,
    write_user_data,
    list_user_devices,
    revoke_user_device,
    list_all_devices,
    revoke_any_device,
)

app = FastAPI(title="NORTH API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type"],
)

@app.on_event("startup")
def startup() -> None:
    initialize()

@app.get(f"{API_PREFIX}/health")
def health() -> dict:
    return {
        "status": "online",
        "service": "north-api",
        "intelligence": "hybrid",
        "cloud_provider_configured": bool(GROQ_API_KEY),
        "voice_output_configured": bool(GROQ_API_KEY),
    }

def current_user(request: Request) -> dict:
    token = request.cookies.get("north_session")
    user = get_session_user(token) if token else None
    if not user:
        raise HTTPException(status_code=401, detail="Sign in to continue.")
    return user

def set_session_cookie(response: Response, user_id: str, request: Request) -> dict:
    token = create_session(user_id, request.headers.get("user-agent", ""))
    response.set_cookie(
        "north_session",
        token,
        max_age=1209600,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite="strict",
        path="/",
    )
    user = get_session_user(token)
    if not user:
        raise HTTPException(status_code=500, detail="Could not establish an account session.")
    return user

@app.get(f"{API_PREFIX}/auth/session")
def auth_session(request: Request) -> dict:
    token = request.cookies.get("north_session")
    user = get_session_user(token) if token else None
    return {
        "authenticated": bool(user),
        "user": user,
        "setup_available": user_count() == 0 and bool(NORTH_SETUP_KEY),
    }

@app.post(f"{API_PREFIX}/auth/setup")
def setup_admin(payload: SetupRequest, request: Request, response: Response) -> dict:
    if not NORTH_SETUP_KEY or not hmac.compare_digest(payload.setup_key, NORTH_SETUP_KEY):
        raise HTTPException(status_code=403, detail="Initial account setup is not authorized.")
    user = create_first_admin(payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=409, detail="Initial account setup has already been completed.")
    return {"authenticated": True, "user": set_session_cookie(response, user["id"], request)}

@app.post(f"{API_PREFIX}/auth/login")
def login(payload: AccountCredentials, request: Request, response: Response) -> dict:
    user = authenticate_user(payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Email or password is incorrect.")
    return {"authenticated": True, "user": set_session_cookie(response, user["id"], request)}

@app.post(f"{API_PREFIX}/auth/logout")
def logout(request: Request, response: Response) -> dict:
    token = request.cookies.get("north_session")
    if token:
        delete_session(token)
    response.delete_cookie("north_session", path="/", httponly=True, secure=COOKIE_SECURE, samesite="strict")
    return {"authenticated": False}

@app.get(f"{API_PREFIX}/admin/users")
def get_users(user: dict = Depends(current_user)) -> list[dict]:
    if user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Administrator access is required.")
    return list_users()

@app.get(f"{API_PREFIX}/devices")
def get_devices(user: dict = Depends(current_user)) -> list[dict]:
    return list_user_devices(user["id"], user.get("device_id"))


@app.delete(f"{API_PREFIX}/devices/{{device_id}}")
def delete_device(device_id: str, user: dict = Depends(current_user)) -> dict:
    if device_id == user.get("device_id"):
        raise HTTPException(status_code=409, detail="Use Sign out to end the current device session.")
    if not revoke_user_device(user["id"], device_id):
        raise HTTPException(status_code=404, detail="Device not found or already revoked.")
    return {"revoked": True}


@app.get(f"{API_PREFIX}/admin/devices")
def get_all_devices(user: dict = Depends(current_user)) -> list[dict]:
    if user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Administrator access is required.")
    return list_all_devices(user.get("device_id"))


@app.delete(f"{API_PREFIX}/admin/devices/{{device_id}}")
def admin_revoke_device(device_id: str, user: dict = Depends(current_user)) -> dict:
    if user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Administrator access is required.")
    if device_id == user.get("device_id"):
        raise HTTPException(status_code=409, detail="Use Sign out to end the current device session.")
    if not revoke_any_device(device_id):
        raise HTTPException(status_code=404, detail="Device not found or already revoked.")
    return {"revoked": True}


@app.get(f"{API_PREFIX}/workspace")
def get_workspace(user: dict = Depends(current_user)) -> dict:
    return {"payload": read_user_data(user["id"], "workspace") or {}}

@app.patch(f"{API_PREFIX}/workspace")
def save_workspace(request: WorkspaceUpdate, user: dict = Depends(current_user)) -> dict:
    if len(json.dumps(request.payload, ensure_ascii=False).encode("utf-8")) > 10_000_000:
        raise HTTPException(status_code=413, detail="Workspace data exceeds the 10 MB limit.")
    write_user_data(user["id"], "workspace", request.payload)
    return {"saved": True}

@app.get(f"{API_PREFIX}/conversations")
def get_conversations(user: dict = Depends(current_user)) -> dict:
    return {"payload": read_user_data(user["id"], "conversations") or []}

@app.patch(f"{API_PREFIX}/conversations")
def save_conversations(request: ConversationHistoryUpdate, user: dict = Depends(current_user)) -> dict:
    if len(json.dumps(request.payload, ensure_ascii=False).encode("utf-8")) > 5_000_000:
        raise HTTPException(status_code=413, detail="Conversation history exceeds the 5 MB limit.")
    write_user_data(user["id"], "conversations", request.payload)
    return {"saved": True}

@app.post(f"{API_PREFIX}/admin/users", status_code=201)
def add_user(payload: UserCreate, user: dict = Depends(current_user)) -> dict:
    if user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Administrator access is required.")
    try:
        return create_user(payload.email, payload.password)
    except sqlite3.IntegrityError as error:
        raise HTTPException(status_code=409, detail="An account with that email already exists.") from error

@app.post(f"{API_PREFIX}/chat", response_model=ChatResponse, dependencies=[Depends(current_user)])
async def chat(request: ChatRequest) -> ChatResponse:
    history = [
        {"role": item.role, "content": item.content}
        for item in request.history
    ]
    reply, provider, offline = await generate_reply(
        request.message,
        history=history,
        force_offline=request.offline_mode,
    )
    return ChatResponse(reply=reply, provider=provider, offline=offline)

@app.post(f"{API_PREFIX}/audio/speech", dependencies=[Depends(current_user)])
async def speech(request: SpeechRequest) -> Response:
    if not GROQ_API_KEY:
        raise HTTPException(status_code=503, detail="Voice output is not configured on the NORTH backend.")

    import httpx

    try:
        async with httpx.AsyncClient(timeout=45) as client:
            response = await client.post(
                "https://api.groq.com/openai/v1/audio/speech",
                headers={"Authorization": f"Bearer {GROQ_API_KEY}"},
                json={
                    "model": "canopylabs/orpheus-v1-english",
                    "input": request.text,
                    "voice": request.voice,
                    "response_format": "wav",
                },
            )
            response.raise_for_status()
    except httpx.HTTPStatusError as error:
        raise HTTPException(status_code=502, detail="The voice provider rejected the audio request.") from error
    except httpx.HTTPError as error:
        raise HTTPException(status_code=502, detail="The voice provider could not generate audio.") from error

    return Response(
        content=response.content,
        media_type="audio/wav",
        headers={"Content-Disposition": 'attachment; filename="north-voice.wav"'},
    )

@app.post(f"{API_PREFIX}/documents/word/extract", dependencies=[Depends(current_user)])
async def extract_word_document(file: UploadFile = File(...)) -> dict:
    if not file.filename or not file.filename.lower().endswith(".docx"):
        raise HTTPException(status_code=415, detail="Only .docx Word documents are supported.")
    content = await file.read(5_000_001)
    if len(content) > 5_000_000:
        raise HTTPException(status_code=413, detail="Word documents must be 5 MB or smaller.")
    try:
        with ZipFile(BytesIO(content)) as archive:
            entries = archive.infolist()
            expanded_size = sum(entry.file_size for entry in entries)
            if (
                "word/document.xml" not in archive.namelist()
                or len(entries) > 500
                or expanded_size > 20_000_000
            ):
                raise HTTPException(status_code=400, detail="The Word document is malformed or too large to inspect.")
        document = Document(BytesIO(content))
    except (BadZipFile, PackageNotFoundError, ValueError) as error:
        raise HTTPException(status_code=400, detail="The Word document could not be read.") from error

    text = "\n".join(paragraph.text for paragraph in document.paragraphs)
    table_text = "\n".join(
        "\t".join(cell.text for cell in row.cells)
        for table in document.tables
        for row in table.rows
    )
    extracted = "\n".join(part for part in (text, table_text) if part).strip()
    return {"filename": file.filename, "text": extracted[:1_000_000]}

@app.post(f"{API_PREFIX}/python/check", dependencies=[Depends(current_user)])
def check_python(request: PythonCheckRequest) -> dict:
    try:
        ast.parse(request.source, mode="exec")
    except SyntaxError as error:
        return {
            "valid": False,
            "message": error.msg,
            "line": error.lineno,
            "column": error.offset,
        }
    except ValueError as error:
        raise HTTPException(status_code=400, detail="Python source could not be parsed.") from error
    return {"valid": True, "message": "Python syntax is valid. NORTH does not execute Python code."}

@app.get(f"{API_PREFIX}/settings")
def get_settings(user: dict = Depends(current_user)) -> dict:
    return read_settings(user["id"])

@app.patch(f"{API_PREFIX}/settings")
def patch_settings(request: SettingsUpdate, user: dict = Depends(current_user)) -> dict:
    updates = request.model_dump(exclude_none=True)
    allowed = {"theme", "accent", "response_style", "font_scale", "font_family", "voice_name", "offline_mode"}
    if set(updates) - allowed:
        raise HTTPException(status_code=400, detail="Unsupported settings field.")
    if "theme" in updates and updates["theme"] not in {"dark", "obsidian", "light"}:
        raise HTTPException(status_code=400, detail="Unsupported theme.")
    if "font_scale" in updates and updates["font_scale"] not in {0.9, 1.0, 1.1, 1.2}:
        raise HTTPException(status_code=400, detail="Unsupported text size.")
    if "accent" in updates and (
        not isinstance(updates["accent"], str)
        or len(updates["accent"]) != 7
        or not updates["accent"].startswith("#")
        or any(char not in "0123456789abcdefABCDEF" for char in updates["accent"][1:])
    ):
        raise HTTPException(status_code=400, detail="Accent must be a six-digit hex color.")
    return write_settings(user["id"], updates)
