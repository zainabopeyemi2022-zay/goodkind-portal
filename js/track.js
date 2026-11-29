const form = document.getElementById("track-form");
const out = document.getElementById("result");
const fmt = iso => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const when = (r, i) => {
  const iso = (r.history && r.history[i]) || (i === 0 ? r.created : null);
  return iso ? " · " + new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "";
};
function render(r) {
  const done = r.stage >= STAGES.length - 1;
  const steps = STAGES.map((s, i) => {
    const cls = i < r.stage || (done && i === r.stage) ? "done" : i === r.stage ? "current" : "next";
    return `<li class="${cls}"><span class="dot">${cls === "done" ? "✓" : i + 1}</span><div><strong>${s.t}</strong><span>${cls === "next" ? "Next step" : s.d + when(r, i)}</span></div></li>`;
  }).join("");
  out.innerHTML = `
  <p class="eyebrow">Request ${esc(r.ref)}</p>
  <div class="result-head"><h2>${esc(r.title)}</h2><span class="badge">${done ? "Completed" : "In progress"}</span></div>
  <p class="muted">${esc(r.service)} · Submitted ${fmt(r.created)}</p>
  <div class="result-grid">
    <div>
      <div class="banner"><span class="eyebrow">Latest update</span><h3>${STAGES[r.stage].t}.</h3><p>${STAGES[r.stage].d}</p></div>
      <section class="panel"><h3>Your request journey</h3><ol class="timeline">${steps}</ol></section>
    </div>
    <aside>
      <section class="panel"><h3>The details</h3>
        <dl><dt>Service area</dt><dd>${esc(r.address || r.area)}</dd>
        <dt>Appointment</dt><dd>${r.appointment ? esc(r.appointment) : "To be confirmed"}</dd>
        <dt>Agreed quote</dt><dd>${r.quote ? naira(r.quote) : "Quote pending"}</dd></dl></section>
      <section class="panel lilac"><h3>Something changed?</h3><p class="muted">Have your reference ${esc(r.ref)} handy and our team will help.</p>
        <a class="btn btn-light" href="contact.html">Contact support</a></section>
    </aside>
  </div>`;
  out.hidden = false;
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  const ref = form.elements.ref.value, email = form.elements.email.value;
  const err = document.getElementById("track-error");
  out.hidden = true;
  if (!ref.trim() || !email.trim()) { err.textContent = "Enter both your request reference and email."; return; }
    let r;
  try { r = await findRequest(ref, email); }
  catch (e) { console.error(e); err.textContent = "Something went wrong. Please try again."; return; }
  if (!r) { err.textContent = "We couldn't find a request with those details. Check your reference (like GK-1048) and email."; return; }
  err.textContent = ""; render(r); out.focus();
});
