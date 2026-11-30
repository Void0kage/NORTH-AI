# NORTH AI

NORTH is a personal intelligence workspace with hybrid intelligence, permission-based actions and an adaptive desktop/mobile interface.

## Architecture

- index.html: single frontend entry point.
- frontend/assets: interface styles, application logic and API client.
- backend/app: FastAPI backend, AI routing, permissions and SQLite storage.
- config: non-secret defaults.
- docs: architecture and implementation notes.

## Run the backend

From the repository root:

~~~bash
cd backend
python -m venv .venv
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
~~~

Set NORTH_GROQ_API_KEY in the backend environment to enable cloud responses. Without it, NORTH uses its limited offline rules fallback. Never put provider keys in frontend files or commit a real .env.

## Frontend

Serve the repository root with a static development server and open index.html. Configure window.NORTH_API_BASE before frontend/assets/js/api.js if the API is hosted at a different origin.

See docs/ARCHITECTURE.md. Features will be implemented and tested in small stages.
