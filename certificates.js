/* ==========================================================================
   Certificates Page — View-Only Image Lightbox Controller
   Pure Vanilla JavaScript (zero dependencies)
   ========================================================================== */

const CERT_ITEMS = {
  "verilog-hands-on": {
    title: "Verilog HDL - Hands On",
    issuer: "Maven Silicon",
    category: "Technical Certificate",
    date: "19 Dec 2026",
    img: "assets/images/certificates/verilog-hdl-hands-on.png",
    alt: "Certificate of Completion — Verilog HDL - Hands On, issued by Maven Silicon on 19 Dec 2026",
    verifyUrl: ""
  },
  "verilog-fundamentals": {
    title: "Verilog Coding - Fundamentals",
    issuer: "EDA Academy",
    category: "Technical Certificate",
    date: "19 December 2026",
    img: "assets/images/certificates/verilog-coding-fundamentals.png",
    alt: "Certificate of Completion — Verilog Coding - Fundamentals, issued by EDA Academy on 19 December 2026",
    verifyUrl: "https://www.edaacademy.com/certificates/a45b93e4-1d8f-4dac-8e19-c4da5a8b81c7"
  },
  "verilog-robei": {
    title: "Learning Verilog Language Based on Robei EDA",
    issuer: "EDA Academy",
    category: "Technical Certificate",
    date: "19 December 2026",
    img: "assets/images/certificates/verilog-robei-eda.png",
    alt: "Certificate of Completion — Learning Verilog Language Based on Robei EDA, issued by EDA Academy on 19 December 2026",
    verifyUrl: "https://www.edaacademy.com/certificates/6516c695-31d0-4ab0-88a7-2bfbfe2a6dc7"
  },
  "leadership-cqps": {
    title: "Leadership Fundamentals for Young Professionals",
    issuer: "Certified Quality & Professional Skills (CQPS)",
    category: "Professional Development",
    date: "25 November 2026",
    img: "assets/images/certificates/leadership-fundamentals-cqps.png",
    alt: "Certificate of Completion — Leadership Fundamentals for Young Professionals, issued by CQPS on 25 November 2026",
    verifyUrl: ""
  },
  "env-risk-cqps": {
    title: "Environmental Aspects, Impacts & Risk Assessment",
    issuer: "Certified Quality & Professional Skills (CQPS)",
    category: "Professional Development",
    date: "19 December 2026",
    img: "assets/images/certificates/environmental-risk-assessment-cqps.png",
    alt: "Certificate of Completion — Environmental Aspects, Impacts & Risk Assessment, issued by CQPS on 19 December 2026",
    verifyUrl: ""
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initImageLightbox();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* ---------- Theme Toggle (synced across pages via localStorage) ---------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  const saved = localStorage.getItem("anas-portfolio-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const updateLabel = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light drafting paper theme" : "Switch to dark wafer theme"
    );
  };
  updateLabel();

  toggleBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("anas-portfolio-theme", next);
    updateLabel();
  });
}

/* ---------- Mobile Navigation ---------- */
function initNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("siteNav");
  if (!menuToggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

/* ---------- Scroll Progress & Header Border ---------- */
function initScrollProgress() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- View-Only Image Lightbox ---------- */
function initImageLightbox() {
  const modal = document.getElementById("certModal");
  const closeBtn = document.getElementById("certModalClose");
  const titleEl = document.getElementById("certModalTitle");
  const catEl = document.getElementById("certModalCat");
  const dateEl = document.getElementById("certModalDate");
  const imgEl = document.getElementById("certModalImg");
  const metaEl = document.getElementById("certModalMeta");
  const verifyEl = document.getElementById("certModalVerify");
  if (!modal || !imgEl) return;

  // Deter casual right-click saving & dragging on certificate images
  document.querySelectorAll(".cert-protected-img").forEach((img) => {
    img.addEventListener("contextmenu", (e) => e.preventDefault());
    img.addEventListener("dragstart", (e) => e.preventDefault());
  });

  let lastTrigger = null;

  const openModal = (id, trigger) => {
    const cert = CERT_ITEMS[id];
    if (!cert) return;

    lastTrigger = trigger || null;
    titleEl.textContent = cert.title;
    catEl.textContent = cert.category;
    dateEl.textContent = cert.date;
    imgEl.setAttribute("src", cert.img);
    imgEl.setAttribute("alt", cert.alt);
    if (metaEl) metaEl.textContent = `${cert.issuer} · View-only image preview`;

    if (verifyEl) {
      if (cert.verifyUrl) {
        verifyEl.setAttribute("href", cert.verifyUrl);
        verifyEl.hidden = false;
      } else {
        verifyEl.hidden = true;
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    imgEl.setAttribute("src", "");
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-view-cert]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.viewCert, el));
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
