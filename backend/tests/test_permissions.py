from app.control_core.permissions import evaluate_action

def test_navigation_is_automatic():
    decision = evaluate_action("navigate")
    assert decision.allowed and not decision.requires_confirmation

def test_delete_requires_confirmation():
    decision = evaluate_action("delete")
    assert not decision.allowed and decision.requires_confirmation

def test_unknown_actions_are_denied():
    decision = evaluate_action("unlisted-action")
    assert not decision.allowed and not decision.requires_confirmation
