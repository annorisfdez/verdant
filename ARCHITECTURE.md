# VERDANT — Architecture & Interactive Enhancement Engineering

## 1. Deployment Topology

VERDANT ships as a **zero-build static WebGL experience** deployed directly from `main` to GitHub Pages (`https://annoris.github.io/verdant/`):

```mermaid
flowchart TD
    A["index.html (Procedural Three.js Living Canopy)"] --> B["assets/three.min.js + Lexend WOFF2"]
    A --> C["assets/verdant-enhance.css & .js (Atmosphere + Audio + Field Notes)"]
    B & C --> D["Playwright WebGL QA (1440x900 & 390x844 · 0 Errors)"]
    D --> E["GitHub Pages (https://annoris.github.io/verdant/)"]
```

## 2. Custom Interactive Enhancement Layer (`assets/verdant-enhance.*`)

| Module | Implementation |
| :--- | :--- |
| **Atmosphere Switcher** | Real-time `data-verdant-mood` state (`noon`, `dawn`, `dusk`) driving GPU-composited lighting transitions on the live WebGL canvas and synchronized spore palette shifts. |
| **Bioluminescent Spore Canvas** | Dedicated `requestAnimationFrame` overlay rendering 34 soft-glow drifting spores with sinusoidal horizontal drift and mood-reactive glow radius. |
| **Procedural Web Audio Engine** | Synthesized filtered pink-noise forest breeze paired with randomized pentatonic sine-wave chimes using native `AudioContext` (zero audio file payloads). |
| **Field Notes Specimen Modal** | Accessible `role="dialog"` glassmorphic botanical archive with Escape/backdrop dismissal and live scroll-elevation telemetry (`420m → 1,280m`). |

## 3. Quality & Verification Gates

- **Subpath Server Audit (`/verdant/`)**: Zero `404` responses across all scripts, fonts, and images.
- **Console Audit**: Zero runtime errors across desktop (`1440×900`) and mobile (`390×844`) viewports.
