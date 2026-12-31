<div align="center">
  <img src="./verdant/logo.svg" alt="VERDANT Logo" width="240" />

  <h1>VERDANT — Living Canopy &amp; Botanical Field Studies</h1>

  <p>
    <strong>A zero-build 3D WebGL forest experience featuring real-time atmosphere lighting modes (Emerald, Dawn, Biolume), bioluminescent spore particles, a procedural Web Audio soundscape, and an interactive specimen archive.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/verdant/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Fverdant-34D399?style=for-the-badge&labelColor=0C120F" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/verdant">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Fverdant-A3E635?style=for-the-badge&labelColor=0C120F" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Three.js-WebGL%20Canopy-16241C?style=for-the-badge&logo=threedotjs&logoColor=A3E635" alt="Three.js WebGL" />
    <img src="https://img.shields.io/badge/Web%20Audio-Procedural%20Synth-0C120F?style=for-the-badge&labelColor=16241C" alt="Web Audio API" />
    <img src="https://img.shields.io/badge/HTML5-Zero%20Build-0C120F?style=for-the-badge&logo=html5&logoColor=34D399" alt="HTML5 Zero Build" />
    <img src="https://img.shields.io/badge/Atmosphere-3%20Live%20Moods-A3E635?style=for-the-badge&labelColor=0C120F" alt="Atmosphere Switcher" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/verdant/">
    <img src="./verdant/verdant-demo.gif" alt="VERDANT interactive 3D living canopy preview" width="100%" />
  </a>
  <br />
  <sub><em>Live preview recorded directly from the WebGL canopy build — <a href="https://annorisfdez.github.io/verdant/">open the interactive demo</a>.</em></sub>
</div>

---

## What It Does

**VERDANT** is an interactive **Botanical Field Studies** web experience pairing a procedural **Three.js** living forest canvas with a custom enhancement layer (`assets/verdant-enhance.css` and `assets/verdant-enhance.js`). Visitors can shift between three real-time lighting moods (**Emerald**, **Dawn**, and **Biolume**), listen to a synthesized forest breeze with pentatonic chimes, track live canopy elevation (`420m → 1,280m`) as they scroll, and inspect four documented botanical specimens in an accessible field-notes modal.

---

## What Problem It Solves

Environmental storytelling sites often rely on heavy video backgrounds and large audio files that load slowly and offer little interactivity. **VERDANT** solves this by synthesizing atmosphere, floating spore physics, and ambient forest audio **entirely in the browser** with zero build step and zero external media downloads.

---

## Who It's For

- **Conservation groups, botanical studios, and eco-design brands** looking for serene, high-impact digital storytelling.
- **Creative technologists** exploring procedural **Three.js** lighting moods, Canvas2D particle overlays, and native **Web Audio API** sound design.
- **Frontend developers** who want a clean reference for zero-bundler GitHub Pages WebGL deployment.

---

## Key Features

- **Real-Time Atmosphere Switcher (`Emerald` · `Dawn` · `Biolume`):** Toggles `data-verdant-mood` state to shift GPU-composited lighting grades over the live 3D forest stage and update spore glow palettes in sync.
- **Bioluminescent Spore Particle Layer:** Dedicated `requestAnimationFrame` Canvas2D overlay animating 34 drifting spores with sinusoidal horizontal sway and mood-reactive glow radius.
- **Procedural Web Audio Soundscape:** Synthesizes filtered pink-noise canopy breeze paired with gentle randomized pentatonic chimes using the native `AudioContext`—no MP3 or WAV files needed.
- **Scroll-Driven Elevation Telemetry:** Continuously maps scroll progress across the botanical journey to simulated altitude (`420m → 1,280m`).
- **Interactive Field Notes Specimen Archive:** Accessible `role="dialog"` glassmorphic modal detailing *High-Altitude Cushion Moss*, *Cloud-Forest Canopy Fern*, *Luminous Cedar Bark Lichen*, and *Rain-Washed Basalt Core*, complete with Escape and backdrop dismissal.
- **Zero-Build Static Delivery:** Ships straight from `main` with local `three.min.js`, bundled `Lexend` WOFF2 typography, and `.nojekyll` for reliable GitHub Pages serving.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Core Markup & Styling** | HTML5, CSS3 custom properties, glassmorphic UI layer |
| **3D Scene Engine** | Three.js (`assets/three.min.js`), procedural canopy stage |
| **Particle Overlay** | HTML5 Canvas2D (`requestAnimationFrame` spore physics) |
| **Audio Synthesis** | Native Web Audio API (`AudioContext`, filtered pink noise, oscillators) |
| **Typography** | Self-hosted `Lexend` WOFF2 |
| **Hosting** | GitHub Pages (`main` branch, zero-build static deployment) |

---

## Live Demo

Explore the live interactive experience here: **[https://annorisfdez.github.io/verdant/](https://annorisfdez.github.io/verdant/)**

**What to try:**
1. Switch between **Emerald**, **Dawn**, and **Biolume** atmosphere modes to watch the forest lighting and glowing spores shift immediately.
2. Enable the **Web Audio sound toggle** to hear the synthesized canopy breeze and soft pentatonic chimes.
3. Scroll down past the elevation telemetry to **After the Rain**, then open the **Field Notes modal** to browse the four botanical specimens.

---

## How to Install & Run Locally

**VERDANT** requires no Node build step or package installation—serve the repository root with any static HTTP server.

```bash
git clone https://github.com/annorisfdez/verdant.git
cd verdant
npx serve .
```

Or using Python 3:

```bash
python3 -m http.server 8000
```

Open `http://localhost:3000` (with `npx serve`) or `http://localhost:8000` (with Python) in your browser.

---

## Key Screenshots

### Live Website Walkthrough

| Emerald Noon Hero (`1440×900`) | Biolume Dusk & Glowing Spores |
| :---: | :---: |
| <img src="./verdant/01-hero-emerald.png" alt="VERDANT Emerald Noon Hero" width="420" /> | <img src="./verdant/02-biolume-dusk.png" alt="VERDANT Biolume Dusk" width="420" /> |

| Canopy Field Journey | After the Rain Finale |
| :---: | :---: |
| <img src="./verdant/03-canopy-journey.png" alt="VERDANT Canopy Journey" width="420" /> | <img src="./verdant/04-after-the-rain.png" alt="VERDANT After the Rain" width="420" /> |

| Field Notes Specimen Modal | Mobile Responsive View (`390×844`) |
| :---: | :---: |
| <img src="./verdant/05-field-notes-modal.png" alt="VERDANT Field Notes Modal" width="420" /> | <img src="./verdant/06-mobile-responsive.png" alt="VERDANT Mobile Responsive View" width="240" /> |

### Botanical Editorial Cards

| Eco-Stove Field Card (`assets/card-ecostove.jpg`) | Stewardship Ethos Card (`assets/card-ethos.jpg`) |
| :---: | :---: |
| <img src="./assets/card-ecostove.jpg" alt="VERDANT Eco-Stove Field Study" width="380" /> | <img src="./assets/card-ethos.jpg" alt="VERDANT Stewardship Ethos" width="380" /> |

---

## What I Learned Building It

- **Procedural audio without asset bloat:** Crafting a soothing, non-fatiguing pink-noise filter chain and pentatonic sine chimes solely with the browser's `AudioContext`.
- **Non-invasive enhancement architecture:** Layering atmosphere controls, telemetry, and specimen modals cleanly on top of a core WebGL scene via decoupled `verdant-enhance.*` modules.
- **Accessible dialog UX over WebGL:** Properly managing keyboard `Escape` dismissal, backdrop clicks, and focus clarity inside a dark glassmorphic overlay.
- **Zero-bundler reliability:** Auditing every font, script, and image path under a `/verdant/` subpath to guarantee zero `404` responses on GitHub Pages.

---

## Project Status & Future Improvements

**Current status:** Live, zero-build, and deployed directly from `main` on GitHub Pages with verified desktop (`1440×900`) and mobile (`390×844`) WebGL rendering.

**Planned improvements:**
- Expand the **Field Notes archive** with filterable habitat tags and interactive specimen sketches.
- Add a **per-soundscape volume mixer** (separate breeze vs. chime levels).
- Support **`prefers-reduced-motion` presets** to pause spore drift automatically when requested by the OS.
- Add **shareable mood deep-links** (e.g., `?mood=biolume`) so visitors can link directly to a specific lighting state.
