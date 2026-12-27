(() => {
  const init = () => {
    if (document.getElementById("verdant-hud")) return;
    document.body.dataset.verdantMood = "noon";

    // 1. Scroll progress bar
    const progress = document.createElement("div");
    progress.id = "verdant-progress";
    document.body.appendChild(progress);

    // 2. Bioluminescent floating spore/firefly canvas
    const sporeCanvas = document.createElement("canvas");
    sporeCanvas.id = "verdant-spores";
    document.body.appendChild(sporeCanvas);
    const ctx = sporeCanvas.getContext("2d");
    let w = (sporeCanvas.width = window.innerWidth);
    let h = (sporeCanvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = sporeCanvas.width = window.innerWidth;
      h = sporeCanvas.height = window.innerHeight;
    });

    const spores = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.1 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
    }));

    const renderSpores = (t) => {
      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        const mood = document.body.dataset.verdantMood;
        const color =
          mood === "dawn"
            ? "251, 191, 36"
            : mood === "dusk"
              ? "163, 230, 53"
              : "187, 247, 208";
        for (const s of spores) {
          s.x += s.vx + Math.sin(t * 0.0008 + s.phase) * 0.18;
          s.y += s.vy;
          if (s.y < -12) {
            s.y = h + 12;
            s.x = Math.random() * w;
          }
          if (s.x < -12) s.x = w + 12;
          if (s.x > w + 12) s.x = -12;
          const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.002 + s.phase));
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.shadowColor = `rgba(${color}, 0.8)`;
          ctx.shadowBlur = mood === "dusk" ? 12 : 6;
          ctx.fill();
        }
      }
      requestAnimationFrame(renderSpores);
    };
    requestAnimationFrame(renderSpores);

    // 3. Glassmorphic Field-Studies HUD
    const hud = document.createElement("aside");
    hud.id = "verdant-hud";
    hud.setAttribute("aria-label", "VERDANT Atmosphere & Field Studies Controls");
    hud.innerHTML = `
      <div class="v-telemetry">
        <span class="v-dot"></span>
        <span id="v-elev">420m</span>
        <span>·</span>
        <span id="v-pct">0%</span>
      </div>
      <div class="v-sep"></div>
      <div class="v-group" role="group" aria-label="Atmosphere lighting">
        <button type="button" data-mood="noon" class="is-active">Emerald</button>
        <button type="button" data-mood="dawn">Dawn</button>
        <button type="button" data-mood="dusk">Biolume</button>
      </div>
      <div class="v-sep"></div>
      <button type="button" id="v-audio-btn">Sound Off</button>
      <button type="button" class="v-notes-btn" id="v-notes-btn">Field Notes</button>
    `;
    document.body.appendChild(hud);

    // Mood switcher
    hud.querySelectorAll("button[data-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mood = btn.getAttribute("data-mood");
        document.body.dataset.verdantMood = mood;
        hud
          .querySelectorAll("button[data-mood]")
          .forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    // Procedural Web Audio forest wind + pentatonic chimes
    let audioCtx = null;
    let masterGain = null;
    let chimeTimer = null;
    let soundOn = false;
    const audioBtn = document.getElementById("v-audio-btn");

    const toggleAudio = () => {
      if (!soundOn) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.08;
        masterGain.connect(audioCtx.destination);

        // Soft filtered pink-ish forest breeze
        const bufSize = audioCtx.sampleRate * 2;
        const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
        const out = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.95 * b2 + white * 0.048;
          out[i] = (b0 + b1 + b2) * 0.25;
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buf;
        noise.loop = true;
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 480;
        noise.connect(filter);
        filter.connect(masterGain);
        noise.start();

        // Gentle pentatonic botanical chimes
        const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
        const playChime = () => {
          if (!audioCtx || !soundOn) return;
          const osc = audioCtx.createOscillator();
          const env = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
          const now = audioCtx.currentTime;
          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.14, now + 0.18);
          env.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
          osc.connect(env);
          env.connect(masterGain);
          osc.start(now);
          osc.stop(now + 2.7);
        };
        playChime();
        chimeTimer = setInterval(playChime, 3400);
        soundOn = true;
        audioBtn.textContent = "Sound On";
        audioBtn.classList.add("is-active");
      } else {
        soundOn = false;
        if (chimeTimer) clearInterval(chimeTimer);
        if (audioCtx) {
          audioCtx.close().catch(() => {});
          audioCtx = null;
        }
        audioBtn.textContent = "Sound Off";
        audioBtn.classList.remove("is-active");
      }
    };
    audioBtn.addEventListener("click", toggleAudio);

    // 4. Field Studies Specimen Modal
    const modal = document.createElement("div");
    modal.id = "verdant-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="v-dialog">
        <div class="v-header">
          <div>
            <div class="v-eyebrow">VERDANT // BOTANICAL FIELD ARCHIVE</div>
            <h3>Canopy Field Studies &amp; Specimens</h3>
          </div>
          <button type="button" class="v-close" aria-label="Close field notes">×</button>
        </div>
        <div class="v-grid">
          <div class="v-card">
            <div class="v-card-id">SPECIMEN 01 · BRYOPHYTA</div>
            <div class="v-card-title">High-Altitude Cushion Moss</div>
            <p class="v-card-desc">Collected along damp basalt ledges at 680m. Dense micro-filaments retain 14× their dry mass in morning mist.</p>
            <div class="v-meta"><span class="v-tag">680m Elev</span><span class="v-tag">91% RH</span><span class="v-tag">Acoustic Dampening</span></div>
          </div>
          <div class="v-card">
            <div class="v-card-id">SPECIMEN 02 · PTERIDOPHYTA</div>
            <div class="v-card-title">Cloud-Forest Canopy Fern</div>
            <p class="v-card-desc">Spiral fiddlehead geometry modeled with procedural phyllotaxis and wind-reactive vertex displacement.</p>
            <div class="v-meta"><span class="v-tag">840m Elev</span><span class="v-tag">60 FPS WebGL</span><span class="v-tag">Wind Sway</span></div>
          </div>
          <div class="v-card">
            <div class="v-card-id">SPECIMEN 03 · LICHENES</div>
            <div class="v-card-title">Luminous Cedar Bark Lichen</div>
            <p class="v-card-desc">Symbiotic crustose colonies glowing under low-angle twilight rays in Biolume Dusk atmosphere mode.</p>
            <div class="v-meta"><span class="v-tag">1,020m Elev</span><span class="v-tag">Biolume Dusk</span><span class="v-tag">Bio-Indicator</span></div>
          </div>
          <div class="v-card">
            <div class="v-card-id">SPECIMEN 04 · PETROLOGY</div>
            <div class="v-card-title">Rain-Washed Basalt Core</div>
            <p class="v-card-desc">Porous volcanic stone channeling rainwater runoff across moss terraces into the lower mist basin.</p>
            <div class="v-meta"><span class="v-tag">1,240m Elev</span><span class="v-tag">PBR Roughness</span><span class="v-tag">After the Rain</span></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const openModal = () => modal.classList.add("is-open");
    const closeModal = () => modal.classList.remove("is-open");
    document.getElementById("v-notes-btn").addEventListener("click", openModal);
    modal.querySelector(".v-close").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // 5. Scroll telemetry update
    const elevEl = document.getElementById("v-elev");
    const pctEl = document.getElementById("v-pct");
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      progress.style.width = `${(ratio * 100).toFixed(1)}%`;
      pctEl.textContent = `${Math.round(ratio * 100)}%`;
      elevEl.textContent = `${Math.round(420 + ratio * 860)}m`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
