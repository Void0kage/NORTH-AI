from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.config import API_PREFIX, CORS_ORIGINS, GROQ_API_KEY
from app.schemas import ChatRequest, ChatResponse, SettingsUpdate
from app.services.ai_router import generate_reply
from app.storage.database import initialize, read_settings, write_settings

app = FastAPI(title="NORTH API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH"],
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
    }

@app.post(f"{API_PREFIX}/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    reply, provider, offline = await generate_reply(request.message)
    return ChatResponse(reply=reply, provider=provider, offline=offline)

@app.get(f"{API_PREFIX}/settings")
def get_settings() -> dict:
    return read_settings()

@app.patch(f"{API_PREFIX}/settings")
def patch_settings(request: SettingsUpdate) -> dict:
    updates = request.model_dump(exclude_none=True)
    allowed = {"theme", "accent", "response_style"}
    if set(updates) - allowed:
        raise HTTPException(status_code=400, detail="Unsupported settings field.")
    return write_settings(updates)
