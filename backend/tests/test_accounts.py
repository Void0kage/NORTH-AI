from io import BytesIO

import pytest
from fastapi.testclient import TestClient
from docx import Document

from app import main
from app.storage import database


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setattr(database, "DATABASE_PATH", tmp_path / "north-test.db")
    monkeypatch.setattr(main, "NORTH_SETUP_KEY", "local-test-setup-key-with-more-than-24-characters")
    monkeypatch.setattr(main, "GROQ_API_KEY", "")
    with TestClient(main.app) as test_client:
        yield test_client


def create_admin(client: TestClient) -> None:
    response = client.post(
        "/api/auth/setup",
        json={
            "email": "admin@example.com",
            "password": "a-strong-password-for-testing",
            "setup_key": "local-test-setup-key-with-more-than-24-characters",
        },
    )
    assert response.status_code == 200


def test_setup_login_and_user_data_are_account_scoped(client: TestClient) -> None:
    create_admin(client)
    assert client.patch(
        "/api/settings",
        json={"theme": "obsidian", "font_scale": 1.1},
    ).status_code == 200
    assert client.patch(
        "/api/workspace",
        json={"payload": {"files": [{"id": "admin-file"}]}},
    ).status_code == 200
    assert client.patch(
        "/api/conversations",
        json={"payload": [{"id": "admin-chat"}]},
    ).status_code == 200

    created = client.post(
        "/api/admin/users",
        json={"email": "second@example.com", "password": "another-strong-password"},
    )
    assert created.status_code == 201
    client.post("/api/auth/logout")

    login = client.post(
        "/api/auth/login",
        json={"email": "SECOND@example.com", "password": "another-strong-password"},
    )
    assert login.status_code == 200
    assert client.get("/api/settings").json() == {}
    assert client.get("/api/workspace").json() == {"payload": {}}
    assert client.get("/api/conversations").json() == {"payload": []}
    assert client.get("/api/admin/users").status_code == 403


def test_first_admin_setup_is_one_time_and_logout_revokes_session(client: TestClient) -> None:
    create_admin(client)
    second_setup = client.post(
        "/api/auth/setup",
        json={
            "email": "other@example.com",
            "password": "a-different-strong-password",
            "setup_key": "local-test-setup-key-with-more-than-24-characters",
        },
    )
    assert second_setup.status_code == 409
    assert client.post("/api/auth/logout").status_code == 200
    assert client.get("/api/settings").status_code == 401


def test_first_admin_inherits_legacy_settings(client: TestClient) -> None:
    with database.connect() as db:
        db.execute(
            "INSERT INTO settings(key, value) VALUES(?, ?)",
            ("theme", '"obsidian"'),
        )
    create_admin(client)
    assert client.get("/api/settings").json() == {"theme": "obsidian"}


def test_docx_import_extracts_text_without_persisting_upload(client: TestClient) -> None:
    create_admin(client)
    document = Document()
    document.add_paragraph("Imported private document")
    content = BytesIO()
    document.save(content)
    response = client.post(
        "/api/documents/word/extract",
        files={"file": ("notes.docx", content.getvalue(), "application/vnd.openxmlformats-officedocument.wordprocessingml.document")},
    )
    assert response.status_code == 200
    assert response.json()["text"] == "Imported private document"
    assert client.get("/api/workspace").json() == {"payload": {}}


def test_python_check_reports_syntax_without_running_code(client: TestClient) -> None:
    create_admin(client)
    valid = client.post("/api/python/check", json={"source": "raise RuntimeError('not executed')"})
    invalid = client.post("/api/python/check", json={"source": "def broken(:\n    pass"})
    assert valid.json()["valid"] is True
    assert invalid.json()["valid"] is False
    assert invalid.json()["line"] == 1


def test_chat_uses_conversation_context_and_offline_preference(client: TestClient, monkeypatch) -> None:
    create_admin(client)
    captured = {}

    async def fake_generate_reply(message, history=None, force_offline=False):
        captured["message"] = message
        captured["history"] = history
        captured["force_offline"] = force_offline
        return "Local response", "offline-rules", True

    monkeypatch.setattr(main, "generate_reply", fake_generate_reply)
    response = client.post(
        "/api/chat",
        json={
            "message": "Continue our earlier plan.",
            "conversation_id": "north-test-conversation",
            "history": [
                {"role": "user", "content": "We are planning NORTH."},
                {"role": "assistant", "content": "We are fixing the chat system."},
            ],
            "offline_mode": True,
        },
    )

    assert response.status_code == 200
    assert response.json()["reply"] == "Local response"
    assert captured["message"] == "Continue our earlier plan."
    assert captured["history"][0]["content"] == "We are planning NORTH."
    assert captured["force_offline"] is True

    saved = client.patch("/api/settings", json={"offline_mode": True})
    assert saved.status_code == 200
    assert client.get("/api/settings").json()["offline_mode"] is True


def test_voice_endpoint_requires_provider_configuration(client: TestClient) -> None:
    create_admin(client)
    response = client.post("/api/audio/speech", json={"text": "Test voice"})
    assert response.status_code == 503
    assert "not configured" in response.json()["detail"]
