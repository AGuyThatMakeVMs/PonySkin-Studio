const api = typeof browser !== "undefined" ? browser : chrome;
api.runtime.onMessage.addListener((message) => {
  if (message?.type !== "PONYSKIN_OPEN_STUDIO") return;
  try { api.tabs.create({ url: api.runtime.getURL("popup.html") }); } catch (_) {}
});