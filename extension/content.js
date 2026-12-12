(() => {
  "use strict";
  const KEY = "ponySkinContext";
  let lastState = "";
  let timer = 0;
  let shadow;
  let titleNode;
  let detailNode;
  function visibleText() {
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
    if (editorWords) return { state: "editor", label: "Character editor", detail: "An editing interface may be open." };
    if (skinMenuWords) return { state: "skin-menu", label: "Character selection", detail: "A character or skin selection menu may be open." };
    if (hasCanvas) return { state: "game", label: "Game screen", detail: "A game canvas is visible. This is an estimate." };
    return { state: "unknown", label: "Pony Town detected", detail: "The current screen could not be identified yet." };
  }
  function mountMobileLauncher() {
    if (document.getElementById("ponyskin-mobile-launcher")) return;
    const host = document.createElement("div");
    host.id = "ponyskin-mobile-launcher";
    host.style.cssText = "all:initial;position:fixed;z-index:2147483646;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));";
    shadow = host.attachShadow({ mode: "closed" });
    shadow.innerHTML = `
      <style>
        *{box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}
        .fab{width:48px;height:48px;border:1px solid #83dca5;border-radius:16px;background:linear-gradient(145deg,#a7f0bd,#58bb83);color:#092016;font-size:20px;font-weight:900;box-shadow:0 8px 28px #0008;cursor:pointer}
        .panel{display:none;position:absolute;right:0;bottom:58px;width:min(290px,calc(100vw - 28px));padding:15px;border:1px solid #385b43;border-radius:17px;background:#0c1712;color:#eff8f1;box-shadow:0 16px 48px #000b}
        .panel.open{display:block}.head{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;letter-spacing:.3px}
        .close{border:0;background:transparent;color:#a7b9ad;font-size:22px;padding:0 3px;cursor:pointer}
        .label{display:inline-block;margin-top:14px;color:#9be2b3;font-size:10px;font-weight:800}
        .detail{margin:6px 0 14px;color:#9caf9f;font-size:11px;line-height:1.5}
        .action{display:block;width:100%;margin-top:8px;padding:11px;border:0;border-radius:10px;background:#91e7b9;color:#092016;font-size:11px;font-weight:800;text-align:center;cursor:pointer;text-decoration:none}
        .secondary{background:#1a2b20;border:1px solid #3a5c43;color:#c9e7d1}
        .foot{margin:12px 0 0;color:#71877a;font-size:9px;line-height:1.4}
      </style>
      <div class="panel" role="dialog" aria-label="PonySkin Studio mobile panel">
        <div class="head"><span>PonySkin Studio</span><button class="close" aria-label="Fechar">×</button></div>
        <span class="label">DETECÇÃO EXPERIMENTAL</span><div class="state">Detectando...</div><p class="detail">Lendo apenas sinais visíveis da interface.</p>
        <button class="action open-studio">Abrir biblioteca</button>
        <a class="action secondary" href="https://pony-skin-market.pages.dev" target="_blank" rel="noopener">Open Skin Market ↗</a>\n        <a class="action secondary" href="https://pony-skin-studio.pages.dev" target="_blank" rel="noopener">Studio website ↗</a>\n        <a class="action secondary" href="https://github.com/AGuyThatMakeVMs/PonySkin-Studio" target="_blank" rel="noopener">GitHub project ↗</a>
        <p class="foot">A detecção é estimada e pode errar. A biblioteca continua salva no navegador.</p>
      </div>
      <button class="fab" aria-label="Abrir PonySkin Studio">P</button>`;
    const panel = shadow.querySelector(".panel");
    const fab = shadow.querySelector(".fab");
    fab.addEventListener("click", () => panel.classList.toggle("open"));
    shadow.querySelector(".close").addEventListener("click", () => panel.classList.remove("open"));
    shadow.querySelector(".open-studio").addEventListener("click", () => {
      try {
        const api = globalThis.browser || globalThis.chrome;
        api?.runtime?.sendMessage({ type: "PONYSKIN_OPEN_STUDIO" });
      } catch (_) {}
    });
    titleNode = shadow.querySelector(".state");
    detailNode = shadow.querySelector(".detail");
    document.documentElement.appendChild(host);
  }
  async function update() {
    if (!location.hostname.endsWith("pony.town")) return;
    const result = classify();
    if (titleNode) {
      titleNode.textContent = result.label;
      detailNode.textContent = result.detail + " Detecção experimental.";
    }
    const signature = [result.state, result.label, result.detail].join("|");
    if (signature === lastState) return;
    lastState = signature;
    const payload = { ...result, url: location.origin, checkedAt: Date.now() };
    try {
      const api = globalThis.browser || globalThis.chrome;
      if (api?.storage?.local) await api.storage.local.set({ [KEY]: payload });
    } catch (_) {}
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(update, 350); }
  mountMobileLauncher();
  update();
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "aria-hidden"] });
  window.addEventListener("pageshow", schedule);
  window.addEventListener("hashchange", schedule);
  setInterval(schedule, 2500);
})();