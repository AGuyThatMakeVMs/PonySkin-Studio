(() => {
  "use strict";
  const api = globalThis.browser || globalThis.chrome;
  const STORAGE_KEY = "ponySkinContext", LIBRARY_KEY = "skins", MAX_FILE_SIZE = 2 * 1024 * 1024;
  let lastSignature = "", timer = 0, host, root, stateNode, detailNode, listNode, noticeNode, importInput;

  const styles = `
    :host{all:initial;position:fixed!important;z-index:2147483647!important;right:14px!important;bottom:calc(14px + env(safe-area-inset-bottom))!important;display:block!important;pointer-events:auto!important}
    *{box-sizing:border-box;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    .fab{display:grid;place-items:center;width:54px;height:54px;border:2px solid #c4f4d3;border-radius:18px;background:linear-gradient(145deg,#a8f0c0,#55b981);color:#092016;font-size:22px;font-weight:950;box-shadow:0 9px 32px #000b,0 0 0 4px #75d99a22;cursor:pointer;touch-action:manipulation;pointer-events:auto}
    .fab:active{transform:scale(.94)}
    .panel{display:none;position:absolute;right:0;bottom:66px;width:min(330px,calc(100vw - 28px));max-height:min(72vh,560px);overflow:auto;padding:15px;border:1px solid #42664c;border-radius:18px;background:linear-gradient(145deg,#101b14,#0a120e);color:#eff8f1;box-shadow:0 20px 60px #000d;pointer-events:auto}
    .panel.open{display:block;animation:pop .16s ease-out}
    @keyframes pop{from{opacity:0;transform:translateY(7px) scale(.98)}to{opacity:1;transform:none}}
    .head{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:14px;font-weight:850}
    .brand{display:flex;align-items:center;gap:8px}.mark{display:grid;place-items:center;width:28px;height:28px;border:1px solid #477451;border-radius:9px;background:#1b3524;color:#a7edbd}
    .close{min-width:92px;height:32px;padding:0 9px;border:1px solid #354b3a;border-radius:9px;background:#17251b;color:#d7e8dc;font-size:10px;font-weight:800;cursor:pointer}
    .statebox{margin-top:13px;padding:11px;border:1px solid #304b37;border-radius:12px;background:#142219}
    .eyebrow{color:#9be4b3;font-size:9px;font-weight:850;letter-spacing:1.2px}
    .state{display:block;margin-top:6px;font-size:13px;font-weight:800}
    .detail{margin:5px 0 0;color:#a0b4a5;font-size:10px;line-height:1.5}
    .actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
    .action{min-height:43px;padding:10px 8px;border:1px solid #5c946b;border-radius:11px;background:linear-gradient(120deg,#9ce8b7,#75c99a);color:#0b2114;font-size:11px;font-weight:900;cursor:pointer;touch-action:manipulation}
    .action.secondary{border-color:#465c4a;background:#1a2a20;color:#d3ead9}
    .subhead{margin:15px 0 7px;color:#a4e7b8;font-size:10px;font-weight:850;letter-spacing:.8px}
    .items{display:grid;gap:7px}
    .item{display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #2d4233;border-radius:10px;background:#111d15}
    .iteminfo{flex:1;min-width:0}.iteminfo b,.iteminfo small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .iteminfo b{font-size:10px}.iteminfo small{margin-top:3px;color:#8da394;font-size:9px}
    .download{padding:7px 9px;border:1px solid #52795b;border-radius:8px;background:#1e3825;color:#c9f2d3;font-size:10px;font-weight:850;cursor:pointer}
    .empty{padding:12px;border:1px dashed #3c5742;border-radius:10px;color:#9caf9f;font-size:10px;line-height:1.5;text-align:center}
    .notice{min-height:14px;margin:10px 0 0;color:#a9e8bc;font-size:10px;line-height:1.4}
    .foot{margin:10px 0 0;color:#718679;font-size:9px;line-height:1.5}
    .fileinput{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
    @media(prefers-reduced-motion:reduce){.panel.open{animation:none}}
  `;

  function visibleText() { return (document.body?.innerText || "").slice(0, 16000).toLowerCase(); }
  function classify() {
    const text = visibleText();
    const visible = el => {
      if (!el) return false;
      const r = el.getBoundingClientRect(), s = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden";
    };
    const dialogs = [...document.querySelectorAll('[role="dialog"],[aria-modal="true"]')].filter(visible);
    const editorWords = /save changes|character editor|edit character|body color|mane style|tail style|character settings|character customization|customize character/.test(text);
    const selectionWords = /change character|select character|your characters|saved characters|character slots|choose a character/.test(text);
    const editorControls = [...document.querySelectorAll('button,[role="button"],input')].some(el => visible(el) && /save|mane|tail|accessor|body color/i.test((el.innerText || "") + " " + (el.getAttribute("aria-label") || "") + " " + (el.getAttribute("placeholder") || "")));
    const hasCharacterPreview = !!document.querySelector(".character-preview-box > character-preview, character .character-preview-box, character-preview-box");
    const hasCanvas = [...document.querySelectorAll("canvas")].some(el => {
      const r = el.getBoundingClientRect();
      return r.width > 160 && r.height > 120 && visible(el);
    });
    if (editorWords || hasCharacterPreview || (editorControls && dialogs.length)) return { state:"editor", label:"Character editor detected", detail:"The editor appears to be open. Detection is an estimate." };
    if (selectionWords) return { state:"selection", label:"Character selection detected", detail:"The character selection screen appears to be open." };
    if (hasCanvas) return { state:"game", label:"Inside Pony Town", detail:"The game canvas is visible. The editor is not currently identified." };
    return { state:"unknown", label:"Pony Town is open", detail:"The current screen could not be identified yet." };
  }
  function bytesToBase64(buffer) {
    const bytes = new Uint8Array(buffer); let binary = "";
    for (let i=0;i<bytes.length;i+=0x8000) binary += String.fromCharCode(...bytes.subarray(i,i+0x8000));
    return btoa(binary);
  }
  function base64ToBytes(value) {
    const binary=atob(value), bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
    return bytes;
  }
  function extOf(name) { return (String(name).match(/\.([^.]+)$/)?.[1] || "").toLowerCase(); }
  function safeExportName(skin) {
    const original=skin.originalName || ((skin.name || "pony-skin")+"."+(skin.extension || "pony"));
    return /\.txt$/i.test(original) ? original.replace(/\.txt$/i,".pony") : original;
  }
  async function getLibrary() {
    const stored=await api.storage.local.get(LIBRARY_KEY);
    return Array.isArray(stored[LIBRARY_KEY]) ? stored[LIBRARY_KEY].filter(item=>item&&item.dataBase64) : [];
  }
  async function saveLibrary(items) { await api.storage.local.set({[LIBRARY_KEY]:items}); }
  function setNotice(message) { if(noticeNode) noticeNode.textContent=message || ""; }
  function downloadSkin(skin) {
    const filename=safeExportName(skin), blob=new Blob([base64ToBytes(skin.dataBase64)],{type:skin.type || "application/octet-stream"});
    const url=URL.createObjectURL(blob), a=document.createElement("a");
    a.href=url; a.download=filename; a.style.display="none"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1800);
    setNotice("Downloaded: "+filename);
  }
  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const r=el.getBoundingClientRect(), s=getComputedStyle(el);
    return r.width>0 && r.height>0 && s.display!=="none" && s.visibility!=="hidden" && s.opacity!=="0";
  }
  function labelOf(el) {
    const parts=[el.innerText,el.textContent,el.getAttribute("aria-label"),el.getAttribute("title"),el.getAttribute("data-bs-original-title"),el.getAttribute("data-original-title")];
    return parts.filter(Boolean).join(" ").replace(/\\s+/g," ").trim().toLowerCase();
  }
  function exportNodes() {
    return [...document.querySelectorAll("button,[role=button],a,[role=menuitem],.dropdown-item,.btn,[data-bs-toggle], [data-toggle]")].filter(isVisible);
  }
  function findExportItem(nodes) {
    return nodes.find(el=>/^(export character|export pony|export)$/.test(labelOf(el)) || /export character/.test(labelOf(el)));
  }
  function findCharacterMenu(nodes) {
    return nodes.find(el=>{
      const t=labelOf(el);
      const html=(el.innerHTML||"").toLowerCase();
      return t.includes("</>") || t.includes("character actions") || t.includes("character options") ||
        t.includes("more character actions") || html.includes("&lt;/&gt;") ||
        (el.matches("[data-bs-toggle=dropdown],[data-toggle=dropdown]") && /character|body|option/.test((el.parentElement?.innerText||"").toLowerCase()));
    });
  }
  function exportCurrentCharacter() {
    const screen=classify();
    if (screen.state!=="editor") {
      setNotice("Open the character editor first, select the pony you want, then tap Export skin.");
      return;
    }
    const nodes=exportNodes();
    const item=findExportItem(nodes);
    if (item) {
      // Keep the game's download inside the original user gesture. Mobile browsers,
      // especially older Kiwi builds, may block downloads after an awaited delay.
      item.click();
      setNotice("Export character selected. Check your browser downloads for the native .ptc file.");
      return;
    }
    const trigger=findCharacterMenu(nodes);
    if (trigger) {
      trigger.click();
      setNotice("Pony Town's character menu was opened. Now tap “Export character” in the game menu to start the .ptc download. This second tap is needed for Kiwi's download permission.");
      return;
    }
    setNotice("Editor detected, but Kiwi did not expose the game menu button to the extension. In Pony Town, open the </> menu on the Body tab and tap “Export character”.");
  }
  async function renderLibrary() {
    if(!listNode) return;
    listNode.replaceChildren();
    let items=[]; try { items=await getLibrary(); } catch(_) {}
    if(!items.length) {
      const empty=document.createElement("div"); empty.className="empty";
      empty.textContent="Your local library is empty. Tap Import skin to save a .ptc, .pony or .txt file here.";
      listNode.appendChild(empty); return;
    }
    items.slice(0,30).forEach(skin=>{
      const row=document.createElement("div"), info=document.createElement("div"), name=document.createElement("b"), meta=document.createElement("small"), button=document.createElement("button");
      row.className="item"; info.className="iteminfo"; name.textContent=skin.name || skin.originalName || "Pony skin"; meta.textContent=safeExportName(skin);
      info.append(name,meta); button.className="download"; button.type="button"; button.textContent="Export ↓";
      button.addEventListener("click",()=>downloadSkin(skin)); row.append(info,button); listNode.appendChild(row);
    });
  }
  async function importFile(file) {
    if(!file) return;
    if(file.size>MAX_FILE_SIZE) { setNotice("File is larger than 2 MB. Choose a smaller file."); return; }
    const ext=extOf(file.name);
    if(!["pony","ptc","txt"].includes(ext)) { setNotice("Choose a .pony, .ptc or .txt file."); return; }
    try {
      const dataBase64=bytesToBase64(await file.arrayBuffer()), skins=await getLibrary();
      skins.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),name:file.name.replace(/\.[^.]+$/,""),originalName:file.name,extension:ext,size:file.size,type:file.type || "application/octet-stream",dataBase64,savedAt:new Date().toISOString()});
      await saveLibrary(skins); setNotice("Imported to your local PonySkin library."); await renderLibrary();
    } catch(_) { setNotice("Import failed. Browser storage may be full or unavailable."); }
  }
  function mount() {
    if(host || !document.documentElement) return;
    host=document.createElement("div"); host.id="ponyskin-mobile-launcher"; root=host.attachShadow({mode:"closed"});
    const style=document.createElement("style"); style.textContent=styles; root.appendChild(style);
    const panel=document.createElement("section"); panel.className="panel"; panel.setAttribute("role","dialog"); panel.setAttribute("aria-label","PonySkin Studio quick panel");
    panel.innerHTML=`
      <div class="head"><div class="brand"><span class="mark">✳</span><span>PonySkin Studio</span></div><button class="close" type="button" aria-label="Close panel">Close panel ×</button></div>
      <div class="statebox"><span class="eyebrow">PONY TOWN STATUS</span><strong class="state">Detecting screen…</strong><p class="detail">Checking visible game interface.</p></div>
      <div class="actions"><button class="action export-action" type="button">Export current skin ↓</button><button class="action secondary import-action" type="button">Import skin ↑</button></div>
      <div class="subhead">YOUR LOCAL LIBRARY</div><div class="items"></div>
      <p class="notice" role="status" aria-live="polite"></p>
      <p class="foot">Export uses Pony Town's own character export menu for the pony currently open in the editor. The game creates its native .ptc file. Import stores a file in this browser's local library; it does not apply it to the game.</p>
      <input class="fileinput" type="file" accept=".pony,.ptc,.txt,text/plain,application/octet-stream">
    `;
    const fab=document.createElement("button"); fab.className="fab"; fab.type="button"; fab.textContent="P"; fab.setAttribute("aria-label","Open PonySkin Studio"); fab.setAttribute("aria-expanded","false");
    root.append(panel,fab); stateNode=panel.querySelector(".state"); detailNode=panel.querySelector(".detail"); listNode=panel.querySelector(".items"); noticeNode=panel.querySelector(".notice"); importInput=panel.querySelector(".fileinput");
    const close=()=>{panel.classList.remove("open");fab.setAttribute("aria-expanded","false");};
    fab.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();const open=!panel.classList.contains("open");panel.classList.toggle("open",open);fab.setAttribute("aria-expanded",String(open));if(open){renderLibrary();update();}});
    panel.querySelector(".close").addEventListener("click",close);
    panel.querySelector(".export-action").addEventListener("click",()=>{exportCurrentCharacter().catch(()=>setNotice("Export failed. Make sure the character editor is open and try again."));});
    panel.querySelector(".import-action").addEventListener("click",()=>{setNotice("Choose a .pony, .ptc or .txt file to import.");importInput.click();});
    importInput.addEventListener("change",async()=>{await importFile(importInput.files&&importInput.files[0]);importInput.value="";});
    document.addEventListener("keydown",event=>{if(event.key==="Escape")close();});
    document.documentElement.appendChild(host); renderLibrary();
  }
  async function update() {
    if(!location.hostname.endsWith("pony.town")) return;
    const result=classify();
    if(stateNode) stateNode.textContent=result.label;
    if(detailNode) detailNode.textContent=result.detail;
    const signature=[result.state,result.label,result.detail].join("|");
    if(signature===lastSignature) return;
    lastSignature=signature;
    try { await api.storage.local.set({[STORAGE_KEY]:{...result,url:location.origin,checkedAt:Date.now()}}); } catch(_) {}
  }
  function schedule(){clearTimeout(timer);timer=setTimeout(update,500);}
  if(location.hostname.endsWith("pony.town")){
    mount(); update();
    const observer=new MutationObserver(schedule);
    observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["class","style","aria-hidden","aria-label"]});
    window.addEventListener("pageshow",schedule); window.addEventListener("hashchange",schedule);
    setInterval(schedule,3000);
  }
})();