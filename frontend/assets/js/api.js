(function () {
  "use strict";
  const isLocalHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const localApi = isLocalHost && window.location.port !== "8000"
    ? `${window.location.protocol}//${window.location.hostname}:8000/api`
    : "/api";
  const API_BASE = (window.NORTH_API_BASE || localApi).replace(/\/$/, "");
  async function request(path, options) {
    const response = await fetch(API_BASE + path, {
      headers: { "Content-Type": "application/json", ...(options && options.headers || {}) },
      credentials: "include",
      ...options
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.detail || payload.error || "NORTH API request failed.");
    return payload;
  }
  async function requestAudio(path, options) {
    const response = await fetch(API_BASE + path, {
      headers: { "Content-Type": "application/json", ...(options && options.headers || {}) },
      credentials: "include",
      ...options
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(payload.detail || payload.error || "NORTH audio request failed.");
    }
    return response.blob();
  }
  window.NorthAPI = Object.freeze({
    health: () => request("/health"),
    authSession: () => request("/auth/session"),
    login: (email, password) => request("/auth/login", {
      method: "POST", body: JSON.stringify({ email, password })
    }),
    setupAdmin: (email, password, setupKey) => request("/auth/setup", {
      method: "POST", body: JSON.stringify({ email, password, setup_key: setupKey })
    }),
    logout: () => request("/auth/logout", { method: "POST", body: "{}" }),
    getUsers: () => request("/admin/users"),
    getDevices: () => request("/devices"),
    getAllDevices: () => request("/admin/devices"),
    adminRevokeDevice: (deviceId) => request("/admin/devices/" + encodeURIComponent(deviceId), { method: "DELETE" }),
    revokeDevice: (deviceId) => request("/devices/" + encodeURIComponent(deviceId), { method: "DELETE" }),
    createUser: (email, password) => request("/admin/users", {
      method: "POST", body: JSON.stringify({ email, password })
    }),
    getWorkspace: () => request("/workspace"),
    saveWorkspace: (payload) => request("/workspace", {
      method: "PATCH", body: JSON.stringify({ payload })
    }),
    getConversations: () => request("/conversations"),
    saveConversations: (payload) => request("/conversations", {
      method: "PATCH", body: JSON.stringify({ payload })
    }),
    checkPython: (source) => request("/python/check", {
      method: "POST", body: JSON.stringify({ source })
    }),
    extractWord: async (file) => {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch(API_BASE + "/documents/word/extract", {
        method: "POST",
        credentials: "include",
        body: form
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.detail || payload.error || "Word document extraction failed.");
      }
      return response.json();
    },
    chat: (message, conversationId, history, offlineMode) => request("/chat", {
      method: "POST", body: JSON.stringify({
        message,
        conversation_id: conversationId || null,
        history: Array.isArray(history) ? history : [],
        offline_mode: Boolean(offlineMode)
      })
    }),
    getSettings: () => request("/settings"),
    updateSettings: (settings) => request("/settings", {
      method: "PATCH", body: JSON.stringify(settings)
    }),
    speech: (text, voice) => requestAudio("/audio/speech", {
      method: "POST", body: JSON.stringify({ text, voice })
    })
  });
})();
