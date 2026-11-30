"""Permission policy: allow low-risk navigation and reading; gate sensitive actions."""
from dataclasses import dataclass

CONFIRMATION_REQUIRED = {
    "delete", "external_send", "code_execution", "system_command", "account_change"
}
ALLOWED_AUTOMATIC = {"navigate", "read", "search", "theme_change", "view_settings"}

@dataclass(frozen=True)
class PermissionDecision:
    allowed: bool
    requires_confirmation: bool
    reason: str

def evaluate_action(action: str, confirmed: bool = False) -> PermissionDecision:
    normalized = action.strip().lower()
    if normalized in ALLOWED_AUTOMATIC:
        return PermissionDecision(True, False, "Allowed by the automatic-action policy.")
    if normalized in CONFIRMATION_REQUIRED:
        if confirmed:
            return PermissionDecision(True, False, "User confirmation supplied.")
        return PermissionDecision(False, True, "Explicit user confirmation is required.")
    return PermissionDecision(False, False, "Unknown actions are denied by default.")
