import json
import hashlib
import secrets
import sqlite3
import time
import uuid
from app.config import DATABASE_PATH

def connect() -> sqlite3.Connection:
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DATABASE_PATH)
    db.row_factory = sqlite3.Row
    return db

def initialize() -> None:
    with connect() as db:
        db.execute("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
        db.execute("""CREATE TABLE IF NOT EXISTS conversations (
            id TEXT PRIMARY KEY, title TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)""")
        db.execute("""CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT, conversation_id TEXT,
            role TEXT NOT NULL, content TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(conversation_id) REFERENCES conversations(id))""")
        db.execute("""CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE,
            password_hash TEXT NOT NULL, password_salt TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('admin', 'user')),
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)""")
        db.execute("""CREATE TABLE IF NOT EXISTS devices (
            id TEXT PRIMARY KEY, user_id TEXT NOT NULL, label TEXT NOT NULL,
            user_agent TEXT NOT NULL DEFAULT '', first_seen REAL NOT NULL,
            last_seen REAL NOT NULL, revoked_at REAL,
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)""")
        db.execute("""CREATE TABLE IF NOT EXISTS auth_sessions (
            token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL,
            expires_at REAL NOT NULL, device_id TEXT,
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY(device_id) REFERENCES devices(id) ON DELETE CASCADE)""")
        session_columns = {row["name"] for row in db.execute("PRAGMA table_info(auth_sessions)")}
        if "device_id" not in session_columns:
            db.execute("ALTER TABLE auth_sessions ADD COLUMN device_id TEXT")
        db.execute("""CREATE TABLE IF NOT EXISTS user_settings (
            user_id TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL,
            PRIMARY KEY(user_id, key),
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)""")
        db.execute("""CREATE TABLE IF NOT EXISTS user_data (
            user_id TEXT NOT NULL, key TEXT NOT NULL, payload TEXT NOT NULL,
            PRIMARY KEY(user_id, key),
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)""")

def read_settings(user_id: str) -> dict:
    with connect() as db:
        rows = db.execute(
            "SELECT key, value FROM user_settings WHERE user_id = ?", (user_id,)
        ).fetchall()
    result = {}
    for row in rows:
        try:
            result[row["key"]] = json.loads(row["value"])
        except json.JSONDecodeError:
            result[row["key"]] = row["value"]
    return result

def write_settings(user_id: str, values: dict) -> dict:
    with connect() as db:
        for key, value in values.items():
            db.execute(
                "INSERT INTO user_settings(user_id, key, value) VALUES(?, ?, ?) "
                "ON CONFLICT(user_id, key) DO UPDATE SET value=excluded.value",
                (user_id, key, json.dumps(value)),
            )
    return read_settings(user_id)

def _password_record(password: str) -> tuple[str, str]:
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=16384, r=8, p=1)
    return salt.hex(), digest.hex()

def _user_record(row: sqlite3.Row) -> dict:
    return {"id": row["id"], "email": row["email"], "role": row["role"]}

def user_count() -> int:
    with connect() as db:
        return int(db.execute("SELECT COUNT(*) FROM users").fetchone()[0])

def create_first_admin(email: str, password: str) -> dict | None:
    salt, password_hash = _password_record(password)
    with connect() as db:
        db.execute("BEGIN IMMEDIATE")
        if db.execute("SELECT 1 FROM users LIMIT 1").fetchone():
            return None
        user_id = str(uuid.uuid4())
        db.execute(
            "INSERT INTO users(id, email, password_hash, password_salt, role) VALUES(?, ?, ?, ?, 'admin')",
            (user_id, email, password_hash, salt),
        )
        legacy_settings = db.execute("SELECT key, value FROM settings").fetchall()
        for setting in legacy_settings:
            db.execute(
                "INSERT INTO user_settings(user_id, key, value) VALUES(?, ?, ?)",
                (user_id, setting["key"], setting["value"]),
            )
        return {"id": user_id, "email": email, "role": "admin"}

def create_user(email: str, password: str, role: str = "user") -> dict:
    salt, password_hash = _password_record(password)
    user_id = str(uuid.uuid4())
    with connect() as db:
        db.execute(
            "INSERT INTO users(id, email, password_hash, password_salt, role) VALUES(?, ?, ?, ?, ?)",
            (user_id, email, password_hash, salt, role),
        )
        row = db.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    return _user_record(row)

def authenticate_user(email: str, password: str) -> dict | None:
    with connect() as db:
        row = db.execute("SELECT * FROM users WHERE email = ? COLLATE NOCASE", (email,)).fetchone()
    if not row:
        return None
    salt = bytes.fromhex(row["password_salt"])
    digest = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=16384, r=8, p=1)
    if not secrets.compare_digest(digest.hex(), row["password_hash"]):
        return None
    return _user_record(row)

def create_session(user_id: str, user_agent: str = "", lifetime_seconds: int = 1209600) -> str:
    token = secrets.token_urlsafe(32)
    token_hash = hashlib.sha256(token.encode("ascii")).hexdigest()
    now = time.time()
    agent = user_agent[:500]
    lowered = agent.lower()
    if "android" in lowered:
        label = "Android device"
    elif "iphone" in lowered or "ipad" in lowered:
        label = "Apple mobile device"
    elif "windows" in lowered:
        label = "Windows computer"
    elif "macintosh" in lowered or "mac os" in lowered:
        label = "Mac computer"
    elif "linux" in lowered:
        label = "Linux computer"
    else:
        label = "Web browser"
    device_id = str(uuid.uuid4())
    with connect() as db:
        db.execute(
            "INSERT INTO devices(id, user_id, label, user_agent, first_seen, last_seen) VALUES(?, ?, ?, ?, ?, ?)",
            (device_id, user_id, label, agent, now, now),
        )
        db.execute(
            "INSERT INTO auth_sessions(token_hash, user_id, expires_at, device_id) VALUES(?, ?, ?, ?)",
            (token_hash, user_id, now + lifetime_seconds, device_id),
        )
    return token

def get_session_user(token: str) -> dict | None:
    token_hash = hashlib.sha256(token.encode("ascii")).hexdigest()
    now = time.time()
    with connect() as db:
        row = db.execute(
            """SELECT users.id, users.email, users.role, auth_sessions.device_id
               FROM auth_sessions JOIN users ON users.id = auth_sessions.user_id
               LEFT JOIN devices ON devices.id = auth_sessions.device_id
               WHERE auth_sessions.token_hash = ? AND auth_sessions.expires_at > ?
                 AND (devices.id IS NULL OR devices.revoked_at IS NULL)""",
            (token_hash, now),
        ).fetchone()
        if row and row["device_id"]:
            db.execute("UPDATE devices SET last_seen = ? WHERE id = ?", (now, row["device_id"]))
    if not row:
        return None
    user = _user_record(row)
    user["device_id"] = row["device_id"]
    return user

def delete_session(token: str) -> None:
    token_hash = hashlib.sha256(token.encode("ascii")).hexdigest()
    with connect() as db:
        db.execute("DELETE FROM auth_sessions WHERE token_hash = ?", (token_hash,))

def list_users() -> list[dict]:
    with connect() as db:
        rows = db.execute("SELECT id, email, role, created_at FROM users ORDER BY created_at, email").fetchall()
    return [dict(row) for row in rows]

def read_user_data(user_id: str, key: str) -> object | None:
    with connect() as db:
        row = db.execute(
            "SELECT payload FROM user_data WHERE user_id = ? AND key = ?",
            (user_id, key),
        ).fetchone()
    return json.loads(row["payload"]) if row else None

def write_user_data(user_id: str, key: str, payload: object) -> None:
    with connect() as db:
        db.execute(
            """INSERT INTO user_data(user_id, key, payload) VALUES(?, ?, ?)
               ON CONFLICT(user_id, key) DO UPDATE SET payload=excluded.payload""",
            (user_id, key, json.dumps(payload, ensure_ascii=False)),
        )


def list_user_devices(user_id: str, current_device_id: str | None = None) -> list[dict]:
    now = time.time()
    with connect() as db:
        rows = db.execute(
            """SELECT d.id, d.label, d.user_agent, d.first_seen, d.last_seen,
                      CASE WHEN EXISTS (
                          SELECT 1 FROM auth_sessions s
                          WHERE s.device_id = d.id AND s.expires_at > ?
                      ) THEN 1 ELSE 0 END AS active
               FROM devices d
               WHERE d.user_id = ? AND d.revoked_at IS NULL
               ORDER BY d.last_seen DESC""",
            (now, user_id),
        ).fetchall()
    return [{**dict(row), "is_current": row["id"] == current_device_id} for row in rows]


def revoke_user_device(user_id: str, device_id: str) -> bool:
    now = time.time()
    with connect() as db:
        row = db.execute(
            "SELECT id FROM devices WHERE id = ? AND user_id = ? AND revoked_at IS NULL",
            (device_id, user_id),
        ).fetchone()
        if not row:
            return False
        db.execute("UPDATE devices SET revoked_at = ? WHERE id = ?", (now, device_id))
        db.execute("DELETE FROM auth_sessions WHERE device_id = ?", (device_id,))
    return True


def list_all_devices(current_device_id: str | None = None) -> list[dict]:
    now = time.time()
    with connect() as db:
        rows = db.execute(
            """SELECT d.id, d.user_id, users.email AS account_email, users.role AS account_role,
                      d.label, d.user_agent, d.first_seen, d.last_seen,
                      CASE WHEN EXISTS (
                          SELECT 1 FROM auth_sessions s
                          WHERE s.device_id = d.id AND s.expires_at > ?
                      ) THEN 1 ELSE 0 END AS active
               FROM devices d JOIN users ON users.id = d.user_id
               WHERE d.revoked_at IS NULL
               ORDER BY d.last_seen DESC""",
            (now,),
        ).fetchall()
    return [{**dict(row), "is_current": row["id"] == current_device_id} for row in rows]


def revoke_any_device(device_id: str) -> bool:
    now = time.time()
    with connect() as db:
        row = db.execute(
            "SELECT id FROM devices WHERE id = ? AND revoked_at IS NULL",
            (device_id,),
        ).fetchone()
        if not row:
            return False
        db.execute("UPDATE devices SET revoked_at = ? WHERE id = ?", (now, device_id))
        db.execute("DELETE FROM auth_sessions WHERE device_id = ?", (device_id,))
    return True
