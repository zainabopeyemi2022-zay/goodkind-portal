const form = document.getElementById("track-form");
const out = document.getElementById("result");
const err = document.getElementById("track-error");
const box = document.getElementById("recent");
const fmt = iso => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const clock = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const when = (r, i) => {
  const iso = (r.history && r.history[i]) || (i === 0 ? r.created : null);
  return iso ? " · " + new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "";
};
let current = null, timer = null;

function render(r) {
  const done = r.stage >= STAGES.length - 1;
  const steps = STAGES.map((s, i) => {
    const cls = i < r.stage || (done && i === r.stage) ? "done" : i === r.stage ? "current" : "next";
    return `<li class="${cls}"><span class="dot">${cls === "done" ? "✓" : i + 1}</span><div><strong>${s.t}</strong><span>${cls === "next" ? "Next step" : s.d + when(r, i)}</span></div></li>`;
  }).join("");
  out.innerHTML = `
  <p class="eyebrow">Request ${esc(r.ref)}</p>
  <div class="result-head"><h2>${esc(r.title)}</h2><span class="badge ${done ? "badge-done" : ""}">${done ? "Completed" : r.stage === 0 ? "Received" : "In progress"}</span></div>
  <p class="muted">${esc(r.service)} · Submitted ${fmt(r.created)}</p>
  <p class="hint" role="status">Last checked ${clock()} · <button type="button" class="linklike" id="refresh">Refresh now</button> · updates automatically</p>
  <div class="result-grid">
    <div>
      <div class="banner"><span class="eyebrow">Latest update</span><h3>${STAGES[r.stage].t}.</h3><p>${STAGES[r.stage].d}</p></div>
      <section class="panel"><h3>Your request journey</h3><ol class="timeline">${steps}</ol></section>
    </div>
    <aside>
      <section class="panel"><h3>The details</h3>
        <dl><dt>Service area</dt><dd>${esc(r.area || "")}</dd>
        <dt>Appointment</dt><dd>${r.appointment ? esc(r.appointment) : "To be confirmed"}</dd>
        <dt>Agreed quote</dt><dd>${r.quote ? naira(r.quote) : "Quote pending"}</dd></dl></section>
      <section class="panel lilac"><h3>Something changed?</h3><p class="muted">Have your reference ${esc(r.ref)} handy and our team will help.</p>
        <a class="btn btn-light" href="contact.html">Contact support</a></section>
    </aside>
  </div>`;
  out.hidden = false;
}

async function lookup(ref, email, quiet) {
  if (!ref.trim() || !email.trim()) { err.textContent = "Enter both your request reference and email."; return; }
  let r;
  try { r = await findRequest(ref, email); }
  catch (e) { console.error(e); if (!quiet) err.textContent = "Something went wrong. Please try again."; return; }
  if (!r) {
    if (!quiet) { out.hidden = true; err.textContent = "We couldn't find a request with those details. Check your reference (like GK-1048) and email."; }
    return;
  }
  err.textContent = "";
  current = { ref: r.ref, email: email.trim().toLowerCase() };
  rememberRequest(current.ref, current.email);
  drawRecent();
  render(r);
  if (!quiet) out.focus();
  clearInterval(timer);
  timer = setInterval(() => { if (current && !document.hidden) lookup(current.ref, current.email, true); }, 30000);
}

form.addEventListener("submit", e => {
  e.preventDefault();
  lookup(form.elements.ref.value, form.elements.email.value, false);
});
out.addEventListener("click", e => {
  if (e.target.id === "refresh" && current) lookup(current.ref, current.email, true);
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && current) lookup(current.ref, current.email, true);
});

function drawRecent() {
  const list = getRecent();
  box.hidden = !list.length;
  const wrap = document.getElementById("recent-list");
  wrap.innerHTML = "";
  list.forEach(r => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.textContent = r.ref;
    b.addEventListener("click", () => {
      form.elements.ref.value = r.ref; form.elements.email.value = r.email;
      lookup(r.ref, r.email, false);
    });
    wrap.appendChild(b);
  });
}
document.getElementById("forget").addEventListener("click", () => { forgetRecent(); drawRecent(); });

// On arrival: open the request from the link, or the most recent one on this device
const wanted = new URLSearchParams(location.search).get("ref");
drawRecent();
const start = wanted ? getRecent().find(r => r.ref === wanted) : getRecent()[0];
if (wanted) form.elements.ref.value = wanted;
if (start) {
  form.elements.ref.value = start.ref; form.elements.email.value = start.email;
  lookup(start.ref, start.email, true);
}