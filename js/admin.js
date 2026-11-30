const gate = document.getElementById("gate");
const panel = document.getElementById("panel");
const listEl = document.getElementById("list");

function show() { gate.hidden = true; panel.hidden = false; render(); }

(async () => {
  const { data } = await db.auth.getSession();
  if (data.session) show();
})();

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

let all = [], statusFilter = "All";
async function render() {
  try { all = await listRequests(); }
    catch (e) {
    console.error(e);
    if (e.status === 401 || /jwt|token|user/i.test(e.message || "")) { await db.auth.signOut(); location.reload(); return; }
    listEl.innerHTML = '<p class="error">Could not load requests. (' + esc(e.message || e) + ')</p>'; return;
  }
  buildStatusTabs(); draw();
}
function buildStatusTabs() {
  const box = document.getElementById("status-tabs");
  box.innerHTML = "";
  ["All", ...STAGES.map(s => s.t)].forEach(name => {
    const n = name === "All" ? all.length : all.filter(r => STAGES[r.stage].t === name).length;
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.textContent = `${name} (${n})`;
    b.setAttribute("aria-pressed", name === statusFilter);
    b.addEventListener("click", () => { statusFilter = name; buildStatusTabs(); draw(); });
    box.appendChild(b);
  });
}
function draw() {
  const term = document.getElementById("req-search").value.trim().toLowerCase();
  const reqs = all.filter(r =>
    (statusFilter === "All" || STAGES[r.stage].t === statusFilter) &&
    (!term || (r.ref + " " + r.name + " " + r.email + " " + r.title).toLowerCase().includes(term)));
  document.getElementById("count").textContent = `${reqs.length} request${reqs.length === 1 ? "" : "s"} shown`;
  listEl.innerHTML = reqs.length ? "" : '<p class="empty">No requests match.</p>';
  reqs.forEach(r => {
    const card = document.createElement("article");
    card.className = "panel";
    card.innerHTML = `
      <p class="eyebrow">${esc(r.ref)} · ${esc(r.service)}</p>
      <h3>${esc(r.title)}</h3>
      <p class="muted">${esc(r.name || "")} · ${esc(r.email)} · ${esc(r.area || "")}</p>
      <p class="muted">${esc(r.details || "")}</p>
      <div class="row">
        <label class="field"><span>Status</span><select class="st">
          ${STAGES.map((s, i) => `<option value="${i}" ${i === r.stage ? "selected" : ""}>${s.t}</option>`).join("")}
        </select></label>
        <label class="field"><span>Quote (₦)</span><input class="qt" type="number" min="0" step="500" value="${r.quote || ""}" /></label>
      </div>
      <label class="field"><span>Appointment</span><input class="ap" value="${esc(r.appointment || "")}" placeholder="e.g. Wednesday, 2 Dec, 10:00 am – 12:00 pm" /></label>
      <button class="btn btn-dark" type="button">Save changes</button><span class="saved" role="status"></span>`;
    card.querySelector("button").addEventListener("click", async () => {
      const q = card.querySelector(".qt").value;
      const msg = card.querySelector(".saved");
      try {
        await updateRequest(r, {
          stage: Number(card.querySelector(".st").value),
          quote: q ? Number(q) : null,
          appointment: card.querySelector(".ap").value.trim() || null
        });
                msg.textContent = "Saved ✓"; buildStatusTabs();
      } catch (e) { console.error(e); msg.textContent = "Could not save. Try again."; }
    });
    listEl.appendChild(card);
  });
}
const pw = document.getElementById("pass");
const pwBtn = document.getElementById("pw-toggle");
pwBtn.addEventListener("click", () => {
  const show = pw.type === "password";
  pw.type = show ? "text" : "password";
  pwBtn.classList.toggle("on", show);
  pwBtn.setAttribute("aria-pressed", show);
  pwBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
});
document.getElementById("req-search").addEventListener("input", draw);