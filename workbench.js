/* ==========================================================================
   Digital Logic Workbench — Standalone Controller
   Pure Vanilla JavaScript (zero dependencies)
   ========================================================================== */

const GATE_ORDER = ["AND", "OR", "NOT", "XOR", "NAND", "NOR", "XNOR"];

const LOGIC_GATES = {
  AND: {
    ic: "IC 7408 · TTL",
    inputs: 2,
    expr: "Q = A · B",
    note: "Outputs HIGH only when both A and B are HIGH.",
    fn: (a, b) => (a && b ? 1 : 0),
    svg: `
      <path class="gate-body" d="M 128 48 H 176 A 42 42 0 0 1 176 132 H 128 Z" />
    `,
    outStart: 218,
    wireEnd: 128
  },
  OR: {
    ic: "IC 7432 · TTL",
    inputs: 2,
    expr: "Q = A + B",
    note: "Outputs HIGH whenever at least one input is HIGH.",
    fn: (a, b) => (a || b ? 1 : 0),
    svg: `
      <path class="gate-body" d="M 122 48 Q 146 90 122 132 H 158 Q 204 132 224 90 Q 204 48 158 48 Z" />
    `,
    outStart: 224,
    wireEnd: 132
  },
  NOT: {
    ic: "IC 7404 · TTL",
    inputs: 1,
    expr: "Q = ¬A",
    note: "Inverter — outputs the logical complement of input A.",
    fn: (a) => (a ? 0 : 1),
    svg: `
      <path class="gate-body" d="M 136 52 L 210 90 L 136 128 Z" />
      <circle class="gate-bubble" cx="218" cy="90" r="8" />
    `,
    outStart: 226,
    wireEnd: 136
  },
  XOR: {
    ic: "IC 7486 · TTL",
    inputs: 2,
    expr: "Q = A ⊕ B",
    note: "Outputs HIGH when inputs A and B are different.",
    fn: (a, b) => (a !== b ? 1 : 0),
    svg: `
      <path fill="none" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" d="M 112 48 Q 136 90 112 132" />
      <path class="gate-body" d="M 126 48 Q 150 90 126 132 H 160 Q 206 132 226 90 Q 206 48 160 48 Z" />
    `,
    outStart: 226,
    wireEnd: 120
  },
  NAND: {
    ic: "IC 7400 · TTL",
    inputs: 2,
    expr: "Q = ¬(A · B)",
    note: "Universal gate — outputs LOW only when both inputs are HIGH.",
    fn: (a, b) => (a && b ? 0 : 1),
    svg: `
      <path class="gate-body" d="M 128 48 H 170 A 42 42 0 0 1 170 132 H 128 Z" />
      <circle class="gate-bubble" cx="220" cy="90" r="8" />
    `,
    outStart: 228,
    wireEnd: 128
  },
  NOR: {
    ic: "IC 7402 · TTL",
    inputs: 2,
    expr: "Q = ¬(A + B)",
    note: "Universal gate — outputs HIGH only when both inputs are LOW.",
    fn: (a, b) => (a || b ? 0 : 1),
    svg: `
      <path class="gate-body" d="M 122 48 Q 146 90 122 132 H 152 Q 198 132 216 90 Q 198 48 152 48 Z" />
      <circle class="gate-bubble" cx="224" cy="90" r="8" />
    `,
    outStart: 232,
    wireEnd: 132
  },
  XNOR: {
    ic: "IC 74266 · TTL",
    inputs: 2,
    expr: "Q = ¬(A ⊕ B)",
    note: "Equivalence gate — outputs HIGH when both inputs match.",
    fn: (a, b) => (a === b ? 1 : 0),
    svg: `
      <path fill="none" stroke="var(--text)" stroke-width="2.6" stroke-linecap="round" d="M 112 48 Q 136 90 112 132" />
      <path class="gate-body" d="M 126 48 Q 150 90 126 132 H 154 Q 198 132 216 90 Q 198 48 154 48 Z" />
      <circle class="gate-bubble" cx="224" cy="90" r="8" />
    `,
    outStart: 232,
    wireEnd: 120
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initNavigation();
  initScrollProgress();
  initWorkbench();
  initExtendedLabs();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* ---------- Theme Toggle (synced with index.html via localStorage) ---------- */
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

/* ---------- Full Digital Logic Workbench ---------- */
function initWorkbench() {
  const gateBtns = document.querySelectorAll(".gate-btn");
  const refCards = document.querySelectorAll("[data-load-gate]");
  const toggleA = document.getElementById("toggleA");
  const toggleB = document.getElementById("toggleB");
  const stateA = document.getElementById("stateA");
  const stateB = document.getElementById("stateB");
  const wireA = document.getElementById("wireA");
  const wireB = document.getElementById("wireB");
  const wireQ = document.getElementById("wireQ");
  const nodeA = document.getElementById("nodeA");
  const nodeB = document.getElementById("nodeB");
  const nodeQ = document.getElementById("nodeQ");
  const labelA = document.getElementById("labelA");
  const labelB = document.getElementById("labelB");
  const gateSymbol = document.getElementById("gateSymbol");
  const outputCard = document.getElementById("outputCard");
  const outputVal = document.getElementById("outputVal");
  const outputLevel = document.getElementById("outputLevel");
  const boolExpr = document.getElementById("boolExpr");
  const gateNote = document.getElementById("gateNote");
  const icTag = document.getElementById("icTag");
  const truthGateName = document.getElementById("truthGateName");
  const truthHeadRow = document.getElementById("truthHeadRow");
  const truthBody = document.getElementById("truthBody");
  const legendB = document.getElementById("legendB");
  const sampleCount = document.getElementById("sampleCount");
  const stepBtn = document.getElementById("stepBtn");
  const clockBtn = document.getElementById("clockBtn");
  const clearWaveBtn = document.getElementById("clearWaveBtn");
  const waveCanvas = document.getElementById("waveformCanvas");

  if (!gateSymbol || !truthBody || !waveCanvas) return;

  const ctx = waveCanvas.getContext("2d");
  const MAX_SAMPLES = 24;

  let currentGate = "AND";
  let a = 0;
  let b = 0;
  let history = [];
  let clockTimer = null;
  let clockTick = 0;

  const recordSample = () => {
    const def = LOGIC_GATES[currentGate];
    const q = def.fn(a, b);
    history.push({ a, b, q, gate: currentGate });
    if (history.length > MAX_SAMPLES) {
      history.shift();
    }
    drawWaveform();
  };

  const drawWaveform = () => {
    const rect = waveCanvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(280, rect.width - 20);
    const height = 220;

    waveCanvas.width = width * dpr;
    waveCanvas.height = height * dpr;
    waveCanvas.style.width = `${width}px`;
    waveCanvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const gridColor = isLight ? "rgba(20, 23, 28, 0.08)" : "rgba(241, 239, 233, 0.07)";
    const textColor = isLight ? "#4f5763" : "#9ba3ae";
    const colorA = isLight ? "#0e7a72" : "#4ec2b6";
    const colorB = isLight ? "#2f64c7" : "#7aa2f7";
    const colorQ = isLight ? "#a66a22" : "#d89b56";

    ctx.clearRect(0, 0, width, height);

    const padLeft = 46;
    const padRight = 14;
    const plotW = width - padLeft - padRight;
    const isSingle = LOGIC_GATES[currentGate].inputs === 1;

    const lanes = [
      { key: "a", label: "A", yHigh: 26, yLow: 60, color: colorA, dimmed: false },
      { key: "b", label: "B", yHigh: 92, yLow: 126, color: colorB, dimmed: isSingle },
      { key: "q", label: "Q", yHigh: 158, yLow: 192, color: colorQ, dimmed: false }
    ];

    // Background vertical grid lines
    const slotW = plotW / MAX_SAMPLES;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let i = 0; i <= MAX_SAMPLES; i++) {
      const x = padLeft + i * slotW;
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x, 206);
      ctx.stroke();
    }

    // Lane labels & baseline guides
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textBaseline = "middle";
    lanes.forEach((lane) => {
      ctx.globalAlpha = lane.dimmed ? 0.3 : 1;
      ctx.fillStyle = lane.color;
      ctx.fillText(lane.label, 12, (lane.yHigh + lane.yLow) / 2);

      ctx.strokeStyle = gridColor;
      ctx.beginPath();
      ctx.moveTo(padLeft, lane.yLow);
      ctx.lineTo(padLeft + plotW, lane.yLow);
      ctx.stroke();

      if (history.length > 0) {
        ctx.strokeStyle = lane.color;
        ctx.lineWidth = 2.4;
        ctx.lineJoin = "round";
        ctx.beginPath();

        history.forEach((sample, idx) => {
          const val = sample[lane.key];
          const xStart = padLeft + idx * slotW;
          const xEnd = xStart + slotW;
          const y = val === 1 ? lane.yHigh : lane.yLow;

          if (idx === 0) {
            ctx.moveTo(xStart, y);
          } else {
            ctx.lineTo(xStart, y);
          }
          ctx.lineTo(xEnd, y);
        });
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    });

    if (history.length === 0) {
      ctx.fillStyle = textColor;
      ctx.font = '400 12px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("Toggle inputs or press Auto Clock to record waveform", padLeft + plotW / 2, 110);
      ctx.textAlign = "left";
    }

    if (sampleCount) {
      sampleCount.textContent = `${history.length} ${history.length === 1 ? "sample" : "samples"}`;
    }
  };

  const render = (shouldRecord = false) => {
    const def = LOGIC_GATES[currentGate];
    const isSingle = def.inputs === 1;
    const q = def.fn(a, b);

    // Active buttons & reference cards
    gateBtns.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.gate === currentGate));
    refCards.forEach((card) => card.classList.toggle("is-active", card.dataset.loadGate === currentGate));

    // Inputs
    stateA.textContent = String(a);
    stateB.textContent = isSingle ? "—" : String(b);
    toggleA.classList.toggle("is-high", a === 1);
    toggleB.classList.toggle("is-high", !isSingle && b === 1);
    toggleB.classList.toggle("is-disabled", isSingle);
    toggleB.disabled = isSingle;
    toggleA.setAttribute("aria-pressed", String(a === 1));
    toggleB.setAttribute("aria-pressed", String(!isSingle && b === 1));

    // SVG Symbol & wires
    gateSymbol.innerHTML = def.svg;
    wireQ.setAttribute("d", `M ${def.outStart} 90 H 338`);

    if (isSingle) {
      wireA.setAttribute("d", `M 14 90 H ${def.wireEnd}`);
      nodeA.setAttribute("cy", "90");
      labelA.setAttribute("y", "76");
      wireB.classList.add("is-dimmed");
      nodeB.classList.add("is-dimmed");
      labelB.classList.add("is-dimmed");
      wireB.classList.remove("is-high");
      nodeB.classList.remove("is-high");
      legendB.classList.add("is-dimmed");
    } else {
      wireA.setAttribute("d", `M 14 62 H ${def.wireEnd}`);
      wireB.setAttribute("d", `M 14 118 H ${def.wireEnd}`);
      nodeA.setAttribute("cy", "62");
      labelA.setAttribute("y", "48");
      wireB.classList.remove("is-dimmed");
      nodeB.classList.remove("is-dimmed");
      labelB.classList.remove("is-dimmed");
      wireB.classList.toggle("is-high", b === 1);
      nodeB.classList.toggle("is-high", b === 1);
      legendB.classList.remove("is-dimmed");
    }

    wireA.classList.toggle("is-high", a === 1);
    nodeA.classList.toggle("is-high", a === 1);
    wireQ.classList.toggle("is-output-high", q === 1);
    nodeQ.classList.toggle("is-high", q === 1);
    outputCard.classList.toggle("is-high", q === 1);

    outputVal.textContent = String(q);
    outputLevel.textContent = q === 1 ? "HIGH (5V)" : "LOW (0V)";
    boolExpr.textContent = def.expr;
    gateNote.textContent = def.note;
    icTag.textContent = def.ic;
    truthGateName.textContent = currentGate;

    // Interactive Truth Table
    if (isSingle) {
      truthHeadRow.innerHTML = `<th scope="col">A</th><th scope="col">Q</th>`;
      const rows = [0, 1];
      truthBody.innerHTML = rows
        .map((ra) => {
          const rq = def.fn(ra, 0);
          const active = ra === a ? ' class="is-current"' : "";
          return `<tr${active} data-ra="${ra}" data-rb="${b}"><td>${ra}</td><td>${rq}</td></tr>`;
        })
        .join("");
    } else {
      truthHeadRow.innerHTML = `<th scope="col">A</th><th scope="col">B</th><th scope="col">Q</th>`;
      const rows = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1]
      ];
      truthBody.innerHTML = rows
        .map(([ra, rb]) => {
          const rq = def.fn(ra, rb);
          const active = ra === a && rb === b ? ' class="is-current"' : "";
          return `<tr${active} data-ra="${ra}" data-rb="${rb}"><td>${ra}</td><td>${rb}</td><td>${rq}</td></tr>`;
        })
        .join("");
    }

    // Bind clickable truth table rows
    truthBody.querySelectorAll("tr").forEach((row) => {
      row.addEventListener("click", () => {
        a = Number(row.dataset.ra);
        b = Number(row.dataset.rb);
        render(true);
      });
    });

    if (shouldRecord) {
      recordSample();
    } else {
      drawWaveform();
    }
  };

  const selectGate = (gateKey) => {
    if (!LOGIC_GATES[gateKey]) return;
    currentGate = gateKey;
    render(true);
  };

  const pulseClock = () => {
    const isSingle = LOGIC_GATES[currentGate].inputs === 1;
    clockTick = (clockTick + 1) % (isSingle ? 2 : 4);
    if (isSingle) {
      a = clockTick & 1;
    } else {
      a = (clockTick >> 1) & 1;
      b = clockTick & 1;
    }
    render(true);
  };

  const stopClock = () => {
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    clockBtn.classList.remove("is-running");
    clockBtn.setAttribute("aria-pressed", "false");
    clockBtn.textContent = "Auto Clock: Off";
  };

  gateBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectGate(btn.dataset.gate));
  });

  refCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectGate(card.dataset.loadGate);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  toggleA.addEventListener("click", () => {
    a = a === 0 ? 1 : 0;
    render(true);
  });

  toggleB.addEventListener("click", () => {
    if (LOGIC_GATES[currentGate].inputs === 1) return;
    b = b === 0 ? 1 : 0;
    render(true);
  });

  stepBtn.addEventListener("click", () => recordSample());

  clockBtn.addEventListener("click", () => {
    if (clockTimer) {
      stopClock();
    } else {
      clockBtn.classList.add("is-running");
      clockBtn.setAttribute("aria-pressed", "true");
      clockBtn.textContent = "Auto Clock: On";
      pulseClock();
      clockTimer = setInterval(pulseClock, 850);
    }
  });

  clearWaveBtn.addEventListener("click", () => {
    stopClock();
    history = [];
    drawWaveform();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    const key = e.key.toLowerCase();
    if (key === "a") {
      a = a === 0 ? 1 : 0;
      render(true);
    } else if (key === "b" && LOGIC_GATES[currentGate].inputs === 2) {
      b = b === 0 ? 1 : 0;
      render(true);
    } else if (key === " ") {
      e.preventDefault();
      pulseClock();
    } else if (key >= "1" && key <= "7") {
      const idx = Number(key) - 1;
      if (GATE_ORDER[idx]) selectGate(GATE_ORDER[idx]);
    }
  });

  // Redraw waveform on resize or theme switch
  window.addEventListener("resize", drawWaveform);
  const themeObserver = new MutationObserver(drawWaveform);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });

  // Seed initial sample
  render(true);
}

/* ---------- Extended Combinational & Sequential Simulators ---------- */
function initExtendedLabs() {
  const tabs = document.querySelectorAll("[data-ext]");
  const body = document.getElementById("extSimBody");
  const exprEl = document.getElementById("extExpr");
  const noteEl = document.getElementById("extNote");
  if (!tabs.length || !body) return;

  let active = "half-adder";
  const st = {
    a: 0, b: 0, cin: 0,
    d: [0, 1, 0, 1],
    s1: 0, s0: 0,
    en: 1,
    s: 0, r: 0, j: 1, k: 0, din: 1, t: 1,
    q: 0, invalid: false,
    count: 0, up: 1, cen: 1,
    srIn: 1, srBits: [0, 0, 0, 0]
  };

  const pinBtn = (label, val, key, idx = -1) =>
    `<button type="button" class="ext-pin${val ? " is-high" : ""}" data-pin="${key}" data-idx="${idx}" aria-pressed="${Boolean(val)}">
      <span class="pin-label">${label}</span>
      <strong>${val}</strong>
    </button>`;

  const ledBox = (label, val, isInvalid = false) =>
    `<div class="ext-led${isInvalid ? " is-invalid" : val ? " is-high" : ""}">
      <span class="pin-label">${label}</span>
      <strong>${isInvalid ? "X" : val}</strong>
    </div>`;

  const renderExt = () => {
    let html = "";
    let expr = "";
    let note = "";

    if (active === "half-adder") {
      const sum = st.a ^ st.b;
      const carry = st.a & st.b;
      expr = "Sum = A ⊕ B  ·  Carry = A · B";
      note = "Adds two single-bit binary inputs A and B without carry-in.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Inputs</span>
          <div class="ext-btn-row">${pinBtn("A", st.a, "a")}${pinBtn("B", st.b, "b")}</div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">Outputs</span>
          <div class="ext-out-row">${ledBox("SUM", sum)}${ledBox("CARRY", carry)}</div>
        </div>`;
    } else if (active === "full-adder") {
      const sum = st.a ^ st.b ^ st.cin;
      const cout = (st.a & st.b) | ((st.a ^ st.b) & st.cin);
      expr = "Sum = A ⊕ B ⊕ Cin  ·  Cout = (A·B) + ((A⊕B)·Cin)";
      note = "Adds three bits (A, B, and carry-in Cin) — building block of Ripple Carry Adders.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Inputs</span>
          <div class="ext-btn-row">${pinBtn("A", st.a, "a")}${pinBtn("B", st.b, "b")}${pinBtn("Cin", st.cin, "cin")}</div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">Outputs</span>
          <div class="ext-out-row">${ledBox("SUM", sum)}${ledBox("Cout", cout)}</div>
        </div>`;
    } else if (active === "mux") {
      const sel = (st.s1 << 1) | st.s0;
      const y = st.d[sel];
      expr = `Y = D[S1 S0]  →  D${sel} selected`;
      note = "Routes the selected data line (D0–D3) to output Y based on S1 and S0.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Data Inputs &amp; Select Lines</span>
          <div class="ext-btn-row">
            ${pinBtn("D0", st.d[0], "d", 0)}${pinBtn("D1", st.d[1], "d", 1)}${pinBtn("D2", st.d[2], "d", 2)}${pinBtn("D3", st.d[3], "d", 3)}
          </div>
          <div class="ext-btn-row">${pinBtn("S1", st.s1, "s1")}${pinBtn("S0", st.s0, "s0")}</div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">Output</span>
          <div class="ext-out-row">${ledBox("Y", y)}</div>
          <div class="ext-readout-box">Select = <strong>${st.s1}${st.s0}₂</strong> (D${sel})</div>
        </div>`;
    } else if (active === "decoder") {
      const idx = (st.a << 1) | st.b;
      const outs = [0, 1, 2, 3].map((i) => (st.en && i === idx ? 1 : 0));
      expr = "Y_i = EN · m_i(A1, A0)";
      note = "One-hot active-high decoder — all outputs stay LOW when EN = 0.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Enable &amp; Address</span>
          <div class="ext-btn-row">${pinBtn("EN", st.en, "en")}${pinBtn("A1", st.a, "a")}${pinBtn("A0", st.b, "b")}</div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">Decoded Outputs</span>
          <div class="ext-out-row">${outs.map((v, i) => ledBox(`Y${i}`, v)).join("")}</div>
        </div>`;
    } else if (active === "sr-ff") {
      expr = "Q(next) = S + R'·Q  (S=R=1 invalid)";
      note = "Press Pulse CLK to latch inputs on the rising clock edge.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Inputs &amp; Clock</span>
          <div class="ext-btn-row">${pinBtn("S", st.s, "s")}${pinBtn("R", st.r, "r")}</div>
          <div class="ext-btn-row">
            <button type="button" class="btn-ctrl" data-action="clk">Pulse CLK ↑</button>
            <button type="button" class="btn-ctrl btn-ctrl-ghost" data-action="rst">Reset Q=0</button>
          </div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">State</span>
          <div class="ext-out-row">${ledBox("Q", st.q, st.invalid)}${ledBox("Q'", st.q ? 0 : 1, st.invalid)}</div>
        </div>`;
    } else if (active === "jk-ff") {
      expr = "Q(next) = J·Q' + K'·Q  (J=K=1 toggles)";
      note = "Press Pulse CLK to update Q (00 hold, 01 reset, 10 set, 11 toggle).";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Inputs &amp; Clock</span>
          <div class="ext-btn-row">${pinBtn("J", st.j, "j")}${pinBtn("K", st.k, "k")}</div>
          <div class="ext-btn-row">
            <button type="button" class="btn-ctrl" data-action="clk">Pulse CLK ↑</button>
            <button type="button" class="btn-ctrl btn-ctrl-ghost" data-action="rst">Reset Q=0</button>
          </div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">State</span>
          <div class="ext-out-row">${ledBox("Q", st.q)}${ledBox("Q'", st.q ? 0 : 1)}</div>
        </div>`;
    } else if (active === "d-ff") {
      expr = "Q(next) = D";
      note = "Edge-triggered D flip-flop captures D on every rising CLK pulse.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Input &amp; Clock</span>
          <div class="ext-btn-row">${pinBtn("D", st.din, "din")}</div>
          <div class="ext-btn-row">
            <button type="button" class="btn-ctrl" data-action="clk">Pulse CLK ↑</button>
            <button type="button" class="btn-ctrl btn-ctrl-ghost" data-action="rst">Reset Q=0</button>
          </div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">State</span>
          <div class="ext-out-row">${ledBox("Q", st.q)}${ledBox("Q'", st.q ? 0 : 1)}</div>
        </div>`;
    } else if (active === "t-ff") {
      expr = "Q(next) = T ⊕ Q";
      note = "Toggles Q on each rising CLK edge when T = 1; holds when T = 0.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Input &amp; Clock</span>
          <div class="ext-btn-row">${pinBtn("T", st.t, "t")}</div>
          <div class="ext-btn-row">
            <button type="button" class="btn-ctrl" data-action="clk">Pulse CLK ↑</button>
            <button type="button" class="btn-ctrl btn-ctrl-ghost" data-action="rst">Reset Q=0</button>
          </div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">State</span>
          <div class="ext-out-row">${ledBox("Q", st.q)}${ledBox("Q'", st.q ? 0 : 1)}</div>
        </div>`;
    } else if (active === "counter") {
      const bin = st.count.toString(2).padStart(4, "0");
      expr = st.up ? "Q(next) = (Q + 1) mod 16" : "Q(next) = (Q − 1) mod 16";
      note = "Synchronous 4-bit bidirectional counter with Enable and async Reset.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Controls</span>
          <div class="ext-btn-row">${pinBtn("EN", st.cen, "cen")}${pinBtn(st.up ? "UP" : "DOWN", st.up, "up")}</div>
          <div class="ext-btn-row">
            <button type="button" class="btn-ctrl" data-action="clk">Pulse CLK ↑</button>
            <button type="button" class="btn-ctrl btn-ctrl-ghost" data-action="rst">Reset 0000</button>
          </div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">4-Bit Output</span>
          <div class="ext-out-row">
            ${bin.split("").map((b, i) => ledBox(`Q${3 - i}`, Number(b))).join("")}
          </div>
          <div class="ext-readout-box">Decimal: <strong>${st.count}</strong> · Hex: <strong>0x${st.count.toString(16).toUpperCase()}</strong></div>
        </div>`;
    } else if (active === "shift-reg") {
      expr = "Q[3:0] <= {Q[2:0], SI}  (left shift)";
      note = "4-bit SISO/SIPO serial-in shift register — set SI and press Shift CLK ↑.";
      html = `
        <div class="ext-group">
          <span class="ext-group-title">Serial Input &amp; Clock</span>
          <div class="ext-btn-row">${pinBtn("SI", st.srIn, "srIn")}</div>
          <div class="ext-btn-row">
            <button type="button" class="btn-ctrl" data-action="clk">Shift CLK ↑</button>
            <button type="button" class="btn-ctrl btn-ctrl-ghost" data-action="rst">Clear 0000</button>
          </div>
        </div>
        <div class="ext-group">
          <span class="ext-group-title">Register Stages</span>
          <div class="ext-out-row">
            ${st.srBits.map((v, i) => ledBox(`Q${3 - i}`, v)).join("")}
          </div>
          <div class="ext-readout-box">Binary: <strong>${st.srBits.join("")}₂</strong></div>
        </div>`;
    }

    body.innerHTML = html;
    if (exprEl) exprEl.textContent = expr;
    if (noteEl) noteEl.textContent = note;

    body.querySelectorAll("[data-pin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.pin;
        const idx = Number(btn.dataset.idx);
        if (key === "d" && idx >= 0) {
          st.d[idx] = st.d[idx] ? 0 : 1;
        } else {
          st[key] = st[key] ? 0 : 1;
        }
        renderExt();
      });
    });

    body.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.action;
        if (act === "rst") {
          st.q = 0;
          st.invalid = false;
          if (active === "counter") st.count = 0;
          if (active === "shift-reg") st.srBits = [0, 0, 0, 0];
        } else if (act === "clk") {
          if (active === "sr-ff") {
            if (st.s && st.r) { st.invalid = true; }
            else {
              st.invalid = false;
              if (st.s && !st.r) st.q = 1;
              else if (!st.s && st.r) st.q = 0;
            }
          } else if (active === "jk-ff") {
            st.invalid = false;
            if (st.j && st.k) st.q = st.q ? 0 : 1;
            else if (st.j && !st.k) st.q = 1;
            else if (!st.j && st.k) st.q = 0;
          } else if (active === "d-ff") {
            st.invalid = false;
            st.q = st.din;
          } else if (active === "t-ff") {
            st.invalid = false;
            if (st.t) st.q = st.q ? 0 : 1;
          } else if (active === "counter" && st.cen) {
            st.count = st.up ? (st.count + 1) % 16 : (st.count + 15) % 16;
          } else if (active === "shift-reg") {
            st.srBits = [st.srBits[1], st.srBits[2], st.srBits[3], st.srIn];
          }
        }
        renderExt();
      });
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      active = tab.dataset.ext;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      renderExt();
    });
  });

  renderExt();
}
