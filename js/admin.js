const gate = document.getElementById("gate");
const panel = document.getElementById("panel");
const listEl = document.getElementById("list");
let all = [], filter = "Active";
const LAST = STAGES.length - 1;
const TABS = ["Active", ...STAGES.map(s => s.t), "All"];
const matches = (name, r) => name === "All" || (name === "Active" ? r.stage < LAST : STAGES[r.stage].t === name);
const timeNow = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const fmtDate = iso => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function show() { gate.hidden = true; panel.hidden = false; render(); }
(async () => { const { data } = await db.auth.getSession(); if (data.session) show(); })();

document.getElementById("gate-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = document.getElementById("gate-error");
  err.textContent = "";
  const { error } = await db.auth.signInWithPassword({
    email: document.getElementById("staff-email").value.trim(),
    password: document.getElementById("pass").value
  });
  if (error) { err.textContent = "Incorrect email or password."; return; }
  show();
});

const lo = document.getElementById("logout"), lc = document.getElementById("logout-confirm");
lo.addEventListener("click", () => { lc.hidden = false; lo.hidden = true; document.getElementById("logout-no").focus(); });
document.getElementById("logout-no").addEventListener("click", () => { lc.hidden = true; lo.hidden = false; lo.focus(); });
document.getElementById("logout-yes").addEventListener("click", async () => { await db.auth.signOut(); location.reload(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lc.hidden) document.getElementById("logout-no").click(); });

async function render() {
  listEl.innerHTML = '<p class="muted">Loading requests…</p>';
  try { all = await listRequests(); }
  catch (e) {
    console.error(e);
    if (e.status === 401 || /jwt|token|user/i.test(e.message || "")) { await db.auth.signOut(); location.reload(); return; }
    listEl.innerHTML = '<p class="error">Could not load requests. (' + esc(e.message || e) + ')</p>'; return;
  }
  buildTabs(); draw();
}

function buildTabs() {
  const box = document.getElementById("status-tabs");
  box.innerHTML = "";
  TABS.forEach(name => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab";
    b.textContent = `${name} (${all.filter(r => matches(name, r)).length})`;
    b.setAttribute("aria-pressed", name === filter);
    b.addEventListener("click", () => { filter = name; buildTabs(); draw(); });
    box.appendChild(b);
  });
}

function draw() {
  const term = document.getElementById("req-search").value.trim().toLowerCase();
  const reqs = all.filter(r => matches(filter, r) &&
    (!term || (r.ref + " " + r.name + " " + r.email + " " + r.title).toLowerCase().includes(term)));
  document.getElementById("count").textContent = `${reqs.length} request${reqs.length === 1 ? "" : "s"} shown`;
  listEl.innerHTML = reqs.length ? "" : '<p class="empty">No requests here.</p>';
  reqs.forEach(r => listEl.appendChild(buildCard(r)));
}

function buildCard(r) {
  const card = document.createElement("article");
  card.className = "panel";
  card.innerHTML = `
    <p class="eyebrow">${esc(r.ref)} · ${esc(r.service)} · ${fmtDate(r.created)}</p>
    <h3>${esc(r.title)}</h3>
    <p class="muted">${esc(r.name || "")} · ${esc(r.email)} · ${esc(r.phone || "no phone")} · ${esc(r.area || "")}</p>
    <p class="muted">${esc(r.details || "")}</p>
    <p class="hint">Preferred timing: ${esc(r.timing || "not given")}</p>
    <div class="row">
      <label class="field"><span>Status</span><select class="st">
        ${STAGES.map((s, i) => `<option value="${i}" ${i === r.stage ? "selected" : ""}>${s.t}</option>`).join("")}
      </select></label>
      <label class="field"><span>Quote (₦)</span><input class="qt" type="number" min="0" step="500" value="${r.quote || ""}" /></label>
    </div>
    <label class="field"><span>Appointment</span><input class="ap" value="${esc(r.appointment || "")}" placeholder="e.g. Wednesday, 2 Dec, 10:00 am – 12:00 pm" /></label>
    <div class="actions">
      <button class="btn btn-dark save" type="button">Save changes</button>
      <button class="btn btn-light next" type="button">Move to next step →</button>
      <button class="btn btn-light del" type="button">Delete</button>
      <span class="del-confirm" hidden>Delete permanently?
        <button class="btn btn-dark del-yes" type="button">Yes, delete</button>
        <button class="btn btn-light del-no" type="button">Cancel</button></span>
    </div>
    <p class="saved" role="status"></p>`;

  const st = card.querySelector(".st"), qt = card.querySelector(".qt"), ap = card.querySelector(".ap");
  const save = card.querySelector(".save"), next = card.querySelector(".next"), msg = card.querySelector(".saved");
  const del = card.querySelector(".del"), dc = card.querySelector(".del-confirm");
  const syncNext = () => { next.hidden = Number(st.value) >= LAST; };
  syncNext(); st.addEventListener("change", syncNext);

  const fail = t => { msg.textContent = t; msg.classList.add("bad"); };

  save.addEventListener("click", async () => {
    msg.classList.remove("bad"); msg.textContent = "";
    const stage = Number(st.value), q = qt.value.trim(), appt = ap.value.trim();
    if (q && (isNaN(Number(q)) || Number(q) < 0)) return fail("Enter a valid quote amount.");
    if (stage >= 1 && !q) return fail("Add a quote before moving past “Enquiry received”.");
    if (stage >= 2 && !appt) return fail("Add the appointment before confirming the visit.");
    save.disabled = true; next.disabled = true; msg.textContent = "Saving…";
    try {
      await updateRequest(r, { stage, quote: q ? Number(q) : null, appointment: appt || null });
      msg.textContent = `Saved ✓ Customer now sees “${STAGES[stage].t}” (${timeNow()})`;
      buildTabs(); syncNext();
    } catch (e) { console.error(e); fail("Could not save: " + (e.message || e)); }
    save.disabled = false; next.disabled = false;
  });

  next.addEventListener("click", () => {
    st.value = String(Math.min(Number(st.value) + 1, LAST));
    syncNext(); save.click();
  });

  del.addEventListener("click", () => { dc.hidden = false; del.hidden = true; });
  card.querySelector(".del-no").addEventListener("click", () => { dc.hidden = true; del.hidden = false; });
  card.querySelector(".del-yes").addEventListener("click", async () => {
    try { await deleteRequest(r.ref); all = all.filter(x => x.ref !== r.ref); buildTabs(); draw(); }
    catch (e) { console.error(e); dc.hidden = true; del.hidden = false; fail("Could not delete: " + (e.message || e)); }
  });
  return card;
}

document.getElementById("req-search").addEventListener("input", draw);

const pw = document.getElementById("pass"), pwBtn = document.getElementById("pw-toggle");
if (pw && pwBtn) {
  pwBtn.addEventListener("click", () => {
    const showPw = pw.type === "password";
    pw.type = showPw ? "text" : "password";
    pwBtn.classList.toggle("on", showPw);
    pwBtn.setAttribute("aria-pressed", showPw);
    pwBtn.setAttribute("aria-label", showPw ? "Hide password" : "Show password");
  });
}