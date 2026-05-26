(function () {
  function renderSiteHeader() {
    const host = document.getElementById("site-header");
    if (!host || host.dataset.mounted === "true" || host.querySelector(".topbar--enterprise")) {
      host?.setAttribute("data-mounted", "true");
      return;
    }

    const inPages =
      host.hasAttribute("data-in-pages") ||
      /\/pages(?:\/|$)/i.test(window.location.pathname) ||
      /\/pages\//i.test(window.location.href);

    const home = inPages ? "../index.html" : "index.html";
    const page = (file) => (inPages ? file : `pages/${file}`);
    const detail = (slug) => `${page("detail.html")}?slug=${slug}`;

    const menuLink = (href, label) =>
      `<a href="${href}"><span class="menu-arrow" aria-hidden="true">›</span>${label}</a>`;

    const productsCol = `
      <div class="mega-column">
        <p class="menu-heading">Our products</p>
        ${menuLink(page("professional-displays.html"), "Professional Displays")}
        ${menuLink(page("outdoor-video-walls.html"), "Outdoor Video Walls")}
        ${menuLink(page("indoor-video-walls.html"), "Indoor Video Walls")}
        ${menuLink(page("interactive-display.html"), "Interactive Display")}
      </div>`;

    const servicesCol = `
      <div class="mega-column">
        <p class="menu-heading">Our services</p>
        ${menuLink(detail("video-wall-solution"), "Video Wall Solution")}
        ${menuLink(detail("video-conferencing"), "Video Conferencing")}
        ${menuLink(detail("digital-signage-display"), "Digital Signage Display")}
        ${menuLink(detail("large-format-displays"), "Large Format Displays")}
        ${menuLink(detail("auditorium-av-solution"), "Auditorium AV Solution")}
      </div>`;

    host.innerHTML = `
      <div class="mobile-overlay" aria-hidden="true"></div>
      <header class="topbar topbar--enterprise" aria-label="Main navigation">
        <div class="nav-container">
          <a href="${home}" class="brand" aria-label="GPRK home">GPRK</a>
          <nav class="desktop-nav" aria-label="Primary">
            <div class="mega-wrapper" data-nav-dropdown>
              <button class="nav-link-btn" type="button" aria-expanded="false" aria-haspopup="true">
                What we do <span class="nav-chevron" aria-hidden="true"></span>
              </button>
              <div class="mega-menu mega-menu--wide" role="menu">${productsCol}${servicesCol}</div>
            </div>
            <div class="mega-wrapper" data-nav-dropdown>
              <button class="nav-link-btn" type="button" aria-expanded="false" aria-haspopup="true">
                Industries we serve <span class="nav-chevron" aria-hidden="true"></span>
              </button>
              <div class="mega-menu mega-menu--compact" role="menu">
                <div class="mega-column">
                  ${menuLink(page("industries.html"), "All Industries")}
                  ${menuLink(detail("corporate"), "Corporate")}
                  ${menuLink(detail("education"), "Education")}
                  ${menuLink(detail("retail"), "Retail")}
                  ${menuLink(detail("healthcare"), "Healthcare")}
                  ${menuLink(detail("hospitality"), "Hospitality")}
                  ${menuLink(detail("public-sector"), "Public Sector")}
                </div>
              </div>
            </div>
            <div class="mega-wrapper" data-nav-dropdown>
              <button class="nav-link-btn" type="button" aria-expanded="false" aria-haspopup="true">
                About us <span class="nav-chevron" aria-hidden="true"></span>
              </button>
              <div class="mega-menu mega-menu--compact" role="menu">
                <div class="mega-column">
                  ${menuLink(page("about.html"), "About GPRK")}
                  ${menuLink(detail("company"), "Company")}
                  ${menuLink(page("oem.html"), "OEM Solutions")}
                  ${menuLink(detail("partners"), "Partners")}
                  ${menuLink(detail("insights"), "Insights")}
                  ${menuLink(page("contact.html"), "Contact")}
                </div>
              </div>
            </div>
            <a class="nav-link-direct" href="${detail("careers")}">Careers</a>
          </nav>
          <div class="nav-actions">
            <button class="search-button" type="button" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/>
                <path d="M20 20L16 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              Search
            </button>
            <div class="group-mark" aria-label="GPRK Technologies Pvt. Ltd.">
              <span class="group-mark-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/>
                  <path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="group-mark-text">GPRK Technologies<br />Pvt. Ltd.</span>
            </div>
            <a class="contact-button" href="${page("contact.html")}">Contact</a>
            <button class="mobile-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
              <span class="burger-line"></span>
              <span class="burger-line"></span>
              <span class="burger-line"></span>
            </button>
          </div>
        </div>
        <div class="mobile-nav-drawer" id="mobile-nav" aria-hidden="true">
          <div class="mobile-nav-head">
            <a href="${home}" class="brand brand--mobile">GPRK</a>
            <button class="mobile-close" type="button" aria-label="Close menu">✕</button>
          </div>
          <nav class="mobile-nav-body">
            <div class="mobile-nav-group">
              <button type="button" aria-expanded="false">What we do <span class="nav-chevron"></span></button>
              <div class="mobile-nav-panel">
                <p class="menu-heading">Our products</p>
                ${menuLink(page("professional-displays.html"), "Professional Displays")}
                ${menuLink(page("outdoor-video-walls.html"), "Outdoor Video Walls")}
                ${menuLink(page("indoor-video-walls.html"), "Indoor Video Walls")}
                ${menuLink(page("interactive-display.html"), "Interactive Display")}
                <p class="menu-heading">Our services</p>
                ${menuLink(detail("video-wall-solution"), "Video Wall Solution")}
                ${menuLink(detail("video-conferencing"), "Video Conferencing")}
                ${menuLink(detail("digital-signage-display"), "Digital Signage Display")}
                ${menuLink(detail("large-format-displays"), "Large Format Displays")}
                ${menuLink(detail("auditorium-av-solution"), "Auditorium AV Solution")}
              </div>
            </div>
            <div class="mobile-nav-group">
              <button type="button" aria-expanded="false">Industries we serve <span class="nav-chevron"></span></button>
              <div class="mobile-nav-panel">
                ${menuLink(page("industries.html"), "All Industries")}
                ${menuLink(detail("corporate"), "Corporate")}
                ${menuLink(detail("education"), "Education")}
                ${menuLink(detail("retail"), "Retail")}
                ${menuLink(detail("healthcare"), "Healthcare")}
              </div>
            </div>
            <div class="mobile-nav-group">
              <button type="button" aria-expanded="false">About us <span class="nav-chevron"></span></button>
              <div class="mobile-nav-panel">
                ${menuLink(page("about.html"), "About GPRK")}
                ${menuLink(page("oem.html"), "OEM Solutions")}
                ${menuLink(detail("company"), "Company")}
              </div>
            </div>
            <a class="mobile-nav-link" href="${detail("careers")}">Careers</a>
            <a class="mobile-nav-link" href="${page("contact.html")}">Contact</a>
          </nav>
        </div>
      </header>
    `;

    host.dataset.mounted = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSiteHeader);
  } else {
    renderSiteHeader();
  }
})();
