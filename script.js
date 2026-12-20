/* ==========================================================================
   Md. Anas Ahmad Nirob — Portfolio Interactions
   Pure Vanilla JavaScript (zero dependencies)
   ========================================================================== */

/**
 * Edit this single object to personalize your contact details and links.
 * Empty URLs show a helpful reminder toast instead of navigating away.
 */
const PROFILE_CONFIG = {
  email: "anasahmadnirob21@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/anasahmadnirob21@gmail.com",
  social: {
    github: "https://github.com/AnasAhmadNirob?tab=repositories",
    linkedin: "https://www.linkedin.com/in/anas-ahmad-nirob-436a74371/",
    facebook: "https://www.facebook.com/share/1R6xAiuyR5/",
    scholar: ""    // e.g. "assets/Md-Anas-Ahmad-Nirob-CV.pdf"
  }
};

/**
 * Interactive IC Die block descriptions (Hero showcase)
 */
const DIE_BLOCKS = {
  logic: {
    id: "BLOCK 01 // RTL & LOGIC",
    bus: "VERILOG HDL",
    title: "Digital Logic & Verilog HDL",
    desc: "42 Verilog design & testbench pairs covering gates, MUX/DEMUX, adders, flip-flops, shift registers, counters, and LFSR — simulated via Icarus Verilog & GTKWave."
  },
  vlsi: {
    id: "BLOCK 02 // VLSI",
    bus: "SILICON",
    title: "VLSI, ASIC & Digital IC Design",
    desc: "Developing a chip-level mindset from RTL modeling toward SystemVerilog verification, FPGA prototyping, STA, and scalable ASIC/VLSI architecture."
  },
  circuits: {
    id: "BLOCK 03 // CIRCUITS",
    bus: "ANALOG / MIXED",
    title: "Circuit Design & Electronics",
    desc: "Exploring foundational electronic components, schematic simulation in Proteus, and turning circuit theory into dependable practical prototypes."
  },
  semi: {
    id: "BLOCK 04 // DEVICES",
    bus: "PHYSICS",
    title: "Semiconductor Technology",
    desc: "Studying the physics and materials beneath modern microelectronics — from silicon fundamentals to reliable device operation."
  },
  code: {
    id: "BLOCK 05 // COMPUTE",
    bus: "SOFTWARE",
    title: "Programming & Problem-Solving",
    desc: "Building structured programs in C and C++, learning Python, and exploring Arduino — with console C projects hosted on GitHub."
  },
  edu: {
    id: "BLOCK 06 // IMPACT",
    bus: "LEADERSHIP",
    title: "Education & Entrepreneurship",
    desc: "Involved in educational initiatives that make learning more accessible and effective, paired with collaborative leadership and innovation."
  }
};

/**
 * GitHub repository modal data — synced with github.com/AnasAhmadNirob.
 */
const PROJECT_TRACKS = {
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
      "Dual Dark Wafer & Light Drafting Paper themes persisted via localStorage across pages",
      "Interactive Silicon Die block diagram and animated circuit-trace HTML5 canvas hero",
      "Standalone Digital Logic Workbench (workbench.html) with 7 TTL gates, clickable truth tables, oscilloscope timing canvas, and keyboard shortcuts",
      "Validated FormSubmit contact form with honeypot spam guard and automatic mailto: fallback"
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
  initProfileConfig();
  initThemeToggle();
  initNavigation();
  initScrollEffects();
  initDieDiagram();
  initFocusFilter();
  initVerilogFilter();
  initTrackModal();
  initContactSection();
  initCircuitCanvas();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* ---------- Toast helper ---------- */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/* ---------- Profile Config Hydration ---------- */
function initProfileConfig() {
  const emailDisplay = document.getElementById("emailDisplay");
  if (emailDisplay) {
    emailDisplay.textContent = PROFILE_CONFIG.email;
    if (emailDisplay.tagName === "A") {
      emailDisplay.setAttribute("href", `mailto:${PROFILE_CONFIG.email}`);
    }
  }

  document.querySelectorAll("[data-social]").forEach((link) => {
    const key = link.getAttribute("data-social");
    const url = PROFILE_CONFIG.social[key];
    if (url) {
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`Add your ${link.textContent.trim()} URL in PROFILE_CONFIG (script.js).`);
      });
    }
  });
}

/* ---------- Theme Toggle ---------- */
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

/* ---------- Scroll Progress, Header Border, Active Links & Reveals ---------- */
function initScrollEffects() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 16);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll reveals
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}

/* ---------- Interactive Silicon Die Diagram ---------- */
function initDieDiagram() {
  const blocks = document.querySelectorAll(".die-block");
  const traces = document.querySelectorAll(".die-traces path");
  const readoutId = document.getElementById("readoutId");
  const readoutBus = document.getElementById("readoutBus");
  const readoutTitle = document.getElementById("readoutTitle");
  const readoutDesc = document.getElementById("readoutDesc");

  if (!blocks.length) return;

  const activate = (key) => {
    const data = DIE_BLOCKS[key];
    if (!data) return;

    blocks.forEach((blk) => {
      blk.classList.toggle("is-active", blk.dataset.die === key);
    });
    traces.forEach((tr) => {
      tr.classList.toggle("is-lit", tr.dataset.trace === key);
    });

    if (readoutId) readoutId.textContent = data.id;
    if (readoutBus) readoutBus.textContent = data.bus;
    if (readoutTitle) readoutTitle.textContent = data.title;
    if (readoutDesc) readoutDesc.textContent = data.desc;
  };

  blocks.forEach((blk) => {
    const key = blk.dataset.die;
    blk.addEventListener("click", () => activate(key));
    blk.addEventListener("mouseenter", () => activate(key));
    blk.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate(key);
      }
    });
  });

  activate("logic");
}

/* ---------- Focus Areas Filter ---------- */
function initFocusFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#focusGrid .focus-card");
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("is-visible");
      });
    });
  });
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
        if (match) {
          card.classList.add("is-visible");
          visibleGroups++;
        }
      });

      if (countEl) {
        const pairs = pairCounts[target] ?? visibleGroups;
        countEl.textContent = `Showing ${visibleGroups} groups · ${pairs} design+TB pairs`;
      }
    });
  });
}

/* ---------- Project / Repository Modal ---------- */
function initTrackModal() {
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
    const data = PROJECT_TRACKS[key];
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

/* ---------- Contact Copy & Validation ---------- */
function initContactSection() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = PROFILE_CONFIG.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied";
        showToast(`Copied: ${email}`);
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  if (!form) return;

  const submitBtn = document.getElementById("submitBtn");
  const submitLabel = document.getElementById("submitLabel");

  const setError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };

  const buildMailtoUrl = (name, email, topic, message) => {
    const subject = `[Portfolio · ${topic}] Message from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      "",
      message
    ].join("\n");
    return `mailto:${PROFILE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const setStatus = (text, options = {}) => {
    if (!formStatus) return;
    const { isError = false, linkHref = "", linkLabel = "" } = options;
    formStatus.classList.toggle("is-error", isError);
    formStatus.textContent = text;
    if (linkHref && linkLabel) {
      const link = document.createElement("a");
      link.href = linkHref;
      link.textContent = linkLabel;
      formStatus.append(" ", link);
    }
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const topic = document.getElementById("senderTopic").value;
    const message = document.getElementById("senderMessage").value.trim();
    const honey = form.querySelector('input[name="_honey"]')?.value || "";

    // Silently ignore bots filling the hidden honeypot field
    if (honey) {
      form.reset();
      return;
    }

    let valid = true;
    setError("nameError", "");
    setError("emailError", "");
    setError("messageError", "");
    setStatus("");

    if (name.length < 2) {
      setError("nameError", "Please enter your name.");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("emailError", "Please enter a valid email address.");
      valid = false;
    }

    if (message.length < 10) {
      setError("messageError", "Please write at least 10 characters.");
      valid = false;
    }

    if (!valid) return;

    const mailtoUrl = buildMailtoUrl(name, email, topic, message);

    // If opened directly from disk (file://), use pre-filled email client directly
    if (window.location.protocol === "file:") {
      setStatus(
        `Opening your email app to send to ${PROFILE_CONFIG.email}.`,
        { linkHref: mailtoUrl, linkLabel: "Click here if it didn’t open." }
      );
      window.location.href = mailtoUrl;
      showToast("Email draft opened in your mail app.");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = "Sending…";

    try {
      const response = await fetch(PROFILE_CONFIG.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          _subject: `[Portfolio · ${topic}] Message from ${name}`,
          _template: "table",
          _captcha: "false"
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === "false" || data.success === false) {
        throw new Error(data.message || "Submission failed");
      }

      form.reset();
      setStatus(`Message sent to ${PROFILE_CONFIG.email}! Thank you for reaching out.`);
      showToast("Message sent successfully!");
    } catch {
      setStatus(
        `Could not send directly right now. Send it to ${PROFILE_CONFIG.email} instead:`,
        { isError: true, linkHref: mailtoUrl, linkLabel: "Open in your email app" }
      );
      showToast("Direct send unavailable — email app link ready.");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = "Send Message";
    }
  });
}

/* ---------- Subtle Animated Circuit Trace Background Canvas ---------- */
function initCircuitCanvas() {
  const canvas = document.getElementById("circuitCanvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let nodes = [];

  const getPalette = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return {
      line: isLight ? "rgba(20, 23, 28, 0.08)" : "rgba(241, 239, 233, 0.06)",
      node: isLight ? "rgba(166, 106, 34, 0.35)" : "rgba(216, 155, 86, 0.35)",
      pulse: isLight ? "rgba(14, 122, 114, 0.65)" : "rgba(78, 194, 182, 0.72)"
    };
  };

  const buildNodes = () => {
    nodes = [];
    const step = 64;
    const cols = Math.ceil(width / step) + 1;
    const rows = Math.ceil(height / step) + 1;
    const count = Math.min(26, Math.floor((cols * rows) / 6));

    for (let i = 0; i < count; i++) {
      const gx = Math.floor(Math.random() * cols) * step;
      const gy = Math.floor(Math.random() * rows) * step;
      const horizontal = Math.random() > 0.5;
      const len = (Math.floor(Math.random() * 3) + 2) * step;
      nodes.push({
        x1: gx,
        y1: gy,
        x2: horizontal ? gx + len : gx,
        y2: horizontal ? gy : gy + len,
        phase: Math.random(),
        speed: 0.0018 + Math.random() * 0.0022
      });
    }
  };

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
    draw(false);
  };

  const draw = (animate = true) => {
    ctx.clearRect(0, 0, width, height);
    const palette = getPalette();

    // Faint orthogonal trace segments
    ctx.lineWidth = 1;
    nodes.forEach((n) => {
      ctx.strokeStyle = palette.line;
      ctx.beginPath();
      ctx.moveTo(n.x1, n.y1);
      ctx.lineTo(n.x2, n.y2);
      ctx.stroke();

      // Endpoint vias
      ctx.fillStyle = palette.node;
      ctx.beginPath();
      ctx.arc(n.x1, n.y1, 2, 0, Math.PI * 2);
      ctx.arc(n.x2, n.y2, 2, 0, Math.PI * 2);
      ctx.fill();

      // Moving signal pulse
      if (!prefersReduced) {
        const px = n.x1 + (n.x2 - n.x1) * n.phase;
        const py = n.y1 + (n.y2 - n.y1) * n.phase;
        ctx.fillStyle = palette.pulse;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();

        if (animate) {
          n.phase = (n.phase + n.speed) % 1;
        }
      }
    });

    if (animate && !prefersReduced && !document.hidden) {
      rafId = requestAnimationFrame(() => draw(true));
    }
  };

  const start = () => {
    cancelAnimationFrame(rafId);
    if (!prefersReduced && !document.hidden) {
      draw(true);
    } else {
      draw(false);
    }
  };

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", start);

  // Redraw colors immediately on theme switch
  const themeObserver = new MutationObserver(() => {
    if (prefersReduced) draw(false);
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });

  resize();
  start();
}
