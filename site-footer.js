(function () {
  function renderSiteFooter() {
    const host = document.getElementById("site-footer");
    if (!host || host.dataset.mounted === "true") return;

    const inPages =
      host.hasAttribute("data-in-pages") ||
      /\/pages(?:\/|$)/i.test(window.location.pathname) ||
      /\/pages\//i.test(window.location.href);

    const page = (file) => (inPages ? file : `pages/${file}`);
    const detail = (slug) => `${page("detail.html")}?slug=${slug}`;

    host.innerHTML = `
      <footer class="site-footer">
        <div class="footer-container">
          <div class="footer-brand">
            <h2>GPRK</h2>
            <p>
              Enterprise AV infrastructure, LED display systems and immersive visual
              environments built for modern organizations.
            </p>
          </div>
          <div class="footer-links">
            <div class="footer-column">
              <span>Solutions</span>
              <a href="${page("products.html")}">Products</a>
              <a href="${page("professional-displays.html")}">Professional Displays</a>
              <a href="${page("oem.html")}">OEM Solutions</a>
            </div>
            <div class="footer-column">
              <span>Industries</span>
              <a href="${page("industries.html")}">All Industries</a>
              <a href="${detail("corporate")}">Corporate</a>
              <a href="${detail("education")}">Education</a>
            </div>
            <div class="footer-column">
              <span>Company</span>
              <a href="${page("about.html")}">About</a>
              <a href="${detail("careers")}">Careers</a>
              <a href="${page("contact.html")}">Contact</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 GPRK Technologies Pvt. Ltd.</p>
          <p>Built for enterprise environments.</p>
        </div>
      </footer>
    `;

    host.dataset.mounted = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSiteFooter);
  } else {
    renderSiteFooter();
  }
})();
