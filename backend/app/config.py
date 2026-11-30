from __future__ import annotations
import os
from pathlib import Path
from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parents[1]
ROOT_DIR = BACKEND_DIR.parent
load_dotenv(BACKEND_DIR / ".env")

DATA_DIR = Path(os.getenv("NORTH_DATA_DIR", ROOT_DIR / "data"))
DATABASE_PATH = Path(os.getenv("NORTH_DATABASE_PATH", DATA_DIR / "north.db"))
API_PREFIX = "/api"
GROQ_API_KEY = os.getenv("NORTH_GROQ_API_KEY", "").strip()
GROQ_MODEL = os.getenv("NORTH_GROQ_MODEL", "openai/gpt-oss-120b").strip()
NORTH_SETUP_KEY = os.getenv("NORTH_SETUP_KEY", "").strip()
COOKIE_SECURE = os.getenv("NORTH_COOKIE_SECURE", "false").strip().lower() == "true"
CORS_ORIGINS = [
    item.strip() for item in os.getenv(
        "NORTH_CORS_ORIGINS",
        "http://localhost:5500,http://127.0.0.1:5500,http://localhost:4173,http://127.0.0.1:4173"
    ).split(",") if item.strip()
]
