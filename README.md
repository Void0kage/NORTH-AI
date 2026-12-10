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

Copy `backend/.env.example` to `backend/.env` and set a unique `NORTH_SETUP_KEY` (at least 24 characters) before starting the API. The first administrator uses this key once from the sign-in screen; that administrator can then add other accounts. User passwords are hashed and sessions are HttpOnly cookies. Set `NORTH_COOKIE_SECURE=true` when serving over HTTPS. Never commit a real `.env`.

Set `NORTH_GROQ_API_KEY` in the backend environment to enable cloud responses and on-demand voice audio. NORTH sends reply text for speech generation only after the user chooses the voice action. Without the key, the text-to-speech action reports that voice output is unavailable.

## Frontend

Serve the repository root with a static development server and open `index.html`. For local development, the frontend connects to the API on port 8000. Configure `window.NORTH_API_BASE` before `frontend/assets/js/api.js` for another API origin and add the frontend origin to `NORTH_CORS_ORIGINS`.

Workspace files, settings, and conversation history are stored per account in SQLite. The Settings Centre includes Connected Devices: each successful sign-in creates a device session record, the account can view its own sessions, and it can revoke other sessions. Device records are identified from the browser's User-Agent string and are not hardware-level identity proof. Revoking a session invalidates its server-side session immediately. Imported files are limited to 5 MB; supported formats include text/Markdown, HTML, Python source, common source files, DOCX text extraction, and raster images. HTML preview runs in a sandboxed iframe with external network resources blocked. Python files can be syntax-checked, but NORTH does not execute Python code. Browser JavaScript execution is disabled.

The overview's widget toggle strip has been removed to give content more room. Typography can be changed in Settings → Appearance. Use its links to download the full stylesheet or export your current font/accent settings.

The application shell is cached by the service worker for repeat visits. If the API cannot be reached, NORTH opens an isolated offline guest workspace stored separately on the device. Offline rules mode bypasses cloud inference and provides only basic built-in responses; it is not a bundled local language model. Guest data is not synced to an account.

Public self-registration is not enabled yet. Before enabling it, configure email verification and registration abuse controls; the current first-admin setup and administrator-created account flow remain in place. Suggested next additions: public registration with verified email, account recovery and admin password reset, encrypted backups, per-account data export/deletion, and a real OS-level isolated Python runtime before enabling Python execution.

See docs/ARCHITECTURE.md. Features will be implemented and tested in small stages.
