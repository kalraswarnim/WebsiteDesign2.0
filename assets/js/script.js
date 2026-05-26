const mobileDrawer = document.querySelector(".mobile-nav-drawer");
const mobileOverlay = document.querySelector(".mobile-overlay");
const mobileToggle = document.querySelector(".mobile-menu-toggle");
const mobileClose = document.querySelector(".mobile-close");
const navDropdowns = Array.from(document.querySelectorAll("[data-nav-dropdown]"));

function setMobileNav(open) {
  mobileDrawer?.classList.toggle("active", open);
  mobileOverlay?.classList.toggle("active", open);
  document.body.classList.toggle("nav-open", open);
  mobileToggle?.setAttribute("aria-expanded", open ? "true" : "false");
  mobileDrawer?.setAttribute("aria-hidden", open ? "false" : "true");
  if (!open) {
    document.querySelectorAll(".mobile-nav-group.is-open").forEach((g) => {
      g.classList.remove("is-open");
      g.querySelector("button")?.setAttribute("aria-expanded", "false");
    });
  }
}

function closeAllDropdowns(except) {
  navDropdowns.forEach((wrapper) => {
    if (wrapper === except) return;
    wrapper.classList.remove("is-open");
    wrapper.querySelector(".nav-link-btn")?.setAttribute("aria-expanded", "false");
  });
}

function toggleDropdown(wrapper) {
  const isOpen = wrapper.classList.contains("is-open");
  closeAllDropdowns();
  if (!isOpen) {
    wrapper.classList.add("is-open");
    wrapper.querySelector(".nav-link-btn")?.setAttribute("aria-expanded", "true");
  }
}

navDropdowns.forEach((wrapper) => {
  const trigger = wrapper.querySelector(".nav-link-btn");
  if (!trigger) return;

  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (window.innerWidth <= 980) return;
    toggleDropdown(wrapper);
  });
});

document.addEventListener("click", (event) => {
  if (window.innerWidth <= 980) return;
  const inside = event.target.closest("[data-nav-dropdown]");
  if (!inside) closeAllDropdowns();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAllDropdowns();
    setMobileNav(false);
  }
});

mobileToggle?.addEventListener("click", () => setMobileNav(true));
mobileClose?.addEventListener("click", () => setMobileNav(false));
mobileOverlay?.addEventListener("click", () => setMobileNav(false));

document.querySelectorAll(".mobile-nav-group > button").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.parentElement;
    const willOpen = !group.classList.contains("is-open");

    document.querySelectorAll(".mobile-nav-group.is-open").forEach((openGroup) => {
      if (openGroup !== group) {
        openGroup.classList.remove("is-open");
        openGroup.querySelector("button")?.setAttribute("aria-expanded", "false");
      }
    });

    group.classList.toggle("is-open", willOpen);
    button.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });
});

function initRevealAnimations() {
  const revealNodes = document.querySelectorAll("[data-reveal]:not(.motion-reveal)");
  revealNodes.forEach((node, index) => {
    node.classList.add("motion-reveal");
    node.style.setProperty("--delay", `${Math.min(index * 30, 150)}ms`);
  });

  if (!revealNodes.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px 120px 0px", threshold: 0.06 },
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }
}

initRevealAnimations();
document.addEventListener("product-content-ready", initRevealAnimations);
