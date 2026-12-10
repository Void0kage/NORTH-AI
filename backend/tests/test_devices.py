from fastapi.testclient import TestClient

from app import main
from app.storage import database


def test_account_can_view_and_revoke_its_own_device_sessions(tmp_path, monkeypatch):
    monkeypatch.setattr(database, "DATABASE_PATH", tmp_path / "north-devices.db")
    monkeypatch.setattr(main, "NORTH_SETUP_KEY", "device-test-setup-key-that-is-long-enough")

    with TestClient(
        main.app,
        headers={"user-agent": "Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile"},
    ) as owner, TestClient(
        main.app,
        headers={"user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120"},
    ) as second_device:
        setup = owner.post(
            "/api/auth/setup",
            json={
                "email": "owner@example.com",
                "password": "a-strong-password-for-testing",
                "setup_key": "device-test-setup-key-that-is-long-enough",
            },
        )
        assert setup.status_code == 200

        login = second_device.post(
            "/api/auth/login",
            json={"email": "owner@example.com", "password": "a-strong-password-for-testing"},
        )
        assert login.status_code == 200

        devices = owner.get("/api/devices")
        assert devices.status_code == 200
        records = devices.json()
        assert len(records) == 2
        assert any(item["is_current"] and item["label"] == "Android device" for item in records)
        windows = next(item for item in records if item["label"] == "Windows computer")
        assert windows["active"] is True

        self_revoke = owner.delete(f"/api/devices/{next(item['id'] for item in records if item['is_current'])}")
        assert self_revoke.status_code == 409

        revoked = owner.delete(f"/api/devices/{windows['id']}")
        assert revoked.status_code == 200
        assert revoked.json() == {"revoked": True}
        assert second_device.get("/api/settings").status_code == 401
        assert owner.get("/api/settings").status_code == 200


def test_device_listing_is_account_scoped(tmp_path, monkeypatch):
    monkeypatch.setattr(database, "DATABASE_PATH", tmp_path / "north-device-scope.db")
    monkeypatch.setattr(main, "NORTH_SETUP_KEY", "device-test-setup-key-that-is-long-enough")

    with TestClient(main.app) as owner, TestClient(main.app) as another_user:
        owner.post(
            "/api/auth/setup",
            json={
                "email": "owner@example.com",
                "password": "a-strong-password-for-testing",
                "setup_key": "device-test-setup-key-that-is-long-enough",
            },
        )
        another_user.post(
            "/api/auth/login",
            json={"email": "owner@example.com", "password": "a-strong-password-for-testing"},
        )
        owner.post(
            "/api/admin/users",
            json={"email": "other@example.com", "password": "another-strong-password"},
        )
        another_user.post("/api/auth/logout")
        another_user.post(
            "/api/auth/login",
            json={"email": "other@example.com", "password": "another-strong-password"},
        )
        own_devices = another_user.get("/api/devices")
        assert own_devices.status_code == 200
        assert len(own_devices.json()) == 1
        assert own_devices.json()[0]["is_current"] is True


def test_admin_can_view_and_revoke_devices_across_accounts(tmp_path, monkeypatch):
    monkeypatch.setattr(database, "DATABASE_PATH", tmp_path / "north-admin-devices.db")
    monkeypatch.setattr(main, "NORTH_SETUP_KEY", "device-test-setup-key-that-is-long-enough")

    with TestClient(main.app) as owner, TestClient(
        main.app,
        headers={"user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120"},
    ) as another_account:
        owner.post(
            "/api/auth/setup",
            json={
                "email": "owner@example.com",
                "password": "a-strong-password-for-testing",
                "setup_key": "device-test-setup-key-that-is-long-enough",
            },
        )
        owner.post(
            "/api/admin/users",
            json={"email": "member@example.com", "password": "another-strong-password"},
        )
        another_account.post(
            "/api/auth/login",
            json={"email": "member@example.com", "password": "another-strong-password"},
        )

        inventory = owner.get("/api/admin/devices")
        assert inventory.status_code == 200
        member_device = next(item for item in inventory.json() if item["account_email"] == "member@example.com")
        assert another_account.get("/api/admin/devices").status_code == 403

        response = owner.delete(f"/api/admin/devices/{member_device['id']}")
        assert response.status_code == 200
        assert another_account.get("/api/settings").status_code == 401
