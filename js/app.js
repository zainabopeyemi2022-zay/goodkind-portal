// Home page: filterable services
const grid = document.getElementById("service-grid");
const tabsBox = document.getElementById("tabs");
const searchInput = document.getElementById("search");
const statusEl = document.getElementById("results-status");
let activeCategory = "All";

function buildTabs() {
  tabsBox.innerHTML = "";
  ["All", ...new Set(SERVICES.map(s => s.category))].forEach(cat => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.textContent = cat;
    b.setAttribute("aria-pressed", cat === activeCategory);
    b.addEventListener("click", () => { activeCategory = cat; buildTabs(); renderServices(); });
    tabsBox.appendChild(b);
  });
}
function renderServices() {
  const term = searchInput.value.trim().toLowerCase();
  const list = SERVICES.filter(s => (activeCategory === "All" || s.category === activeCategory) &&
    (!term || (s.name + " " + s.desc).toLowerCase().includes(term)));
  grid.innerHTML = list.length ? "" : '<p class="empty">No services match your search. Try a different word.</p>';
  list.forEach(s => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<span class="cat">${esc(s.category)}</span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
      <div class="card-foot"><span>From ${naira(s.price)}</span><a href="enquiry.html?service=${encodeURIComponent(s.name)}">Get a quote →</a></div>`;
    grid.appendChild(card);
  });
  statusEl.textContent = `${list.length} service${list.length === 1 ? "" : "s"} shown`;
}
searchInput.addEventListener("input", renderServices);
buildTabs(); renderServices();
