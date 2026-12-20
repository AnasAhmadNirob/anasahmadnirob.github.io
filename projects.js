/* ==========================================================================
   Projects & Verilog HDL Library — Standalone Page Controller
   Pure Vanilla JavaScript (zero dependencies)
   ========================================================================== */

const PROJECT_REPOS = {
  "verilog-repo": {
    status: "Active Repo · MIT",
    category: "Verilog HDL",
    title: "Verilog-HDL-Initial-Stage",
    summary: "An expanding collection of 42 Verilog HDL design and testbench pairs (84 total .v files) developed while mastering combinational, arithmetic, sequential, and code-conversion digital design.",
    topics: [
      "Combinational & bus logic: 8-bit ALU (carry/zero flags), 4×1 MUX, 1×4 DEMUX, 2×4 decoder, 4×2 priority encoder (casez), 8-bit even/odd parity generators & checkers, and vector/scalar gates",
      "Arithmetic: 4-bit structural Ripple Carry Adder, 4-bit Carry Look-Ahead Adder (g/p equations), 4-bit BCD Adder (+6 correction), and 8-bit 2's complement subtractor",
      "Sequential: D/JK/SR/T flip-flops, NAND SR latch, SISO/SIPO/PISO/PIPO shift registers, 8-bit universal shift register, 8-bit left/right barrel shifters, and 8-bit LFSR",
      "Counters & conversion: Async/Sync Up, Down, Up/Down & Ripple counters, parameterized MOD-N bidirectional counter, Ring & Johnson counters, Binary↔Gray converters, and BCD-to-7-segment decoder"
    ],
    nextLabel: "Simulation Workflow",
    next: "All 42 designs include dedicated testbenches; 34 include $dumpfile VCD generation for GTKWave waveform inspection using Icarus Verilog.",
    repoUrl: "https://github.com/AnasAhmadNirob/Verilog-HDL-Initial-Stage",
    repoLabel: "Open Verilog Repository ↗"
  },
  "portfolio-repo": {
    status: "Live Site · MIT",
    category: "HTML / CSS / JS",
    title: "anasahmadnirob.github.io",
    summary: "Zero-dependency personal portfolio website showcasing my KUET ECE background, Verilog HDL library, GitHub repositories, and a standalone Digital Logic Workbench.",
    topics: [
      "Dual Dark Wafer & Light Drafting Paper themes persisted via localStorage across all pages",
      "Interactive Silicon Die block diagram and animated circuit-trace HTML5 canvas hero",
      "Standalone Digital Logic Workbench (workbench.html) with 7 TTL gates, clickable truth tables, oscilloscope timing canvas, and keyboard shortcuts",
      "Dedicated Projects & Verilog HDL page (projects.html) with category filtering and validated FormSubmit contact form on the homepage"
    ],
    nextLabel: "Live Site & Source",
    next: "Hosted statically via GitHub Pages with clean semantic HTML, CSS custom properties, and pure vanilla JavaScript.",
    repoUrl: "https://github.com/AnasAhmadNirob/anasahmadnirob.github.io",
    repoLabel: "View Portfolio Source ↗"
  },
  "snake-repo": {
    status: "CSE-1210 Project",
    category: "C Programming",
    title: "Snake_Water_Gun",
    summary: "A modular, menu-driven 5-round console game written in C as part of the university CSE-1210 course, pairing classic game logic with structs, pointers, and file I/O.",
    topics: [
      "Structured modular design across playgame(), result(), updatescore(), showscore(), gamerules(), and ASCII title()",
      "Tracks player and computer scores with a C struct updated via pointer (call by reference)",
      "Uses rand() seeded with time(0) for randomized computer moves across 5-round matches",
      "Reads rules from Game_Rules.txt and appends timestamped match history to score.txt"
    ],
    nextLabel: "Source Repository",
    next: "Includes snake_water_gun.c, Game_Rules.txt, README documentation, and MIT license. Compile with gcc snake_water_gun.c -o game.",
    repoUrl: "https://github.com/AnasAhmadNirob/Snake_Water_Gun",
    repoLabel: "Open Snake_Water_Gun ↗"
  },
  "banking-repo": {
    status: "Console App",
    category: "C Programming",
    title: "BankingSystem",
    summary: "A console-based ATM and banking simulation in C practicing conditionals, switch-case menus, operators, and integer/floating-point state management.",
    topics: [
      "Password-gated entry prompt (PIN check) with retry loop",
      "Interactive menu supporting balance inquiry, deposits, and withdrawals",
      "Validates sufficient balance before completing withdrawals and formats currency to two decimal places",
      "Includes old-password verification and confirmation flow for changing the PIN"
    ],
    nextLabel: "Source Repository",
    next: "Single-file implementation (BankingSystem.c) demonstrating core C control-flow fundamentals.",
    repoUrl: "https://github.com/AnasAhmadNirob/BankingSystem",
    repoLabel: "Open BankingSystem ↗"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initVerilogFilter();
  initRepoModal();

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

/* ---------- Verilog HDL Module Filter ---------- */
function initVerilogFilter() {
  const filterBtns = document.querySelectorAll("[data-vfilter]");
  const cards = document.querySelectorAll("#verilogGrid .verilog-card");
  const countEl = document.getElementById("verilogCount");
  if (!filterBtns.length || !cards.length) return;

  const pairCounts = {
    all: 42,
    combinational: 13,
    arithmetic: 4,
    sequential: 22,
    conversion: 3
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.vfilter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      let visibleGroups = 0;
      cards.forEach((card) => {
        const match = target === "all" || card.dataset.vcat === target;
        card.classList.toggle("is-hidden", !match);
        if (match) visibleGroups++;
      });

      if (countEl) {
        const pairs = pairCounts[target] ?? visibleGroups;
        countEl.textContent = `Showing ${visibleGroups} groups · ${pairs} design+TB pairs`;
      }
    });
  });
}

/* ---------- Repository Detail Modal ---------- */
function initRepoModal() {
  const modal = document.getElementById("trackModal");
  const closeBtn = document.getElementById("modalClose");
  const statusEl = document.getElementById("modalStatus");
  const categoryEl = document.getElementById("modalCategory");
  const titleEl = document.getElementById("modalTitle");
  const summaryEl = document.getElementById("modalSummary");
  const topicsEl = document.getElementById("modalTopics");
  const nextLabelEl = document.getElementById("modalNextLabel");
  const nextEl = document.getElementById("modalNext");
  const actionsEl = document.getElementById("modalActions");
  const repoLinkEl = document.getElementById("modalRepoLink");

  if (!modal) return;

  let lastTrigger = null;

  const openModal = (key, trigger) => {
    const data = PROJECT_REPOS[key];
    if (!data) return;

    lastTrigger = trigger || null;
    statusEl.textContent = data.status;
    categoryEl.textContent = data.category;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;
    topicsEl.innerHTML = data.topics.map((t) => `<li>${t}</li>`).join("");
    if (nextLabelEl) nextLabelEl.textContent = data.nextLabel || "Notes";
    nextEl.textContent = data.next;

    if (actionsEl && repoLinkEl) {
      if (data.repoUrl) {
        repoLinkEl.setAttribute("href", data.repoUrl);
        repoLinkEl.textContent = data.repoLabel || "Open on GitHub ↗";
        actionsEl.hidden = false;
      } else {
        actionsEl.hidden = true;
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
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project, btn));
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
