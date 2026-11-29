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

document.getElementById("logout").addEventListener("click", async () => {
  if (confirm("Log out of the staff dashboard?")) {
    await db.auth.signOut(); location.reload();
  }
});

async function render() {
  let reqs;
  try { reqs = await listRequests(); }
  catch (e) { console.error(e); listEl.innerHTML = '<p class="error">Could not load requests. Please try again.</p>'; return; }
  listEl.innerHTML = reqs.length ? "" : '<p class="empty">No requests yet.</p>';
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
        msg.textContent = "Saved ✓";
      } catch (e) { console.error(e); msg.textContent = "Could not save. Try again."; }
    });
    listEl.appendChild(card);
  });
}