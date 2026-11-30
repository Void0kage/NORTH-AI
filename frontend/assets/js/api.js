(function () {
  "use strict";
  const API_BASE = (window.NORTH_API_BASE || "/api").replace(/\/$/, "");
  async function request(path, options) {
    const response = await fetch(API_BASE + path, {
      headers: { "Content-Type": "application/json", ...(options && options.headers || {}) },
      ...options
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.detail || payload.error || "NORTH API request failed.");
    return payload;
  }
  window.NorthAPI = Object.freeze({
    health: () => request("/health"),
    chat: (message, conversationId) => request("/chat", {
      method: "POST", body: JSON.stringify({ message, conversation_id: conversationId || null })
    }),
    getSettings: () => request("/settings"),
    updateSettings: (settings) => request("/settings", {
      method: "PATCH", body: JSON.stringify(settings)
    })
  });
})();
