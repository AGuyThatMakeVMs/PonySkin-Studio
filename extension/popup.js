const api=typeof browser!=="undefined"?browser:chrome;
const $=id=>document.getElementById(id);
let skins=[];
let selectedFile=null;
let selectedBase64="";
function bytesToBase64(buffer){const bytes=new Uint8Array(buffer);let binary="";for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(binary)}
function base64ToBytes(value){const binary=atob(value);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes}
function extensionOf(name){const match=String(name).match(/\.([^.]+)$/);return match?match[1].toLowerCase():"file"}
function tab(id){document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===id))}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>tab(b.dataset.tab)));
async function showGameContext(){
  const card=document.createElement("section");
  card.className="context-card";
  card.id="game-context";
  card.innerHTML='<div class="context-top"><span class="context-dot"></span><b>PONY TOWN CONNECTION</b><span class="context-tag">EXPERIMENTAL</span></div><strong class="context-title">Checking current tab…</strong><p class="context-detail">The detector only reads visible interface hints.</p>';
  const nav=document.querySelector(".tabs");
  nav.parentNode.insertBefore(card,nav);
  const title=card.querySelector(".context-title"),detail=card.querySelector(".context-detail"),dot=card.querySelector(".context-dot");
  try{
    const tabs=await api.tabs.query({active:true,currentWindow:true});
    const active=tabs&&tabs[0];
    if(!active||!active.url||!/(^|\.)pony\.town\//i.test(active.url)){
      title.textContent="Pony Town is not active";
      detail.textContent="Open Pony Town in this tab, then reopen the extension.";
      dot.classList.add("muted");
      return;
    }
    const stored=await api.storage.local.get("ponySkinContext");
    const context=stored.ponySkinContext;
    if(context&&context.url&&context.url.startsWith("https://")&&Date.now()-context.checkedAt<30000){
      title.textContent=context.label||"Pony Town detected";
      detail.textContent=(context.detail||"Screen estimate.")+" Detection is experimental.";
      dot.classList.add(context.state==="unknown"?"muted":"active");
    }else{
      title.textContent="Pony Town detected";
      detail.textContent="No recent screen result yet. Reload the game tab and reopen this panel.";
      dot.classList.add("muted");
    }
  }catch(error){
    title.textContent="Detection unavailable";
    detail.textContent="This browser may restrict extension access to the active tab.";
    dot.classList.add("muted");
  }
}
showGameContext();

$("new").onclick=$("start").onclick=()=>tab("import");
$("file").addEventListener("change",async event=>{
  const file=event.target.files&&event.target.files[0];
  if(!file)return;
  if(file.size>2*1024*1024){
    $("notice").textContent="This file is larger than the 2 MB limit.";
    event.target.value="";
    return;
  }
  const ext=extensionOf(file.name);
  if(!["ptc","pony","txt"].includes(ext)){
    $("notice").textContent="Please choose a .ptc, .pony or .txt file.";
    event.target.value="";
    return;
  }
  try{
    selectedBase64=bytesToBase64(await file.arrayBuffer());
    selectedFile={name:file.name,size:file.size,type:file.type||"application/octet-stream",extension:ext};
    $("selected-name").textContent=file.name;
    $("selected-size").textContent=(file.size<1024?file.size+" bytes":(file.size/1024).toFixed(1)+" KB")+" · original file";
    $("selected-file").hidden=false;
    $("name").disabled=false;
    $("name").value=file.name.replace(/\.[^.]+$/,"");
    $("save").disabled=false;
    $("notice").textContent="File ready. Its original contents will be preserved.";
  }catch(error){$("notice").textContent="This file could not be read."}
  event.target.value="";
});
function clearSelected(){
  selectedFile=null;selectedBase64="";
  $("selected-file").hidden=true;$("name").value="";$("name").disabled=true;$("save").disabled=true;$("file").value="";
  $("notice").textContent="";
}
$("remove-file").onclick=clearSelected;
$("cancel").onclick=()=>{clearSelected();tab("library")};
$("save").onclick=async()=>{
  if(!selectedFile||!selectedBase64)return;
  const entry={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),name:$("name").value.trim()||selectedFile.name.replace(/\.[^.]+$/,""),originalName:selectedFile.name,extension:selectedFile.extension,size:selectedFile.size,type:selectedFile.type,dataBase64:selectedBase64,savedAt:new Date().toISOString()};
  skins.unshift(entry);
  try{await api.storage.local.set({skins});render();clearSelected();tab("library")}
  catch(error){skins.shift();$("notice").textContent="Could not save. Browser storage may be full."}
};
function exportFile(s){
  const blob=new Blob([base64ToBytes(s.dataBase64)],{type:s.type||"application/octet-stream"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;const original=s.originalName||((s.name||"pony-skin")+"."+(s.extension||"ptc"));
  // Pony Town text exports are plain-text payloads, but the portable skin file uses .pony.
  a.download=/\\.txt$/i.test(original)?original.replace(/\\.txt$/i,".pony"):original;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
}
async function removeFile(id){skins=skins.filter(s=>s.id!==id);await api.storage.local.set({skins});render()}
function render(){
  $("count").textContent=skins.length?skins.length+" saved file"+(skins.length===1?"":"s"):"No files saved yet";
  $("tab-count").textContent=String(skins.length);
  $("empty").style.display=skins.length?"none":"flex";
  const list=$("list");list.replaceChildren();
  skins.forEach(s=>{
    const row=document.createElement("article");row.className="file-card";
    const badge=document.createElement("span");badge.className="file-badge";badge.textContent=(s.extension||"FILE").slice(0,3).toUpperCase();
    const info=document.createElement("span");info.className="file-info";
    const name=document.createElement("strong");name.textContent=s.name||s.originalName||"Pony skin";
    const meta=document.createElement("small");meta.textContent=(s.originalName||"Imported file")+" · "+(s.size<1024?s.size+" B":(s.size/1024).toFixed(1)+" KB");
    info.append(name,meta);
    const down=document.createElement("button");down.textContent="↓";down.title="Export original file";down.setAttribute("aria-label","Export "+name.textContent);down.onclick=()=>exportFile(s);
    const del=document.createElement("button");del.className="delete";del.textContent="×";del.title="Remove from library";del.setAttribute("aria-label","Remove "+name.textContent);del.onclick=()=>removeFile(s.id);
    row.append(badge,info,down,del);list.append(row);
  });
}
async function load(){
  const stored=await api.storage.local.get("skins");
  skins=Array.isArray(stored.skins)?stored.skins.filter(s=>s&&s.dataBase64):[];
  render();
}
load().catch(()=>{$("notice").textContent="Browser storage is unavailable. Reload the extension."});
