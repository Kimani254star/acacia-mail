/* acacia-folders.js - "My folders": a folder lists email addresses (or @domains). Mail from them, and mail
   sent to them, shows in the folder and also stays in Inbox / Sent. Nothing is moved or copied.
   Loaded before script.js; uses its globals (myFolders, state, render, saveMailbox) at run time. */
const mfIs = id => String(id || "").startsWith("mf_");
const mfLive = () => myFolders.filter(f => !f.del);
const mfGet = id => mfLive().find(f => f.id === id);
const mfList = v => [...new Set(String(v || "").toLowerCase().split(/[,;\s<>]+/).filter(x => /^[^@]*@[^@]+\.[^@]+$/.test(x)))];
const mfMine = a => String(a || "").trim().toLowerCase() === meEmail();
const mfOutgoing = m => ["sent", "drafts", "scheduled", "outbox"].includes(m.folder) || (m.folder !== "inbox" && mfMine(m.addr));

function mfHas(f, m) {
  if (!f || ["trash", "spam", "drafts"].includes(m.folder)) return false;
  const who = mfOutgoing(m)
    ? mfList([m.to, m.cc, m.bcc].join(","))
    : mfList(m.addr || m.from);
  return who.some(a => f.emails.some(e => e.startsWith("@") ? a.endsWith(e) : a === e));
}
const folderName = id => mfIs(id) ? ((mfGet(id) || {}).name || "Folder") : FOLDERS.find(f => f.id === id).name;
const mfChips = m => mfLive().filter(f => state.folder !== f.id && mfHas(f, m))
  .map(f => `<span class="lbl" style="background:var(--paper-2);color:var(--ink-soft)">📁 ${esc(f.name)}</span>`).join("");

function mfOpen(id) { state.folder = id; state.label = null; state.open = null; state.selected.clear(); render(); }

function mfRender() {
  const box = document.getElementById("myFolders");
  if (!box) return;
  if (mfIs(state.folder) && !mfGet(state.folder)) state.folder = "inbox";
  box.innerHTML = mfLive().map(f => {
    const set = messages.filter(m => mfHas(f, m));
    const unread = set.filter(m => !m.read && !mfOutgoing(m)).length;
    const on = !state.label && state.folder === f.id;
    return `<div style="display:flex;align-items:center"><button class="navitem ${on ? "active" : ""}" data-mf="${f.id}" style="flex:1;min-width:0"><span>📁</span><span>${esc(f.name)}</span>
      <span class="count">${unread ? `<b>${unread}</b>` : (set.length || "")}</span></button>${on ? `<button data-mfedit="${f.id}" title="Edit folder" style="padding:6px 10px;color:inherit">✎</button>` : ""}</div>`;
  }).join("") + '<button class="navitem" data-mfnew><span>＋</span><span>New folder</span></button>';
  box.querySelectorAll("[data-mf]").forEach(b => b.onclick = () => mfOpen(b.dataset.mf));
  box.querySelectorAll("[data-mfedit]").forEach(b => b.onclick = () => mfDialog(mfGet(b.dataset.mfedit)));
  box.querySelector("[data-mfnew]").onclick = () => mfDialog();
}

function mfDialog(f, preset) {
  const d = document.createElement("dialog");
  d.style.cssText = "border:1px solid var(--line);border-radius:10px;padding:20px;width:min(420px,92vw);background:var(--card);color:var(--ink)";
  const field = "display:block;width:100%;margin:4px 0 12px;padding:8px;border:1px solid var(--line);border-radius:6px;background:var(--paper);color:var(--ink);font:inherit";
  d.innerHTML = `<h3 style="margin:0 0 12px">${f ? "Edit folder" : "New folder"}</h3>
    <label>Folder name<input id="mfName" maxlength="40" style="${field}"></label>
    <label>Email addresses (one per line)<textarea id="mfEmails" rows="4" placeholder="jane@client.com&#10;@client.com for everyone there" style="${field}"></textarea></label>
    <div id="mfErr" style="color:var(--bad);margin-bottom:8px"></div>
    <div style="display:flex;gap:8px;justify-content:flex-end">${f ? '<button class="btn" id="mfDel" style="margin-right:auto">Delete folder</button>' : ""}
    <button class="btn" id="mfCancel">Cancel</button><button class="btn btn-gold" id="mfSave">Save</button></div>`;
  document.body.appendChild(d);
  const q = s => d.querySelector(s);
  q("#mfName").value = f ? f.name : "";
  q("#mfEmails").value = (f ? f.emails : preset ? [preset] : []).join("\n");
  const close = () => { d.close(); d.remove(); };
  d.addEventListener("cancel", () => d.remove());
  d.addEventListener("keydown", e => e.stopPropagation());
  q("#mfCancel").onclick = close;
  q("#mfSave").onclick = () => {
    const name = q("#mfName").value.trim(), emails = mfList(q("#mfEmails").value);
    if (!name || !emails.length) { q("#mfErr").textContent = "Enter a name and at least one valid email address."; return; }
    const rec = { id: f ? f.id : uid("mf"), name, emails, upd: Date.now() };
    const i = myFolders.findIndex(x => x.id === rec.id);
    if (i < 0) myFolders.push(rec); else myFolders[i] = rec;
    close(); mfOpen(rec.id);
  };
  if (f) q("#mfDel").onclick = () => {
    if (!confirm("Delete this folder? Your messages are not deleted.")) return;
    myFolders[myFolders.findIndex(x => x.id === f.id)] = { id: f.id, del: true, upd: Date.now() };
    close(); mfOpen("inbox");
  };
  d.showModal();
}

/* in an open message: put this person into a folder */
function mfReaderControl(m) {
  const label = document.getElementById("rLabel");
  const person = mfOutgoing(m) ? mfList(m.to)[0] : mfList(m.addr || m.from)[0];
  if (!label || !person) return;
  const s = document.createElement("select");
  s.className = "btn";
  s.innerHTML = `<option value="">Add person to folder…</option>` +
    mfLive().map(f => `<option value="${f.id}">${esc(f.name)}</option>`).join("") + '<option value="new">＋ New folder…</option>';
  s.onchange = () => {
    if (s.value === "new") { s.value = ""; return mfDialog(null, person); }
    const f = mfGet(s.value);
    if (!f) return;
    if (!f.emails.includes(person)) { f.emails.push(person); f.upd = Date.now(); }
    render(); toast(person + " added to " + f.name);
  };
  label.after(s);
}
