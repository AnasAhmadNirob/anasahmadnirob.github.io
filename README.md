# Md. Anas Ahmad Nirob — Personal Portfolio

A clean, responsive personal portfolio website built with **pure HTML5, CSS3, and vanilla JavaScript** — zero frameworks, zero build tools, and instant static deployment on GitHub Pages.

- **Live Site:** [https://anasahmadnirob.github.io](https://anasahmadnirob.github.io)
- **GitHub Profile:** [https://github.com/AnasAhmadNirob?tab=repositories](https://github.com/AnasAhmadNirob?tab=repositories)
- **Repository:** [https://github.com/AnasAhmadNirob/anasahmadnirob.github.io](https://github.com/AnasAhmadNirob/anasahmadnirob.github.io)
- **License:** [MIT](./LICENSE)

> *"Dream big, stay curious, keep learning, and turn ideas into reality."*

---

## About the Site

Designed with a **Silicon Lab Notebook / Hardware Foundry** aesthetic tailored to Electronics and Communication Engineering (ECE) at **Khulna University of Engineering & Technology (KUET), Bangladesh**. It includes three connected pages sharing a unified design system and persistent theme preference.

### 1. Portfolio Homepage (`index.html`)
- **Dual Theme System** — **Dark Wafer** (default) and **Light Drafting Paper** themes persisted across pages using `localStorage` (`anas-portfolio-theme`).
- **Interactive Silicon Die Showcase** — Click, hover, or keyboard-navigate microchip blocks (`01`–`06`) to illuminate copper signal traces and inspect each academic domain.
- **Animated Circuit-Trace Hero Canvas** — Subtle HTML5 Canvas background with moving signal pulses that pauses when the tab is hidden and respects `prefers-reduced-motion`.
- **About & Profile Datasheet** — Biodata narrative paired with an IC datasheet-style summary card.
- **Filterable Focus Areas** — Eight core interests (`Electronics`, `Digital Logic Design`, `Circuit Design`, `Semiconductor Technology`, `VLSI`, `Programming`, `Entrepreneurship`, and `Education & Leadership`) with category filtering.
- **Logic Workbench Launcher** — Section 03 preview card linking directly to the standalone interactive lab page (`workbench.html`).
- **Projects & Verilog HDL Launcher** — Section 04 preview card linking directly to the dedicated projects page (`projects.html`) and its Verilog HDL section (`projects.html#verilog`).
- **Education, Leadership & Philosophy** — Dedicated pillars section and editorial quote band.
- **Working Contact Section** — Clickable `mailto:` address, one-click clipboard copy button, configured GitHub/LinkedIn/Facebook links, and a validated contact form powered by [FormSubmit](https://formsubmit.co/) with automatic `mailto:` fallback when opened locally (`file://`) or offline.

### 2. Projects & Verilog HDL Library (`projects.html`)
A dedicated page showcasing all public GitHub repositories and the complete Verilog HDL library:
- **Featured Repositories (`#repos`)** — Cards and detail modals for `Verilog-HDL-Initial-Stage`, `anasahmadnirob.github.io`, `Snake_Water_Gun`, and `BankingSystem`, plus a link to the `AnasAhmadNirob` profile README.
- **Verilog HDL Projects (`#verilog`)** — Filterable catalog of all 42 design + testbench pairs (84 `.v` files) from [Verilog-HDL-Initial-Stage](https://github.com/AnasAhmadNirob/Verilog-HDL-Initial-Stage), grouped into Combinational, Arithmetic, Sequential & Counters, and Code & Display with direct GitHub folder links and Icarus Verilog / GTKWave workflow reference.

### 3. Digital Logic Workbench (`workbench.html`)
A dedicated interactive page built for exploring core digital logic gates:
- **7 Logic Gates** — `AND` (`7408`), `OR` (`7432`), `NOT` (`7404`), `XOR` (`7486`), `NAND` (`7400`), `NOR` (`7402`), and `XNOR` (`74266`), automatically switching to a single-input layout for `NOT`.
- **Live Signal Propagation** — IEEE-style SVG gate symbols with color-coded active input/output wires, LED indicator, logic voltage readout (`LOW (0V)` / `HIGH (5V)`), and Boolean expression.
- **Clickable Truth Table** — Highlighted current state; click any row to apply those inputs immediately.
- **Oscilloscope Timing Diagram** — Step-waveform HTML5 Canvas plotting `A`, `B`, and `Q` over the last 24 samples, with **Sample Tick**, **Auto Clock**, and **Clear** controls.
- **7400-Series Quick Reference** — Click any IC card to load that gate directly into the simulator.
- **Keyboard Shortcuts** — `A` / `B` to toggle inputs, `1`–`7` to switch gates, and `Space` to pulse the clock.

---

## Project Structure

```text
.
├── index.html       # Main portfolio webpage
├── styles.css       # Shared design tokens, layout, responsive & theme styles
├── script.js        # Portfolio interactivity, config & contact form logic
├── projects.html    # Standalone Projects & Verilog HDL Library page
├── projects.css     # Dedicated projects page styling (extends styles.css)
├── projects.js      # Verilog category filter & repository detail modals
├── workbench.html   # Standalone Digital Logic Workbench webpage
├── workbench.css    # Dedicated workbench page styling (extends styles.css)
├── workbench.js     # Gate simulator, waveform canvas & keyboard shortcuts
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
- **Cache Busting:** All three HTML pages load `styles.css?v=4`. Increment the query parameter (`?v=5`, etc.) after major stylesheet updates so returning visitors immediately receive fresh styles.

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
