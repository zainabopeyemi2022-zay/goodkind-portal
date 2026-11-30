const form = document.getElementById("enquiry-form");
const sel = document.getElementById("service");
sel.innerHTML = '<option value="">Choose a service…</option>' + SERVICES.map(s => `<option>${esc(s.name)}</option>`).join("");
const pre = new URLSearchParams(location.search).get("service");
if (pre) sel.value = pre;

const rules = {
  service: v => v ? "" : "Please choose a service.",
  title: v => v.trim().length >= 4 ? "" : "Give your enquiry a short title (at least 4 characters).",
  details: v => v.trim().length >= 15 ? "" : "Tell us a little more (at least 15 characters).",
  area: v => v.trim() ? "" : "Enter your area or city, e.g. Bodija, Ibadan.",
  first: v => v.trim() ? "" : "Enter your first name.",
  last: v => v.trim() ? "" : "Enter your last name.",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email, e.g. name@example.com.",
  phone: v => !v.trim() || /^(\+234|0)[789][01]\d{8}$/.test(v.replace(/\s/g, "")) ? "" : "Use a Nigerian number, e.g. 0803 123 4567.",
  consent: (v, el) => el.checked ? "" : "Please agree so we can contact you."
};
function check(el) {
  const msg = rules[el.name] ? rules[el.name](el.value, el) : "";
  const err = document.getElementById(el.id + "-error");
  err.textContent = msg;
  el.setAttribute("aria-invalid", msg ? "true" : "false");
  el.closest(".field")?.classList.toggle("has-error", !!msg);
  return !msg;
}
const fields = [...form.elements].filter(el => rules[el.name]);
fields.forEach(el => el.addEventListener("blur", () => check(el)));

document.getElementById("file").addEventListener("change", e => {
  const f = e.target.files[0], err = document.getElementById("file-error");
  err.textContent = "";
  if (f && (f.size > 10 * 1024 * 1024 || !/\.(jpe?g|png|pdf)$/i.test(f.name))) {
    err.textContent = "Use a JPG, PNG or PDF under 10 MB."; e.target.value = "";
  }
});

form.addEventListener("submit", async e => {
  e.preventDefault();
  const results = fields.map(check);
  if (results.includes(false)) { fields.find(el => el.getAttribute("aria-invalid") === "true").focus(); return; }
  const v = n => form.elements[n].value.trim();
    const submitBtn = form.querySelector('button[type="submit"]');
  const formError = document.getElementById("form-error");
  formError.textContent = ""; submitBtn.disabled = true;
  let req;
  try { req = await createRequest({ service: v("service"), title: v("title"), details: v("details"), area: v("area"),
    address: v("area"), timing: v("timing"), name: v("first") + " " + v("last"), email: v("email"), phone: v("phone") }); }
  catch (err) { console.error(err); formError.textContent = "Sorry, we couldn't send your enquiry. (" + (err && err.message ? err.message : err) + ")"; submitBtn.disabled = false; return; }
  form.hidden = true;
  const done = document.getElementById("done");
  done.hidden = false;
  document.getElementById("ref").textContent = req.ref;
rememberRequest(req.ref, req.email);
document.getElementById("track-link").href = "track.html?ref=" + encodeURIComponent(req.ref);
  document.getElementById("done-email").textContent = req.email;
  done.focus();
});
const est = document.getElementById("estimate");
function showEstimate() {
  const s = SERVICES.find(x => x.name === sel.value);
  est.textContent = s ? `Starting price: ${naira(s.price)}. Your final quote is confirmed before any work begins.` : "";
}
sel.addEventListener("change", showEstimate);
showEstimate();
document.getElementById("copy-ref").addEventListener("click", async e => {
  try {
    await navigator.clipboard.writeText(document.getElementById("ref").textContent);
    e.target.textContent = "Copied ✓";
  } catch { e.target.textContent = "Couldn't copy. Please select it."; }
});