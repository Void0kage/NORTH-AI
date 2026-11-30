from __future__ import annotations
import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = Path(os.getenv("NORTH_DATA_DIR", ROOT_DIR / "data"))
DATABASE_PATH = Path(os.getenv("NORTH_DATABASE_PATH", DATA_DIR / "north.db"))
API_PREFIX = "/api"
GROQ_API_KEY = os.getenv("NORTH_GROQ_API_KEY", "").strip()
GROQ_MODEL = os.getenv("NORTH_GROQ_MODEL", "openai/gpt-oss-120b").strip()
CORS_ORIGINS = [
    item.strip() for item in os.getenv(
        "NORTH_CORS_ORIGINS",
        "http://localhost:5500,http://127.0.0.1:5500"
    ).split(",") if item.strip()
]
