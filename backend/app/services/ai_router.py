from __future__ import annotations
import httpx
from app.config import GROQ_API_KEY, GROQ_MODEL

GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"

def offline_reply(message: str) -> str:
    text = message.strip().lower()
    if text in {"help", "what can you do"}:
        return ("NORTH is in offline mode. Basic built-in guidance is available, "
                "but cloud reasoning is not configured.")
    if "open settings" in text:
        return "I can identify the Settings destination. Use the Settings navigation item while offline."
    return ("NORTH is offline from its cloud intelligence provider. "
            "Your message has not been sent anywhere. Configure a provider for full AI responses.")

async def generate_reply(message: str) -> tuple[str, str, bool]:
    if not GROQ_API_KEY:
        return offline_reply(message), "offline-rules", True
    headers = {"Authorization": f"Bearer {GROQ_API_KEY}"}
    payload = {
        "model": GROQ_MODEL,
        "messages": [
            {"role": "system", "content":
             "You are NORTH, a clear personal intelligence assistant. Use approved tools only. "
             "Never claim an action succeeded unless the application confirms it."},
            {"role": "user", "content": message},
        ],
        "temperature": 0.5,
        "max_tokens": 1200,
    }
    try:
        async with httpx.AsyncClient(timeout=45) as client:
            response = await client.post(GROQ_ENDPOINT, headers=headers, json=payload)
            response.raise_for_status()
            data = response.json()
        return data["choices"][0]["message"]["content"], "groq", False
    except (httpx.HTTPError, KeyError, IndexError, TypeError, ValueError):
        return offline_reply(message), "offline-rules", True
