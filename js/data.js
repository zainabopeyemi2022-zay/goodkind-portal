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
const SUPABASE_URL = "https://cqezbthwsadaefaielkd.supabase.co";
const SUPABASE_KEY = "sb_publishable_N2B119T46gREDtw-pXozHg_qllhvsnd";
const db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const pub = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } })
  : null;

// ---- Customers (no login needed) ----
async function createRequest(d) {
  const { data, error } = await pub.rpc("create_request", {
    p_service: d.service, p_title: d.title, p_details: d.details, p_area: d.area,
    p_timing: d.timing, p_name: d.name, p_email: d.email, p_phone: d.phone || null
  });
  if (error) throw error;
  return { ref: data, email: d.email };
}
async function findRequest(ref, email) {
  const { data, error } = await pub.rpc("track_request", { p_ref: ref, p_email: email });
  if (error) throw error;
  const row = data && data[0];
  return row ? { ...row, created: row.created_at } : null;
}

// ---- Staff (logged in) ----
async function listRequests() {
  const { data, error } = await db.from("requests").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(r => ({ ...r, created: r.created_at }));
}
async function updateRequest(r, changes) {
  const history = { ...(r.history || {}) };
  if (changes.stage !== r.stage) history[changes.stage] = new Date().toISOString();
  const { data, error } = await db.from("requests").update({ ...changes, history }).eq("ref", r.ref).select("ref");
  if (error) throw error;
  if (!data || data.length === 0) throw new Error("Not saved: no permission or request not found");
  Object.assign(r, changes, { history });
}
async function deleteRequest(ref) {
  const { data, error } = await db.from("requests").delete().eq("ref", ref).select("ref");
  if (error) throw error;
  if (!data || data.length === 0) throw new Error("Not deleted: no permission");
}

// ---- Remember recent requests on this device ----
const RECENT_KEY = "gk_recent";
function getRecent() { try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; } catch { return []; } }
function rememberRequest(ref, email) {
  try {
    const list = getRecent().filter(r => r.ref !== ref);
    list.unshift({ ref, email });
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5)));
  } catch (e) { console.error(e); }
}
function forgetRecent() { try { localStorage.removeItem(RECENT_KEY); } catch (e) { console.error(e); } }