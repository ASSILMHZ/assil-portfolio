
/* ============================================================================
   PORTFOLIO ASSIL MEHAZZEM — ÉDITION 2026–2027
   js/navigation.js — Moteur du livre numérique (double page / simple page),
                      sommaire interactif, lightbox photo/vidéo, son, tactile
                      & rendu d'impression exact A3 paysage (2 × A4 portrait)
   ============================================================================ */

(function () {
  "use strict";

  let audioCtx = null;
  let soundEnabled = true;

  function playPageTurnSound() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const duration = 0.14;
      const bufSize = Math.floor(audioCtx.sampleRate * duration);
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.sin((i / bufSize) * Math.PI) * 0.2;
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1450, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(640, audioCtx.currentTime + duration);
      filter.Q.value = 1.4;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.14, audioCtx.currentTime + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start();
    } catch (_) {
      // Audio facultatif
    }
  }

  let toastTimer = null;
  function showToast(msg, ms = 2200) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), ms);
  }

  function openLightboxImage(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const vid = document.getElementById("lightbox-video");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !img) return;
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.style.display = "none";
    }
    img.style.display = "block";
    img.src = src;
    img.alt = caption || "Visuel agrandi";
    if (cap) cap.textContent = caption || "";
    lb.classList.add("is-open");
  }

  function openLightboxVideo(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const vid = document.getElementById("lightbox-video");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !vid) return;
    if (img) img.style.display = "none";
    vid.style.display = "block";
    vid.poster = src.replace("videos/", "img/").replace(".mp4", ".jpg");
    vid.preload = "none";
    vid.playsInline = true;
    vid.src = window.matchMedia("(pointer: coarse)").matches ? src.replace("videos/", "videos/m/") : src;
    vid.play().catch(() => {});
    if (cap) cap.textContent = caption || "";
    lb.classList.add("is-open");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    const vid = document.getElementById("lightbox-video");
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
    }
    if (lb) lb.classList.remove("is-open");
  }

  function isLightboxOpen() {
    const lb = document.getElementById("lightbox");
    return lb ? lb.classList.contains("is-open") : false;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  class EditorialBook {
    constructor(pages, sections, opts = {}) {
      this.pages = pages;
      this.sections = sections;
      this.onBackToHome = opts.onBackToHome || (() => {});

      this.shell = document.getElementById("book-shell");
      this.leftSlot = document.getElementById("book-page-left");
      this.rightSlot = document.getElementById("book-page-right");
      this.prevBtn = document.getElementById("book-prev-btn");
      this.nextBtn = document.getElementById("book-next-btn");
      this.indicator = document.getElementById("book-indicator");
      this.bottomInfo = document.getElementById("book-bottom-info");
      this.progress = document.getElementById("book-progress");
      this.progressFill = document.getElementById("book-progress-fill");
      this.tocDrawer = document.getElementById("toc-drawer");
      this.tocBody = document.getElementById("toc-drawer-body");
      this.viewBtn = document.getElementById("book-viewmode-btn");
      this.soundBtn = document.getElementById("book-sound-btn");

      this.currentIndex = 0; // 0-based index
      this.singleMode = window.innerWidth <= 900;

      this.buildTocDrawer();
      const nativePrint = window.print.bind(window);
      window.addEventListener("beforeprint", () => {
        const root = document.getElementById("print-spreads-root");
        if (root && !root.childElementCount) this.buildPrintSpreads();
        root?.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
      });
      window.print = async () => {
        window.dispatchEvent(new Event("beforeprint"));
        await Promise.all([...document.querySelectorAll("#print-spreads-root img")].map((i) => i.decode().catch(() => {})));
        nativePrint();
      };
      // Suit la largeur de l'écran (rotation, redimensionnement)
      window.matchMedia("(max-width: 900px)").addEventListener("change", (e) => {
        this.singleMode = e.matches;
        if (!e.matches) this.currentIndex -= this.currentIndex % 2;
        this.updateViewModeUI();
        this.render();
      });
      this.bindEvents();
      this.updateViewModeUI();
      this.render();
    }

    buildTocDrawer() {
      if (!this.tocBody) return;
      this.tocBody.innerHTML = this.sections.map((sec) => `
        <div class="drw-sec">${sec.label}</div>
        ${sec.items.map((it) => `
          <button type="button" class="drw-item" data-goto-page="${it.page}">
            <span>${it.code}</span>
            <span>${it.title}</span>
            <span>${String(it.page).padStart(2, "0")}</span>
          </button>
        `).join("")}
      `).join("");

      this.tocBody.querySelectorAll("[data-goto-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.goToPageNumber(Number(btn.dataset.gotoPage));
          this.toggleToc(false);
        });
      });
    }

    /**
     * Génère exactement 23 feuilles A3 paysage (420 × 297 mm) pour l'impression PDF :
     * chaque feuille contient 2 pages A4 portrait côte à côte (page gauche + page droite).
     */
    buildPrintSpreads() {
      const root = document.getElementById("print-spreads-root");
      if (!root) return;
      let html = "";
      for (let i = 0; i < this.pages.length; i += 2) {
        const left = this.pages[i] ? this.pages[i].html : "";
        const right = this.pages[i + 1] ? this.pages[i + 1].html : `<article class="ed-page"></article>`;
        html += `<div class="spread-sheet">${left}${right}</div>`;
      }
      root.innerHTML = html;
    }

    goToPageNumber(pageNum) {
      const idx = Math.max(0, Math.min(this.pages.length - 1, pageNum - 1));
      if (!this.singleMode && idx % 2 === 1) {
        this.currentIndex = Math.max(0, idx - 1);
      } else {
        this.currentIndex = idx;
      }
      this.animateAndRender();
    }

    next() {
      const step = this.singleMode ? 1 : 2;
      if (this.currentIndex + step >= this.pages.length) return;
      this.currentIndex += step;
      this.animateAndRender();
    }

    prev() {
      const step = this.singleMode ? 1 : 2;
      if (this.currentIndex - step < 0) {
        this.currentIndex = 0;
      } else {
        this.currentIndex -= step;
      }
      this.animateAndRender();
    }

    animateAndRender() {
      playPageTurnSound();
      if (this.shell) {
        this.shell.classList.remove("is-turning");
        void this.shell.offsetWidth;
        this.shell.classList.add("is-turning");
      }
      this.render();
    }

    bindPageInteractions(container) {
      if (!container) return;
      container.querySelectorAll("[data-zoom-src]").forEach((el) => {
        el.addEventListener("click", () => {
          openLightboxImage(el.dataset.zoomSrc, el.dataset.zoomCap);
        });
      });
      container.querySelectorAll("[data-video-src]").forEach((el) => {
        el.addEventListener("click", () => {
          openLightboxVideo(el.dataset.videoSrc, el.dataset.videoCap);
        });
      });
      container.querySelectorAll("[data-goto-page]").forEach((el) => {
        el.addEventListener("click", () => {
          this.goToPageNumber(Number(el.dataset.gotoPage));
        });
      });
    }

    render() {
      const leftPage = this.pages[this.currentIndex];
      const rightPage = this.pages[this.currentIndex + 1];

      if (this.leftSlot) {
        this.leftSlot.innerHTML = window.mobileImg(leftPage ? leftPage.html : "");
        this.bindPageInteractions(this.leftSlot);
      }
      if (!this.singleMode && this.rightSlot) {
        this.rightSlot.innerHTML = window.mobileImg(rightPage ? rightPage.html : "");
        this.bindPageInteractions(this.rightSlot);
      }

      const total = this.pages.length;
      const startN = this.currentIndex + 1;
      const endN = this.singleMode ? startN : Math.min(total, startN + 1);

      if (this.indicator) {
        this.indicator.textContent = this.singleMode
          ? `${String(startN).padStart(2, "0")} / ${total}`
          : `${String(startN).padStart(2, "0")}–${String(endN).padStart(2, "0")} / ${total}`;
      }

      if (this.bottomInfo && leftPage) {
        this.bottomInfo.textContent = this.singleMode || !rightPage
          ? leftPage.label
          : `${leftPage.label}  ·  ${rightPage.label}`;
      }

      if (this.progressFill) {
        const pct = (endN / total) * 100;
        this.progressFill.style.width = `${pct}%`;
      }

      if (this.prevBtn) this.prevBtn.disabled = this.currentIndex <= 0;
      if (this.nextBtn) this.nextBtn.disabled = endN >= total;
    }

    toggleViewMode() {
      this.singleMode = !this.singleMode;
      if (!this.singleMode && this.currentIndex % 2 === 1) {
        this.currentIndex = Math.max(0, this.currentIndex - 1);
      }
      this.updateViewModeUI();
      this.render();
      showToast(this.singleMode ? "Mode page simple" : "Mode double page A3");
    }

    updateViewModeUI() {
      this.shell?.classList.toggle("is-single", this.singleMode);
      if (this.viewBtn) {
        this.viewBtn.textContent = this.singleMode ? "Double Page" : "Page Simple";
      }
    }

    toggleToc(force) {
      if (!this.tocDrawer) return;
      const next = typeof force === "boolean" ? force : !this.tocDrawer.classList.contains("is-open");
      this.tocDrawer.classList.toggle("is-open", next);
    }

    bindEvents() {
      this.prevBtn?.addEventListener("click", () => this.prev());
      this.nextBtn?.addEventListener("click", () => this.next());
      this.viewBtn?.addEventListener("click", () => this.toggleViewMode());

      document.getElementById("book-toc-btn")?.addEventListener("click", () => this.toggleToc());
      document.getElementById("toc-drawer-close")?.addEventListener("click", () => this.toggleToc(false));
      document.getElementById("book-home-btn")?.addEventListener("click", () => this.onBackToHome());
      document.getElementById("book-fullscreen-btn")?.addEventListener("click", toggleFullscreen);

      this.soundBtn?.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        this.soundBtn.textContent = soundEnabled ? "Son Activé" : "Muet";
        this.soundBtn.classList.toggle("is-active", soundEnabled);
        showToast(soundEnabled ? "Son de feuilletage activé" : "Son coupé");
      });

      this.progress?.addEventListener("click", (e) => {
        const rect = this.progress.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const targetPage = Math.max(1, Math.min(this.pages.length, Math.ceil(ratio * this.pages.length)));
        this.goToPageNumber(targetPage);
      });

      // Swipe tactile
      if (this.shell) {
        let sx = 0, sy = 0;
        this.shell.addEventListener("touchstart", (e) => {
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        }, { passive: true });
        this.shell.addEventListener("touchend", (e) => {
          const dx = e.changedTouches[0].clientX - sx;
          const dy = e.changedTouches[0].clientY - sy;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0) this.next();
            else this.prev();
          }
        }, { passive: true });
      }
    }
  }

  window.PortfolioNav = {
    EditorialBook,
    openLightboxImage,
    openLightboxVideo,
    closeLightbox,
    isLightboxOpen,
    toggleFullscreen,
    showToast
  };
})();

