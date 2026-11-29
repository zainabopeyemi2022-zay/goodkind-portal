// Shared header + footer so every page stays consistent.
(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  const link = (href, label) => `<a href="${href}"${page === href ? ' aria-current="page"' : ""}>${label}</a>`;
  const h = document.getElementById("site-header");
  if (h) h.outerHTML = `
  <header class="site-header"><div class="container header-inner">
    <a href="index.html" class="logo">goodkind</a>
    <button id="menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" class="nav" aria-label="Main">
      ${link("index.html", "Services")}${link("enquiry.html", "Make an enquiry")}${link("track.html", "Track a request")}${link("about.html", "About")}${link("help.html", "Help")}
    </nav>
    <a href="contact.html" class="btn btn-light header-cta">Get in touch</a>
  </div></header>`;
  const f = document.getElementById("site-footer");
  if (f) f.outerHTML = `
  <footer class="site-footer"><div class="container footer-inner">
    <a href="index.html" class="logo">goodkind</a>
    <p>A little help. A better everyday.</p>
    <nav aria-label="Footer"><a href="help.html">Help centre</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy</a><a href="admin.html">Staff</a></nav>
    <p class="legal">© 2026 Goodkind Services. All rights reserved.</p>
  </div></footer>`;
  const btn = document.getElementById("menu-toggle"), nav = document.getElementById("nav");
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));
})();
