# NORTH architecture

## Confirmed product decisions

- **Intelligence: hybrid.** Cloud inference is available through a configured provider. Basic built-in guidance remains available offline. A local language model is a later optional component, not falsely advertised as installed.
- **Permissions: permission-based.** Navigation and read-only actions may run automatically. Destructive, external, account, system and code-execution actions require explicit confirmation. Unknown actions are denied.
- **Interface: adaptive.** The existing interface is retained as the design source and progressively separated into responsive frontend assets and API-backed features.

## Current layers

1. Root index.html: single application entry point.
2. frontend/assets: extracted styles, interface logic and API client.
3. backend/app: FastAPI service, hybrid AI router, permission policy and SQLite storage.
4. config: versioned non-secret defaults.
5. data: runtime database location; private user data is not committed.
6. docs and backend/tests: architecture notes and initial policy tests.

## Security boundaries

- Provider credentials stay on the server in environment variables.
- Browser code must not execute arbitrary code with eval or new Function.
- API actions must be explicitly modelled and checked by the permission policy.
- An AI-generated statement is not proof that an operation succeeded.

## Accounts and local capabilities

- The first administrator is provisioned once with `NORTH_SETUP_KEY`; subsequent accounts are administrator-created.
- Passwords are stored as salted scrypt hashes. Session tokens are random, stored hashed in SQLite, and delivered in HttpOnly, SameSite cookies.
- Settings, conversation history, and workspace state are scoped by the authenticated account in SQLite.
- A selected `.docx` is parsed in memory with a bounded upload and archive-expansion limit; uploaded file contents are not stored by the extraction endpoint.
- HTML previews are explicitly user-triggered and run in a sandboxed iframe with a restrictive Content Security Policy.
- Python source is syntax-checked with `ast.parse`; it is never evaluated. Running arbitrary Python requires a separately deployed OS/container sandbox with filesystem and network isolation.
- Voice audio is generated only after an explicit user action. The selected reply text is sent to the configured Groq TTS endpoint and returned as a WAV download.

## Responsive design

- Dashboard widget toggles are omitted from the screen; the overview widgets remain enabled by default.
- Text uses viewport-aware sizing with selectable font scale and family in Settings → Appearance.
- The full stylesheet is downloadable from Settings, and a second action exports the current typography/accent overrides.
