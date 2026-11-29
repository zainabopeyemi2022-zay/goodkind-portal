// ---- Shared data + data layer. Later we swap the localStorage parts for Supabase. ----
const SERVICES = [
  { id: 1, category: "Repairs", name: "Home repairs", desc: "Leaky taps, loose handles and the fixes you've been putting off.", price: 15000 },
  { id: 2, category: "Repairs", name: "Plumbing", desc: "Blocked drains, leaks and bathroom fittings sorted properly.", price: 20000 },
  { id: 3, category: "Repairs", name: "Electrical", desc: "Sockets, lighting and safe electrical fixes.", price: 25000 },
  { id: 4, category: "Repairs", name: "Appliance repair", desc: "Washing machines, ovens and fridges back in working order.", price: 18000 },
  { id: 5, category: "Repairs", name: "Generator servicing", desc: "Routine servicing and repairs so power cuts don't stop you.", price: 20000 },
  { id: 6, category: "Repairs", name: "AC installation & servicing", desc: "Installation, gas refill and cleaning for split and window units.", price: 25000 },
  { id: 7, category: "Cleaning", name: "Cleaning & care", desc: "A regular refresh or a thorough clean for a new beginning.", price: 12000 },
  { id: 8, category: "Cleaning", name: "Deep cleaning", desc: "Top to bottom cleaning for moving in, moving out or festive seasons.", price: 45000 },
  { id: 9, category: "Outdoor", name: "Gardening", desc: "Lawn care, hedge trimming and tidy-ups for your compound.", price: 10000 },
  { id: 10, category: "Home care", name: "Painting & decorating", desc: "Fresh walls and neat finishes, inside and out.", price: 60000 },
  { id: 11, category: "Home care", name: "Property maintenance", desc: "Keep your home running smoothly, inside and out.", price: 25000 },
  { id: 12, category: "Home care", name: "Pest control", desc: "Safe, discreet treatment and prevention advice.", price: 30000 },
  { id: 13, category: "Home care", name: "Security & CCTV", desc: "Camera installation, gate locks and basic security checks.", price: 50000 }
];

const STAGES = [
  { t: "Enquiry received", d: "We've received your details." },
  { t: "Quote approved", d: "Your quote has been approved." },
  { t: "Visit confirmed", d: "Your visit has been booked." },
  { t: "Service in progress", d: "Your technician is taking care of the job." },
  { t: "All sorted", d: "Your service summary will appear here." }
];

const naira = n => "₦" + Number(n).toLocaleString("en-NG");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const KEY = "goodkind_requests";

function loadRequests() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function saveRequests(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { console.error(e); }
}
function seedDemo() {
  const list = loadRequests();
  if (!list.some(r => r.ref === "GK-1048")) {
    list.push({ ref: "GK-1048", email: "ada@example.com", title: "Kitchen tap repair", service: "Home repairs",
      area: "Yaba, Lagos", address: "24 Lavender Street, Yaba, Lagos", stage: 3, quote: 15000,
      created: "2026-11-16T09:42:00", appointment: "Wednesday, 18 Nov, 10:00 am – 12:00 pm" });
    saveRequests(list);
  }
}
// Later: replace these two functions with Supabase calls.
async function createRequest(data) {
  const list = loadRequests();
  let ref;
  do { ref = "GK-" + (1000 + Math.floor(Math.random() * 9000)); } while (list.some(r => r.ref === ref));
  const req = { ref, ...data, stage: 0, quote: null, appointment: null, created: new Date().toISOString() };
  list.push(req); saveRequests(list);
  return req;
}
async function findRequest(ref, email) {
  return loadRequests().find(r => r.ref.toLowerCase() === ref.trim().toLowerCase() && r.email.toLowerCase() === email.trim().toLowerCase()) || null;
}
seedDemo();
