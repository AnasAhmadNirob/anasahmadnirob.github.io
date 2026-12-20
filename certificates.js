/* ==========================================================================
   Certifications Gallery — Standalone Page Controller
   Pure Vanilla JavaScript (zero dependencies)
   ========================================================================== */

const CERTIFICATES = {
  "verilog-hands-on": {
    title: "Verilog HDL – Hands On",
    category: "HDL / Digital Design",
    date: "19 December 2026",
    pdf: "assets/certificates/verilog-hdl-hands-on.pdf",
    verifyUrl: ""
  },
  "verilog-fundamentals": {
    title: "Verilog Coding – Fundamentals",
    category: "EDA Academy · HDL",
    date: "19 December 2026",
    pdf: "assets/certificates/verilog-coding-fundamentals.pdf",
    verifyUrl: "https://www.edaacademy.com/certificates/a45b93e4-1d8f-4dac-8e19-c4da5a8b81c7"
  },
  "verilog-robei": {
    title: "Learning Verilog Language Based on Robei EDA",
    category: "EDA Academy · Robei EDA",
    date: "19 December 2026",
    pdf: "assets/certificates/verilog-robei-eda.pdf",
    verifyUrl: "https://www.edaacademy.com/certificates/6516c695-31d0-4ab0-88a7-2bfbfe2a6dc7"
  },
  "leadership-cqps": {
    title: "Leadership Fundamentals for Young Professionals",
    category: "CQPS · Leadership",
    date: "25 November 2026",
    pdf: "assets/certificates/leadership-fundamentals-cqps.pdf",
    verifyUrl: ""
  },
  "env-risk-cqps": {
    title: "Environmental Aspects, Impacts & Risk Assessment",
    category: "CQPS · Professional Development",
    date: "19 December 2026",
    pdf: "assets/certificates/environmental-risk-assessment-cqps.pdf",
    verifyUrl: ""
  }
};

const pdfAvailability = {};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initCertFilter();
  initCertViewer();
  checkPdfAssets();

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

/* ---------- Detect real PDFs without creating broken embeds ---------- */
async function checkPdfAssets() {
  const cards = document.querySelectorAll("[data-cert-id]");
  const noteBanner = document.getElementById("certAssetNote");
  const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
  let anyMissing = false;

  if (!isHttp) {
    if (noteBanner) noteBanner.hidden = false;
    return;
  }

  await Promise.all(
    Array.from(cards).map(async (card) => {
      const id = card.dataset.certId;
      const pdfUrl = card.dataset.pdf;
      const slot = card.querySelector("[data-preview-slot]");
      const stateEl = card.querySelector("[data-pdf-state]");
      const dlBtn = card.querySelector("[data-download-pdf]");

      try {
        const res = await fetch(pdfUrl, { method: "HEAD" });
        const ok = res.ok;
        pdfAvailability[id] = ok;

        if (ok && slot) {
          const obj = document.createElement("object");
          obj.setAttribute("data", `${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`);
          obj.setAttribute("type", "application/pdf");
          obj.setAttribute("aria-label", `${card.dataset.title} PDF preview`);
          slot.innerHTML = "";
          slot.appendChild(obj);
        } else {
          anyMissing = true;
          if (stateEl) stateEl.textContent = "Original PDF not yet uploaded";
          if (dlBtn) {
            dlBtn.classList.add("is-disabled");
            dlBtn.setAttribute("aria-disabled", "true");
          }
        }
      } catch {
        pdfAvailability[id] = false;
        anyMissing = true;
        if (stateEl) stateEl.textContent = "Original PDF not yet uploaded";
        if (dlBtn) {
          dlBtn.classList.add("is-disabled");
          dlBtn.setAttribute("aria-disabled", "true");
        }
      }
    })
  );

  if (noteBanner) noteBanner.hidden = !anyMissing;
}

/* ---------- Category Filter ---------- */
function initCertFilter() {
  const filterBtns = document.querySelectorAll("[data-cfilter]");
  const cards = document.querySelectorAll("#certGrid .cert-card");
  const countEl = document.getElementById("certCount");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.cfilter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      let visible = 0;
      cards.forEach((card) => {
        const tags = (card.dataset.ccat || "").split(/\s+/);
        const match = target === "all" || tags.includes(target);
        card.classList.toggle("is-hidden", !match);
        if (match) visible++;
      });

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${cards.length} certificates`;
      }
    });
  });
}

/* ---------- Certificate PDF Viewer Modal ---------- */
function initCertViewer() {
  const modal = document.getElementById("certModal");
  const closeBtn = document.getElementById("certModalClose");
  const titleEl = document.getElementById("certModalTitle");
  const catEl = document.getElementById("certModalCat");
  const dateEl = document.getElementById("certModalDate");
  const viewerEl = document.getElementById("certModalViewer");
  const openNewEl = document.getElementById("certModalOpenNew");
  const dlEl = document.getElementById("certModalDownload");
  const verifyEl = document.getElementById("certModalVerify");
  if (!modal) return;

  let lastTrigger = null;

  const openModal = (id, trigger) => {
    const cert = CERTIFICATES[id];
    if (!cert) return;

    lastTrigger = trigger || null;
    titleEl.textContent = cert.title;
    catEl.textContent = cert.category;
    dateEl.textContent = cert.date;

    const available = pdfAvailability[id] !== false;
    viewerEl.innerHTML = "";
    if (available) {
      const obj = document.createElement("object");
      obj.setAttribute("data", cert.pdf);
      obj.setAttribute("type", "application/pdf");
      obj.setAttribute("aria-label", `${cert.title} certificate PDF`);
      obj.innerHTML = `<div class="cert-preview-fallback"><span class="mono-tag">PDF PREVIEW UNAVAILABLE</span><strong>${cert.pdf}</strong><span class="cert-pdf-state">Use the buttons below to open or download the original PDF.</span></div>`;
      viewerEl.appendChild(obj);
      openNewEl.setAttribute("href", cert.pdf);
      dlEl.setAttribute("href", cert.pdf);
      openNewEl.classList.remove("is-disabled");
      dlEl.classList.remove("is-disabled");
    } else {
      viewerEl.innerHTML = `<div class="cert-preview-fallback"><span class="mono-tag">ORIGINAL PDF PENDING UPLOAD</span><strong>${cert.pdf}</strong><span class="cert-pdf-state">Place the original certificate PDF in assets/certificates/ to enable preview and download.</span></div>`;
      openNewEl.setAttribute("href", "#");
      dlEl.setAttribute("href", "#");
      openNewEl.classList.add("is-disabled");
      dlEl.classList.add("is-disabled");
    }

    if (cert.verifyUrl) {
      verifyEl.setAttribute("href", cert.verifyUrl);
      verifyEl.hidden = false;
    } else {
      verifyEl.hidden = true;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    viewerEl.innerHTML = "";
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-view-cert]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.viewCert, btn));
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
