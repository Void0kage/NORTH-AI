/* NORTH: click bindings for data-action attributes in index.html.
   Replaces inline onclick handlers so the page can use a strict Content Security Policy.
   Load AFTER north.js. Functions are looked up at click time, so load order of definitions does not matter. */
(() => {
  'use strict';

  const actions = {
    'navigate':      el => ControlCore.execute({ intent: 'NAVIGATE', target: el.dataset.target }),
    'drawer-tab':    el => switchDrawerTab(el.dataset.arg),
    'drawer-close':  ()  => toggleTerminalDrawer(false),
    'clear-chat':    ()  => clearChat(),
    'directive':     el => sendUserDirective(el.dataset.arg),
    'close-palette': ()  => closePalette(),
    'close-modal':   ()  => closeGenericModal(),
    'close-preview': ()  => closeHtmlPreview(),
  };

  document.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const handler = actions[el.dataset.action];
    if (!handler) return;
    try {
      handler(el);
    } catch (err) {
      console.error('NORTH action failed:', el.dataset.action, err);
    }
  });
})();
