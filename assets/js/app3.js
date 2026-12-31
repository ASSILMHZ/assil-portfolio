
/* ============================================================================
   PORTFOLIO ASSIL MEHAZZEM — ÉDITION 2026–2027
   js/app.js — Orchestration générale (Accueil / Portail · Livre numérique ·
               Raccourcis clavier · Lightbox · Téléchargement PDF)
   ============================================================================ */

(function () {
  "use strict";

  const layers = {
    studio: document.getElementById("studio-layer"),
    computer: document.getElementById("computer-layer"),
    book: document.getElementById("book-layer")
  };

  let activeLayer = "studio";
  let book = null;
  let studio = null;

  const PROJECT_PAGE_MAP = {
    perfume: 6,
    nur: 9,
    can: 13,
    pause: 16,
    "urban-loop": 20,
    "urban_loop": 20,
    library: 25,
    tiny: 29,
    balneaire: 32,
    polyclinic: 35,
    market: 38,
    house: 41
  };

  function setLayer(name) {
    if (arguments[0] === "studio") window.__loadStudio?.();
    activeLayer = name;
    Object.entries(layers).forEach(([k, el]) => {
      el?.classList.toggle("is-active", k === name);
    });
    if (name !== "book") book?.toggleToc(false);
  }

  function returnToStudio() {
    setLayer("studio");
    studio?.flyTo?.("overview");
  }

  function openComputerGateway() {
    if (studio && activeLayer === "studio") {
      studio.flyTo("computer", () => setLayer("computer"));
    } else {
      setLayer("computer");
    }
  }

  function openProject(projId) {
    const page = PROJECT_PAGE_MAP[projId] || 1;
    setLayer("book");
    book.goToPageNumber(page);
  }

  function canUseWebGL() {
    try {
      const c = document.createElement("canvas");
      return Boolean(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
    } catch (_) {
      return false;
    }
  }

  function updateClock() {
    const el = document.getElementById("os-clock");
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  }

  function setLoader(pct, msg) {
    const bar = document.getElementById("loader-bar");
    const status = document.getElementById("loader-status");
    if (bar) bar.style.width = `${pct}%`;
    if (status) status.textContent = msg;
  }

  function boot() {
    setLoader(35, "Chargement du corpus éditorial…");
    const pages = buildPages();

    setLoader(70, "Assemblage des 46 pages (23 doubles pages A3)…");
    book = new window.PortfolioNav.EditorialBook(pages, SECTIONS, {
      onBackToHome: () => setLayer("computer")
    });

    updateClock();
    setInterval(updateClock, 30000);

    // Actions du portail d'accueil & du bureau 3D
    document.getElementById("os-return-studio-btn")?.addEventListener("click", returnToStudio);
    document.getElementById("book-studio-btn")?.addEventListener("click", returnToStudio);
    document.getElementById("studio-open-portfolio-btn")?.addEventListener("click", openComputerGateway);
    document.getElementById("studio-fullscreen-btn")?.addEventListener("click", window.PortfolioNav.toggleFullscreen);
    document.getElementById("studio-mood-btn")?.addEventListener("click", () => studio?.toggleLightingMood?.());
    document.getElementById("fallback-open-book")?.addEventListener("click", () => { setLayer("book"); book.goToPageNumber(1); });

    document.querySelectorAll("[data-camera]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-camera]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const preset = btn.dataset.camera;
        if (preset === "computer") openComputerGateway();
        else studio?.flyTo?.(preset);
      });
    });

    document.getElementById("os-open-book-btn")?.addEventListener("click", () => {
      setLayer("book");
      book.goToPageNumber(1);
    });

    document.getElementById("os-book-card")?.addEventListener("click", () => {
      setLayer("book");
      book.goToPageNumber(1);
    });

    document.querySelectorAll("[data-open-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLayer("book");
        book.goToPageNumber(Number(btn.dataset.openPage));
      });
    });

    // Fermeture lightbox
    document.getElementById("lightbox-close")?.addEventListener("click", window.PortfolioNav.closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") window.PortfolioNav.closeLightbox();
    });

    // Raccourcis clavier
    window.addEventListener("keydown", (e) => {
      if (window.PortfolioNav.isLightboxOpen()) {
        if (e.key === "Escape") window.PortfolioNav.closeLightbox();
        return;
      }

      if (activeLayer === "book") {
        if (e.key === "ArrowRight" || e.key === "PageDown") {
          e.preventDefault();
          book.next();
        } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
          e.preventDefault();
          book.prev();
        } else if (e.key.toLowerCase() === "t") {
          book.toggleToc();
        } else if (e.key.toLowerCase() === "f") {
          window.PortfolioNav.toggleFullscreen();
        } else if (e.key === "Escape") {
          const drawer = document.getElementById("toc-drawer");
          if (drawer?.classList.contains("is-open")) book.toggleToc(false);
          else setLayer("computer");
        }
      } else if (activeLayer === "computer") {
        if (e.key === "Enter") {
          setLayer("book");
          book.goToPageNumber(1);
        } else if (e.key === "Escape") {
          returnToStudio();
        }
      } else if (activeLayer === "studio") {
        if (e.key.toLowerCase() === "r") studio?.flyTo?.("overview");
        if (e.key.toLowerCase() === "l") studio?.toggleLightingMood?.();
      }
    });

    // Paramètre URL optionnel ?view=book&page=1 ou ?view=home
    const params = new URLSearchParams(window.location.search);
    const view = params.get("view");
    if (view === "book") {
      setLayer("book");
      book.goToPageNumber(Number(params.get("page") || 1));
    } else if (view === "home") {
      setLayer("computer");
    } else if (window.innerWidth < 700 || !canUseWebGL()) {
      setLayer("computer");
    } else {
      setLayer("studio");
    }

    // Initialisation asynchrone du Bureau 3D (ES module Three.js local)
    const wide = window.matchMedia("(min-width: 700px)");
    let requested = false;
    const loadStudio = (force) => {
      if (requested || (force !== true && !wide.matches) || !canUseWebGL()) return;
      requested = true;
      wide.removeEventListener("change", loadStudio);
      new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "assets/js/studio.bundle.js";
        s.onload = () => resolve(window.ArchitecturalStudio);
        s.onerror = () => reject(new Error("Fichier assets/js/studio.bundle.js introuvable : décompressez tout le dossier du site."));
        document.head.appendChild(s);
      }).then((ArchitecturalStudio) => {
        const wrap = document.getElementById("studio-canvas-wrap");
        studio = new ArchitecturalStudio(wrap, {
          onOpenComputer: openComputerGateway,
          onOpenProject: openProject,
          onMoodChange: (isDusk) => {
            const moodBtn = document.getElementById("studio-mood-btn");
            if (moodBtn) moodBtn.textContent = isDusk ? "Lumière Jour" : "Ambiance Soir";
            window.PortfolioNav.showToast(isDusk ? "Ambiance soirée" : "Lumière du jour");
          }
        });
      }).catch((err) => {
        console.error("Bureau 3D non chargé :", err);
        const msg = document.querySelector("#studio-fallback p:not(.eyebrow)");
        if (msg) msg.textContent = "Le bureau 3D n'a pas pu démarrer (" + err.message + "). Le portfolio complet reste accessible ci-dessous.";
        if (activeLayer === "studio") {
          document.getElementById("studio-fallback")?.classList.add("is-visible");
        }
      });
    };
    wide.addEventListener("change", loadStudio);
    loadStudio();
    window.__loadStudio = () => loadStudio(true);
    if (activeLayer === "studio") loadStudio(true);

    setLoader(100, "Publication prête");
    setTimeout(() => {
      document.getElementById("loader")?.classList.add("is-hidden");
    }, 80);
  }

  window.addEventListener("DOMContentLoaded", boot);
})();


  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('a[href="Portfolio_Assil_Mehazzem.pdf"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (window.location.protocol === "file:") {
          e.preventDefault();
          if (window.PortfolioNav && window.PortfolioNav.showToast) {
            window.PortfolioNav.showToast("Export PDF A3 paysage — sélectionnez Enregistrer au format PDF");
          }
          setTimeout(function () { window.print(); }, 250);
        }
      });
    });
  });

