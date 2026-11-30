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
