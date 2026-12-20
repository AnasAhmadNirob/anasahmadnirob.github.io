# Md. Anas Ahmad Nirob — Personal Portfolio

A clean, responsive personal portfolio website built with **pure HTML5, CSS3, and vanilla JavaScript** — zero frameworks, zero build tools, and instant static deployment on GitHub Pages.

- **Live Site:** [https://anasahmadnirob.github.io](https://anasahmadnirob.github.io)
- **GitHub Profile:** [https://github.com/AnasAhmadNirob?tab=repositories](https://github.com/AnasAhmadNirob?tab=repositories)
- **Repository:** [https://github.com/AnasAhmadNirob/anasahmadnirob.github.io](https://github.com/AnasAhmadNirob/anasahmadnirob.github.io)
- **License:** [MIT](./LICENSE)

> *"Dream big, stay curious, keep learning, and turn ideas into reality."*

---

## About the Site

Designed with a **Silicon Lab Notebook / Hardware Foundry** aesthetic tailored to Electronics and Communication Engineering (ECE) at **Khulna University of Engineering & Technology (KUET), Bangladesh**. It includes four connected main pages plus dedicated hardware project documentation pages, sharing a unified design system and persistent theme preference.

### 1. Portfolio Homepage (`index.html`)
- **Dual Theme System** — **Dark Wafer** (default) and **Light Drafting Paper** themes persisted across pages using `localStorage` (`anas-portfolio-theme`).
- **Interactive Silicon Die Showcase** — Click, hover, or keyboard-navigate microchip blocks (`01`–`06`) to illuminate copper signal traces and inspect each academic domain.
- **Animated Circuit-Trace Hero Canvas** — Subtle HTML5 Canvas background with moving signal pulses that pauses when the tab is hidden and respects `prefers-reduced-motion`.
- **About & Profile Datasheet** — Biodata narrative paired with an IC datasheet-style summary card.
- **Filterable Focus Areas & Skills Toolchain** — Eight core interests with category filtering, plus a clearly separated **Current Skills** vs. **Active Learning Interests** block (HDL, Programming, Simulation, Development, Hardware — no fake percentages).
- **Logic Workbench Launcher** — Section 03 preview card linking directly to the standalone interactive lab page (`workbench.html`).
- **Projects & Verilog HDL Launcher** — Section 04 preview card linking directly to the dedicated projects page (`projects.html`) and its Verilog HDL section (`projects.html#verilog`).
- **Certifications Preview** — Section 05 band highlighting the three Verilog & EDA certificates with a link to `certificates.html`.
- **Education, Leadership & Entrepreneurship** — KUET ECE academic stage, **NeoLearnia** educational startup involvement, and collaborative philosophy.
- **Working Contact Section** — Clickable `mailto:` address, one-click clipboard copy button, configured GitHub/LinkedIn/Facebook links, CV slot (`assets/documents/Anas_Ahmad_Nirob_CV.pdf`), and a validated contact form powered by [FormSubmit](https://formsubmit.co/) with automatic `mailto:` fallback when opened locally (`file://`) or offline.

### 2. Projects & Verilog HDL Library (`projects.html`)
A dedicated page organized into three sections:
- **Featured Hardware Projects (`#hardware`)** — 6-bit Counter-Type ADC, 4-bit Access Control System, Optical Pulse Detector (LM741), and Digital Logic Circuit Projects, each with dedicated documentation pages under `projects/` (overview, objectives, SVG functional block diagrams, honest status notes).
- **Verilog HDL Projects (`#verilog`)** — Filterable catalog of all 42 design + testbench pairs (84 `.v` files) from [Verilog-HDL-Initial-Stage](https://github.com/AnasAhmadNirob/Verilog-HDL-Initial-Stage), grouped into Combinational, Arithmetic, Sequential & Counters, and Code & Display with direct GitHub folder links and Icarus Verilog / GTKWave workflow reference.
- **Programming Projects (`#programming`)** — `Snake_Water_Gun` (C), `BankingSystem` (C), `anasahmadnirob.github.io`, and `Verilog-HDL-Initial-Stage`, plus a link to the `AnasAhmadNirob` profile README.

### 3. Certifications Gallery (`certificates.html`)
A dedicated gallery for five credentials (Verilog certificates prioritized first) with category filtering (`All`, `HDL & Digital Design`, `EDA Tools`, `Leadership`, `Professional Development`), native PDF preview/modal viewer, download buttons, and live EDA Academy verification links. Original PDFs go in `assets/certificates/`.

### 4. Digital Logic Workbench (`workbench.html`)
A dedicated interactive page built for exploring core digital logic gates **and** extended building blocks:
- **7 Logic Gates** — `AND` (`7408`), `OR` (`7432`), `NOT` (`7404`), `XOR` (`7486`), `NAND` (`7400`), `NOR` (`7402`), and `XNOR` (`74266`), automatically switching to a single-input layout for `NOT`.
- **10 Extended Module Simulators** — Half Adder, Full Adder, 4×1 Multiplexer, 2×4 Decoder, SR / JK / D / T Flip-Flops, 4-bit Bidirectional Counter, and 4-bit Shift Register.
- **Live Signal Propagation** — IEEE-style SVG gate symbols with color-coded active input/output wires, LED indicator, logic voltage readout (`LOW (0V)` / `HIGH (5V)`), and Boolean expression.
- **Clickable Truth Table** — Highlighted current state; click any row to apply those inputs immediately.
- **Oscilloscope Timing Diagram** — Step-waveform HTML5 Canvas plotting `A`, `B`, and `Q` over the last 24 samples, with **Sample Tick**, **Auto Clock**, and **Clear** controls.
- **7400-Series Quick Reference** — Click any IC card to load that gate directly into the simulator.
- **Keyboard Shortcuts** — `A` / `B` to toggle inputs, `1`–`7` to switch gates, and `Space` to pulse the clock.

---

## Project Structure

```text
.
├── index.html          # Main portfolio webpage
├── styles.css          # Shared design tokens, layout, responsive & theme styles
├── script.js           # Portfolio interactivity, config & contact form logic
├── projects.html       # Hardware projects, Verilog HDL Library & C/Web repos
├── projects.css        # Dedicated projects & doc page styling
├── projects.js         # Verilog category filter & repository detail modals
├── projects/           # Dedicated hardware project documentation pages
│   ├── 6bit-counter-adc.html
│   ├── 4bit-access-control.html
│   └── lm741-pulse-detector.html
├── certificates.html   # Certifications gallery & PDF viewer
├── certificates.css    # Dedicated certifications page styling
├── certificates.js     # Filter, PDF availability check & modal viewer
├── workbench.html      # Digital Logic Workbench & extended simulators
├── workbench.css       # Dedicated workbench styling
├── workbench.js        # Gate simulator, waveform canvas & 10 module simulators
├── assets/
│   ├── certificates/   # Place the 5 original certificate PDFs here
│   └── documents/      # Place Anas_Ahmad_Nirob_CV.pdf here
├── 404.html            # Custom GitHub Pages 404 page
├── robots.txt          # Search crawler rules
├── sitemap.xml         # XML sitemap for GitHub Pages URLs
├── LICENSE          # MIT License
├── README.md        # Project documentation
└── SECURITY.md      # Security policy & vulnerability reporting guide
```

---

## Running Locally

No installation or build step is required.

### Option 1: Open Directly
Double-click `index.html` (or `workbench.html`) to open it in any modern browser.

> **Note:** When opened via `file://`, the contact form automatically falls back to opening a pre-filled draft in your default email app (`mailto:anasahmadnirob21@gmail.com`).

### Option 2: Local HTTP Server (recommended for testing live form delivery)
Using Python (if installed):
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## Customization

Most personal details live in a single object at the top of `script.js`:

```js
const PROFILE_CONFIG = {
  email: "anasahmadnirob21@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/anasahmadnirob21@gmail.com",
  social: {
    github: "https://github.com/AnasAhmadNirob?tab=repositories",
    linkedin: "https://www.linkedin.com/in/anas-ahmad-nirob-436a74371/",
    facebook: "https://www.facebook.com/share/1R6xAiuyR5/",
    scholar: ""    // Optional: add your CV path or profile URL
  }
};
```

- **Projects & Repositories:** Edit `PROJECT_REPOS` in `projects.js` and the cards inside `projects.html` to update modal summaries, Verilog modules, or add new repositories as they ship.
- **Contact Form Activation:** On the first submission from a live `http://` or `https://` origin, FormSubmit sends a one-time confirmation email to `anasahmadnirob21@gmail.com`. Confirm it once to activate direct inbox delivery.
- **Theme Colors:** Adjust the CSS custom properties in `:root` (Dark Wafer) and `[data-theme="light"]` (Light Drafting Paper) inside `styles.css`.
- **Uploading Certificates & CV:** Place the 5 original certificate PDFs in `assets/certificates/` using the filenames expected by `certificates.html` (`verilog-hdl-hands-on.pdf`, `verilog-coding-fundamentals.pdf`, `verilog-robei-eda.pdf`, `leadership-fundamentals-cqps.pdf`, `environmental-risk-assessment-cqps.pdf`). Previews and downloads activate automatically on GitHub Pages. For your CV, place `Anas_Ahmad_Nirob_CV.pdf` inside `assets/documents/` and set `social.scholar: "assets/documents/Anas_Ahmad_Nirob_CV.pdf"` in `script.js`.
- **GitHub Pages Deployment:** Push to the `main` branch of `AnasAhmadNirob/anasahmadnirob.github.io` — GitHub Pages serves all static HTML/CSS/JS/PDF files directly with zero build step.
- **Cache Busting:** All HTML pages load `styles.css?v=5`. Increment the query parameter (`?v=6`, etc.) after major stylesheet updates so returning visitors immediately receive fresh styles.

---

## Accessibility & Browser Support

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`) and skip link
- Keyboard-accessible interactive die blocks, modals (`Escape` to close), navigation drawer, and workbench shortcuts
- Visible `:focus-visible` outlines and ARIA state attributes (`aria-expanded`, `aria-pressed`, `aria-selected`, `aria-live`)
- `prefers-reduced-motion` support for disabling non-essential animations and canvas pulses
- Responsive layout designed for mobile widths (including a centered, top-right hamburger menu at `<= 780px`)
- Works in all modern Chromium, Firefox, and Safari browsers

---

## External Resources Used

| Service | Purpose |
| --- | --- |
| [Google Fonts](https://fonts.google.com/) | `Space Grotesk`, `Instrument Serif`, and `JetBrains Mono` typography (with system fallbacks) |
| [FormSubmit](https://formsubmit.co/) | Serverless contact form email forwarding (with `mailto:` fallback) |

---

## Contact

- **Name:** Md. Anas Ahmad Nirob
- **Affiliation:** B.Sc. in Electronics and Communication Engineering (ECE), KUET, Bangladesh (2nd Year, 2.2)
- **GitHub:** [github.com/AnasAhmadNirob](https://github.com/AnasAhmadNirob?tab=repositories)
- **LinkedIn:** [linkedin.com/in/anas-ahmad-nirob-436a74371](https://www.linkedin.com/in/anas-ahmad-nirob-436a74371/)
- **Email:** [anasahmadnirob21@gmail.com](mailto:anasahmadnirob21@gmail.com)

---

## License

This project is open source under the [MIT License](./LICENSE).
