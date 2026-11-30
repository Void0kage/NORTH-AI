import re
from typing import Literal
from pydantic import BaseModel, Field, field_validator

class ChatHistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=12000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=12000)
    conversation_id: str | None = Field(default=None, max_length=128)
    history: list[ChatHistoryMessage] = Field(default_factory=list, max_length=16)
    offline_mode: bool = False

class ChatResponse(BaseModel):
    reply: str
    provider: str
    offline: bool

class SettingsUpdate(BaseModel):
    theme: str | None = None
    accent: str | None = None
    response_style: str | None = None
    font_scale: float | None = Field(default=None, ge=0.9, le=1.2)
    font_family: str | None = Field(default=None, pattern="^(system|serif|mono)$")
    voice_name: str | None = Field(default=None, pattern="^(hannah|troy|austin)$")
    offline_mode: bool | None = None

class SpeechRequest(BaseModel):
    text: str = Field(min_length=1, max_length=4000)
    voice: str = Field(default="hannah", pattern="^(hannah|troy|austin)$")

class AccountCredentials(BaseModel):
    email: str = Field(min_length=5, max_length=254)
    password: str = Field(min_length=12, max_length=128)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        normalized = value.strip().lower()
        if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", normalized):
            raise ValueError("Enter a valid email address.")
        return normalized

class SetupRequest(AccountCredentials):
    setup_key: str = Field(min_length=24, max_length=256)

class UserCreate(AccountCredentials):
    pass

class WorkspaceUpdate(BaseModel):
    payload: dict

class ConversationHistoryUpdate(BaseModel):
    payload: list[dict]

class PythonCheckRequest(BaseModel):
    source: str = Field(min_length=1, max_length=500000)
