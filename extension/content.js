(() => {
  "use strict";

  const KEY = "ponySkinContext";
  let lastState = "";
  let timer = 0;

  function visibleText() {
    // innerText is limited to text currently rendered as visible on the page.
    // It is inspected locally only; player names or other text are never uploaded.
    return (document.body?.innerText || "").slice(0, 12000).toLowerCase();
  }

  function classify() {
    const text = visibleText();
    const hasCanvas = Array.from(document.querySelectorAll("canvas")).some(el => {
      const r = el.getBoundingClientRect();
      return r.width > 160 && r.height > 120;
    });

    const editorWords = /save changes|character editor|edit character|body color|mane|tail|accessories|character settings/.test(text);
    const skinMenuWords = /change character|change skin|select character|your characters|saved characters|character slots/.test(text);

    if (editorWords) return { state: "editor", label: "Character editor", detail: "An editing interface may be open.", confidence: "experimental" };
    if (skinMenuWords) return { state: "skin-menu", label: "Character selection", detail: "A character or skin selection menu may be open.", confidence: "experimental" };
    if (hasCanvas) return { state: "game", label: "Game screen", detail: "A game canvas is visible. The screen type is estimated.", confidence: "low" };
    return { state: "unknown", label: "Pony Town detected", detail: "The current screen could not be identified yet.", confidence: "low" };
  }

  async function update() {
    if (!location.hostname.endsWith("pony.town")) return;
    const result = classify();
    const signature = [result.state, result.label, result.detail].join("|");
    if (signature === lastState) return;
    lastState = signature;
    const payload = { ...result, url: location.origin, checkedAt: Date.now() };
    try {
      const api = globalThis.browser || globalThis.chrome;
      if (api?.storage?.local) await api.storage.local.set({ [KEY]: payload });
    } catch (_) {
      // Storage can be unavailable in restricted/private browsing contexts.
    }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(update, 350);
  }

  update();
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "aria-hidden"] });
  window.addEventListener("pageshow", schedule);
  window.addEventListener("hashchange", schedule);
  setInterval(schedule, 2500);
})();
