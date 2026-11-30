from pydantic import BaseModel, Field

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=12000)
    conversation_id: str | None = None

class ChatResponse(BaseModel):
    reply: str
    provider: str
    offline: bool

class SettingsUpdate(BaseModel):
    theme: str | None = None
    accent: str | None = None
    response_style: str | None = None
