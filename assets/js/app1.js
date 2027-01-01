window.mobileImg = (html) => window.matchMedia("(pointer: coarse)").matches
  ? String(html).replace(/(?<!data-zoom-)src="assets\/img\/([0-9a-f]{10})\.jpg"/g, 'src="assets/img/m/$1.webp"')
  : html;
document.addEventListener("visibilitychange", () => { if (document.hidden) document.querySelectorAll("video").forEach((v) => v.pause()); });

/* ============================================================================
   PORTFOLIO ASSIL MEHAZZEM — ÉDITION 2026–2027
   js/projects.js — Données vérifiées & composition des 46 pages éditoriales
   (23 doubles pages A3 paysage = 46 pages A4 portrait)
   ============================================================================ */

const PROFILE = {
  fullName: "Assil Mehazzem",
  nameUpper: "ASSIL MEHAZZEM",
  monogram: "AM",
  title: "Architecture & Design",
  subtitle: "Architecture · Object Design · Product Design",
  edition: "Édition 2026–2027",
  role: "Étudiant en Master 2 Architecture",
  university: "Université Constantine 3 Salah Boubnider",
  city: "Constantine & Mila, Algérie",
  address: "23 Sennaoua inf., Mila, Algérie",
  phone: "+213 0674 15 23 42",
  email: "assilmehazzem@gmail.com",
  linkedin: "linkedin.com/in/assil-mehazzem-927747267",
  behance: "behance.net/assilmehazzem",
  instagram: "@assil.arch",
  pdfFile: "Portfolio_Assil_Mehazzem.pdf",
  portrait: "assets/img/126b56ee7a.jpg",
  education: [
    {
      period: "2025 — Présent",
      degree: "Master en Architecture (M2)",
      school: "Université Constantine 3 Salah Boubnider"
    },
    {
      period: "2022 — 2025",
      degree: "Licence en Architecture",
      school: "Université Constantine 3 Salah Boubnider"
    },
    {
      period: "2022",
      degree: "Baccalauréat — Sciences de la Nature et de la Vie",
      school: "Lycée Maghlaoua Ramadan, Mila"
    }
  ],
  experience: [
    {
      period: "Été 2025",
      role: "Stagiaire Architecte — ZIANI DESIGN",
      detail: "Suivi de projet et de chantier pour des mesures de réhabilitation d'urgence dans la vieille ville de Mila : relevés sur site, observation du bâti traditionnel et coordination."
    },
    {
      period: "2015 — 2021",
      role: "Membre — Scouts Musulmans Algériens",
      detail: "Esprit d'équipe, encadrement collectif et organisation d'activités communautaires."
    },
    {
      period: "Été 2022",
      role: "Employé de commerce",
      detail: "Relation client, rigueur opérationnelle et gestion quotidienne."
    }
  ],
  skillGroups: [
    { label: "Conception & Espace", items: ["Conception architecturale", "Design spatial", "Urbanisme & aménagement", "Product Design"] },
    { label: "Représentation & BIM", items: ["BIM", "Dessin technique", "Modélisation 3D", "Visualisation architecturale"] },
    { label: "Édition & Numérique", items: ["Graphisme éditorial", "Packaging", "Outils numériques & IA"] }
  ],
  software: ["ARCHICAD", "REVIT", "AUTOCAD", "SKETCHUP", "BLENDER", "V-RAY", "D5 RENDER", "QGIS", "CANVA", "MS OFFICE"],
  languages: [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "B2" },
    { name: "Anglais", level: "B1" }
  ]
};

const SECTIONS = [
  {
    id: "intro",
    label: "SECTION 01 — INTRODUCTION",
    items: [
      { code: "00", title: "Page de titre & Édition", sub: "Monographie 2026–2027", page: 2 },
      { code: "00", title: "Manifeste & Démarche", sub: "Philosophie de conception", page: 3 },
      { code: "00", title: "Sommaire", sub: "Index général des projets", page: 4 }
    ]
  },
  {
    id: "design",
    label: "SECTION 02 — OBJECT & PRODUCT DESIGN",
    items: [
      { code: "01", title: "LE HOMME", sub: "Flacon de parfum · Product Design", page: 6 },
      { code: "02", title: "NŪR — SINIYA", sub: "Lustre · Patrimoine du cuivre constantinois", page: 9 },
      { code: "03", title: "CAN", sub: "Canette & direction visuelle · Packaging", page: 13 },
      { code: "04", title: "PAUSE", sub: "Micro espace culturel · Design spatial", page: 16 },
      { code: "05", title: "URBAN LOOP", sub: "Mobilier urbain écologique & modulaire", page: 20 }
    ]
  },
  {
    id: "architecture",
    label: "SECTION 03 — ARCHITECTURE",
    items: [
      { code: "06", title: "Bibliothèque Universitaire", sub: "4e année · Master 1 S1", page: 25 },
      { code: "07", title: "Tiny House", sub: "Habitat compact · Djebel El Ouahch", page: 29 },
      { code: "08", title: "Complexe Balnéaire", sub: "Tourisme côtier · Zet Alouana, Jijel", page: 32 },
      { code: "09", title: "Polyclinique", sub: "Équipement de santé · 3e année S1", page: 35 },
      { code: "10", title: "Marché Municipal", sub: "Équipement commercial · Tizi Ouzou", page: 38 },
      { code: "11", title: "Maison Familiale", sub: "Habitat individuel · 2e année S1", page: 41 }
    ]
  },
  {
    id: "profile",
    label: "SECTION 04 — PROFIL & CONTACT",
    items: [
      { code: "CV", title: "Profil professionnel", sub: "Parcours, expériences & compétences", page: 44 },
      { code: "CT", title: "Contact & Colophon", sub: "Coordonnées vérifiées", page: 45 }
    ]
  }
];

/* --------------------------------------------------------------------------
   Helpers de mise en page éditoriale
   -------------------------------------------------------------------------- */
const TOTAL_PAGES = 46;
const pad = (n) => String(n).padStart(2, "0");

function fig(src, cap = "", opts = {}) {
  const cls = [
    "fig-frame",
    opts.contain ? "fig-frame--contain" : "",
    opts.white ? "fig-frame--white" : ""
  ].filter(Boolean).join(" ");
  const safeCap = cap.replace(/"/g, "&quot;");
  const imgStyle = opts.pos ? ` style="object-position:${opts.pos};"` : "";
  const flexStyle = opts.flex ? ` style="flex:${opts.flex};"` : "";
  return `
    <figure class="fig"${flexStyle}>
      <div class="${cls}" data-zoom-src="${src}" data-zoom-cap="${safeCap}">
        <img src="${src}" alt="${safeCap || "Visuel"}" loading="lazy" decoding="async"${imgStyle} />
      </div>
      ${cap ? `<figcaption class="fig-cap">${cap}</figcaption>` : ""}
    </figure>
  `;
}

function page(num, section, label, bodyHtml, theme = "ivory") {
  const themeCls =
    theme === "dark" ? "ed-page--dark" :
    theme === "paper" ? "ed-page--paper" :
    theme === "stone" ? "ed-page--stone" :
    theme === "studio-blue" ? "ed-page--studio-blue" :
    theme === "studio-dark" ? "ed-page--studio-dark" : "";
  return {
    num,
    section,
    label,
    html: `
      <article class="ed-page ${themeCls}" data-page="${num}">
        <header class="pg-head">
          <span>${section}</span>
          <span>Assil Mehazzem · 2026–2027</span>
        </header>
        <div class="pg-body">${bodyHtml}</div>
        <footer class="pg-foot">
          <span>${label}</span>
          <span class="pg-num">${pad(num)} / ${TOTAL_PAGES}</span>
        </footer>
      </article>
    `
  };
}

function divider(num, roman, label, title, sub, items) {
  const rows = items.map((it) => `
    <div class="divider-item">
      <span class="di-n">${it.n}</span>
      <span class="di-t">${it.t}</span>
      <span class="di-p">p. ${pad(it.p)}</span>
    </div>
  `).join("");
  return {
    num,
    section: label,
    label: title.replace(/<br\s*\/?>/gi, " "),
    html: `
      <article class="ed-page ed-page--dark" data-page="${num}">
        <header class="pg-head">
          <span>${label}</span>
          <span>Assil Mehazzem · 2026–2027</span>
        </header>
        <div class="pg-body" style="justify-content:space-between;">
          <div>
            <p class="divider-num">${roman}</p>
            <p class="eyebrow" style="margin-top:2cqh;">${label}</p>
            <h1 class="divider-title">${title}</h1>
            <p class="ed-copy" style="margin-top:2cqh;max-width:78%;">${sub}</p>
          </div>
          <div class="divider-index">${rows}</div>
        </div>
        <footer class="pg-foot">
          <span>Ouverture de section</span>
          <span class="pg-num">${pad(num)} / ${TOTAL_PAGES}</span>
        </footer>
      </article>
    `
  };
}

/* --------------------------------------------------------------------------
   GÉNÉRATION DES 46 PAGES
   -------------------------------------------------------------------------- */
function buildPages() {
  const P = [];

  /* === 01 — COUVERTURE === */
  P.push({
    num: 1,
    section: "COUVERTURE",
    label: "Portfolio Assil Mehazzem",
    html: `
      <article class="ed-page ed-page--cover" data-page="1">
        <img class="cover-bg-img" decoding="async" src="assets/img/2fc433345a.jpg" alt="NŪR — Siniya" />
        <div class="cover-scrim"></div>
        <div class="cover-layer" style="display:flex;justify-content:space-between;align-items:center;">
          <span class="cover-monogram">AM</span>
          <span class="eyebrow" style="color:var(--ink-light-2);">Monographie · 2026–2027</span>
        </div>
        <div class="cover-layer" style="margin:auto 0;">
          <p class="eyebrow" style="margin-bottom:1.8cqh;">Publication d'architecture &amp; de design</p>
          <h1 class="cover-title">PORT<br/>FOLIO</h1>
          <p class="cover-author">Assil Mehazzem</p>
          <p class="cover-disc">Architecture &middot; Object Design &middot; Product Design</p>
        </div>
        <div class="cover-layer cover-foot">
          <span>Université Constantine 3<br/>Salah Boubnider</span>
          <span style="text-align:right;">Édition 2026–2027<br/>Constantine &amp; Mila, Algérie</span>
        </div>
      </article>
    `
  });

  /* === 02 — PAGE DE TITRE === */
  P.push(page(2, "SECTION 01 — INTRODUCTION", "Page de titre", `
    <div class="col grow" style="justify-content:space-between;padding:4cqh 0 2cqh;">
      <div>
        <p class="eyebrow">Édition 2026–2027</p>
        <h2 class="ed-title-xl" style="margin-top:2cqh;">Assil<br/>Mehazzem</h2>
        <p class="ed-sub" style="margin-top:2.4cqh;">Architecture &amp; Design &mdash; Master 2</p>
      </div>
      <div style="border-top:0.8px solid var(--rule-strong);padding-top:2.4cqh;max-width:78%;">
        <p class="ed-copy--lead">
          Une sélection de onze projets traversant les échelles : du flacon de parfum et du lustre en cuivre constantinois jusqu'aux équipements publics et habitats contemporains.
        </p>
      </div>
      <div class="meta-list">
        <div class="meta-item"><span class="meta-k">Institution</span><span class="meta-v">Université Constantine 3</span></div>
        <div class="meta-item"><span class="meta-k">Langue</span><span class="meta-v">Français — Édition complète</span></div>
        <div class="meta-item"><span class="meta-k">Corpus</span><span class="meta-v">5 Projets Design · 6 Projets Architecture</span></div>
        <div class="meta-item"><span class="meta-k">Format</span><span class="meta-v">Double page A3 paysage (2×A4)</span></div>
      </div>
    </div>
  `, "paper"));

  /* === 03 — MANIFESTE & DÉMARCHE === */
  P.push(page(3, "SECTION 01 — INTRODUCTION", "Démarche créative", `
    <div class="col grow" style="justify-content:space-between;">
      <div>
        <p class="eyebrow">Présentation &amp; Philosophie</p>
        <h2 class="ed-title-lg" style="margin-top:1.2cqh;">Entre matière,<br/>lumière et espace</h2>
      </div>
      <p class="ed-copy--lead" style="margin-top:0.8cqh;">
        Formé à l'Université Constantine 3 Salah Boubnider, je développe une pratique transversale qui associe rigueur constructive, sensibilité culturelle et maîtrise des outils de représentation numérique.
      </p>
      <p class="ed-copy">
        Chaque projet naît d'une observation attentive : celle d'un geste artisanal, d'un site côtier, d'une pente forestière ou d'un usage quotidien. Qu'il s'agisse d'un objet tenu en main ou d'une bibliothèque universitaire, la même exigence guide le dessin — justesse des proportions, lisibilité des parcours, dialogue entre ombre et lumière.
      </p>
      <div class="col" style="gap:1.5cqh;margin-top:0.6cqh;">
        <div class="pillar">
          <span class="pillar-num">01 — HONNÊTETÉ MATÉRIELLE</span>
          <h3 class="pillar-title">Laisser la matière s'exprimer</h3>
          <p class="ed-copy ed-copy--sm">Cuivre brossé, bois lamellé, pierre calcaire, béton brut et verre teinté : chaque matériau affirme son poids, sa texture et son acoustique sans artifice.</p>
        </div>
        <div class="pillar">
          <span class="pillar-num">02 — MÉMOIRE RÉINTERPRÉTÉE</span>
          <h3 class="pillar-title">Traduction contemporaine du patrimoine</h3>
          <p class="ed-copy ed-copy--sm">De la Siniya constantinoise aux filtres géométriques inspirés du moucharabieh, les références locales sont abstraites pour devenir des formes actuelles et sobres.</p>
        </div>
        <div class="pillar">
          <span class="pillar-num">03 — CONTINUITÉ D'ÉCHELLE</span>
          <h3 class="pillar-title">Du détail d'objet au territoire</h3>
          <p class="ed-copy ed-copy--sm">Concevoir un packaging, un pavillon de 15 m² ou un équipement public avec la même clarté fonctionnelle et la même attention aux ambiances.</p>
        </div>
      </div>
    </div>
  `, "ivory"));

  /* === 04 — SOMMAIRE INTERACTIF === */
  const tocHtml = SECTIONS.map((sec) => `
    <div class="toc-section-hdr">${sec.label}</div>
    ${sec.items.map((it) => `
      <button type="button" class="toc-row" data-goto-page="${it.page}">
        <span class="toc-n">${it.code}</span>
        <span class="toc-t">${it.title} <em>${it.sub}</em></span>
        <span class="toc-p">${pad(it.page)}</span>
      </button>
    `).join("")}
  `).join("");
  P.push(page(4, "SECTION 01 — INTRODUCTION", "Sommaire", `
    <div class="col grow">
      <div style="margin-bottom:0.4cqh;">
        <p class="eyebrow">Table des matières</p>
        <h2 class="ed-title-lg" style="margin-top:0.8cqh;">Sommaire</h2>
      </div>
      <div class="toc-list">${tocHtml}</div>
    </div>
  `, "paper"));

  /* === 05 — OUVERTURE SECTION 02 : OBJECT & PRODUCT DESIGN === */
  P.push(divider(
    5, "02", "SECTION 02 — OBJECT & PRODUCT DESIGN",
    "Object &<br/>Product Design",
    "Cinq explorations autour de la forme, du packaging, du patrimoine artisanal et du mobilier urbain. Chaque projet conjugue recherche visuelle, modélisation 3D et intention d'usage.",
    [
      { n: "01", t: "LE HOMME — Flacon de parfum", p: 6 },
      { n: "02", t: "NŪR — SINIYA — Lustre contemporain", p: 9 },
      { n: "03", t: "CAN — Packaging & direction visuelle", p: 13 },
      { n: "04", t: "PAUSE — Micro espace culturel", p: 16 },
      { n: "05", t: "URBAN LOOP — Mobilier urbain écologique", p: 20 }
    ]
  ));

  /* === 06–08 — PROJET 01 : LE HOMME === */
  P.push(page(6, "01 · OBJECT & PRODUCT DESIGN", "LE HOMME — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div class="row" style="justify-content:space-between;align-items:flex-end;">
        <div>
          <p class="eyebrow">Projet 01 · Product Design</p>
          <h2 class="ed-title-lg" style="margin-top:0.6cqh;">LE HOMME</h2>
          <p class="ed-sub" style="margin-top:0.5cqh;">MHZ Parfum — Flacon de parfum</p>
        </div>
        <button type="button" class="media-pill" data-video-src="assets/videos/parfum_turntable.mp4" data-video-cap="LE HOMME — Film publicitaire du flacon">&#9654; Vidéo 3D</button>
      </div>
      ${fig("assets/img/d9474ff409.jpg", "<strong>01.1</strong> Rendu studio principal — silhouette galbée, transparence du verre et équilibre du cabochon.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Catégorie</span><span class="meta-v">Packaging Luxe</span></div>
        <div class="meta-item"><span class="meta-k">Outil</span><span class="meta-v">Blender (Cycles)</span></div>
        <div class="meta-item"><span class="meta-k">Statut</span><span class="meta-v">Concept &amp; Rendus</span></div>
        <div class="meta-item"><span class="meta-k">Année</span><span class="meta-v">2026</span></div>
      </div>
    </div>
  `, "studio-dark"));

  P.push(page(7, "01 · OBJECT & PRODUCT DESIGN", "LE HOMME — Recherche formelle", `
    <div class="col grow" style="gap:1.6cqh;">
      <div class="grid-asym-l grow">
        ${fig("assets/img/ce0afa2c4f.jpg", "<strong>01.2</strong> Composition studio 16:9 — mise en scène botanique et identité visuelle MHZ Parfum.", { contain: true })}
        <div class="col" style="justify-content:space-between;">
          <div>
            <p class="eyebrow">Idée &amp; Inspiration</p>
            <h3 class="ed-title-md" style="margin-top:0.8cqh;">Architecture du flacon</h3>
            <p class="ed-copy ed-copy--sm" style="margin-top:1.1cqh;">
              Conçu comme un objet sculptural, <strong>LE HOMME</strong> joue sur la tension entre des épaules généreuses et une taille resserrée qui facilite naturellement la prise en main.
            </p>
            <p class="ed-copy ed-copy--sm" style="margin-top:0.9cqh;">
              La typographie épurée de l'étiquette noire s'inscrit verticalement au cœur du verre épais, tandis que la lumière rasante révèle la réfraction du liquide et les arêtes franches du cabochon métallique.
            </p>
          </div>
        </div>
      </div>
      <div class="grid-2" style="flex:0 0 36%;">
        ${fig("assets/img/c6f5aca847.jpg", "<strong>01.3</strong> Détail rapproché — verre, étiquette et gouttelettes.")}
        ${fig("assets/img/b0fc6791a3.jpg", "<strong>01.4</strong> Vue frontale — symétrie et équilibre des masses.")}
      </div>
    </div>
  `, "studio-dark"));

  P.push(page(8, "01 · OBJECT & PRODUCT DESIGN", "LE HOMME — Présentation finale", `
    <div class="col grow" style="gap:1.6cqh;">
      <div class="grid-asym-r" style="flex:1.15;">
        <div class="col" style="justify-content:center;">
          <p class="eyebrow">Direction visuelle</p>
          <h3 class="ed-title-md" style="margin-top:0.8cqh;">Lumière &amp; mise en scène</h3>
          <p class="ed-copy ed-copy--sm" style="margin-top:1cqh;">
            Le dispositif d'éclairage studio associe des réflecteurs latéraux étroits à un fond vert-noir profond, isolant la silhouette cristalline. Les éléments végétaux frais (romarin, agrume, lavande) ancrent la composition dans une identité olfactive sobre et contemporaine.
          </p>
        </div>
        ${fig("assets/img/f63e764812.jpg", "<strong>01.5</strong> Variation studio — réflexion de surface et proportion du col.")}
      </div>
      ${fig("assets/img/23fd31fb60.jpg", "<strong>01.6</strong> Séquence de caméras — angles de narration pour la présentation produit et vidéo 25 s.", { flex: "0.9" })}
      ${fig("assets/img/e2f03dc743.jpg", "<strong>01.7</strong> Dispositif d'éclairage — étude de contraste et de découpe du verre.", { flex: "0.75" })}
    </div>
  `, "studio-dark"));

  /* === 09–12 — PROJET 02 : NŪR — SINIYA === */
  P.push(page(9, "02 · OBJECT & PRODUCT DESIGN", "NŪR — SINIYA · Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 02 · Lighting Design · Patrimoine</p>
        <h2 class="ed-title-lg" style="margin-top:0.5cqh;">NŪR &mdash; SINIYA</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Lustre contemporain inspiré du cuivre constantinois</p>
      </div>
      ${fig("assets/img/2fc433345a.jpg", "<strong>02.1</strong> Vue trois-quarts — superposition de cylindres en cuivre brossé, ciselé, perforé et martelé.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Catégorie</span><span class="meta-v">Lighting Design</span></div>
        <div class="meta-item"><span class="meta-k">Référence</span><span class="meta-v">Siniya, Constantine</span></div>
        <div class="meta-item"><span class="meta-k">Matière</span><span class="meta-v">Cuivre brossé &amp; perforé</span></div>
        <div class="meta-item"><span class="meta-k">Année</span><span class="meta-v">2026</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(10, "02 · OBJECT & PRODUCT DESIGN", "NŪR — SINIYA · Héritage & Forme", `
    <div class="col grow" style="gap:1.5cqh;">
      <div class="row" style="gap:2.2cqw;flex:0.95;">
        ${fig("assets/img/2f8f8239c4.jpg", "<strong>02.2</strong> Croquis de référence — transposition du plateau traditionnel vers le volume suspendu.", { flex: "1.2", contain: true, white: true })}
        <div class="col" style="flex:1;justify-content:center;">
          <p class="eyebrow">Transformation culturelle</p>
          <h3 class="ed-title-sm" style="margin-top:0.7cqh;">De la Siniya au lustre</h3>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.8cqh;">
            <strong>NŪR — SINIYA</strong> réinterprète la géométrie circulaire et le savoir-faire du cuivre constantinois dans un langage résolument contemporain. Sans copier l'ornement historique, le projet décline quatre états de matière : anneau brossé, bandeau ciselé, tamis perforé et coupole martelée.
          </p>
        </div>
      </div>
      <div class="grid-2" style="flex:1;">
        ${fig("assets/img/94e600fbdb.jpg", "<strong>02.3</strong> Élévation frontale — équilibre des strates métalliques.", { contain: true, white: true })}
        ${fig("assets/img/0de09b848f.jpg", "<strong>02.4</strong> Élévation latérale — suspension et épaisseurs.", { contain: true, white: true })}
      </div>
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/680871121b.jpg", "<strong>02.5</strong> Vue de dessus — lecture radiale et symétrie.", { contain: true, white: true })}
        ${fig("assets/img/b10883e514.jpg", "<strong>02.6</strong> Axonométrie éclatée — logique d'assemblage.", { contain: true, white: true })}
      </div>
    </div>
  `, "paper"));

  P.push(page(11, "02 · OBJECT & PRODUCT DESIGN", "NŪR — SINIYA · Lumière & Matière", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Étude lumineuse &amp; tactilité</p>
        <h3 class="ed-title-md" style="margin-top:0.5cqh;">Jeu d'ombres et vibrations cuivrées</h3>
      </div>
      ${fig("assets/img/133a1460e2.jpg", "<strong>02.7</strong> Gros plan matière — rencontre du ciselage traditionnel, de la perforation laser et du martelage manuel.", { flex: "1.05" })}
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/1870108700.jpg", "<strong>02.8</strong> Étude nocturne — diffusion chaude interne et halo périphérique.")}
        ${fig("assets/img/eccffd3287.jpg", "<strong>02.9</strong> Projection d'ombres — trame lumineuse projetée sur les parois environnantes.")}
      </div>
    </div>
  `, "dark"));

  P.push(page(12, "02 · OBJECT & PRODUCT DESIGN", "NŪR — SINIYA · Intégration spatiale", `
    <div class="col grow" style="gap:1.4cqh;">
      ${fig("assets/img/853afad706.jpg", "<strong>02.10</strong> Mise en situation — salle à manger contemporaine, dialogue entre bois sombre, pierre et cuivre.", { flex: "1.1" })}
      <div class="grid-2" style="flex:0.85;">
        ${fig("assets/img/beaee5b3dc.jpg", "<strong>02.11</strong> Ambiance diurne — présence sculpturale en écho au plateau Siniya.")}
        ${fig("assets/img/cb1ecf1343.jpg", "<strong>02.12</strong> Ambiance crépusculaire — chaleur intime et rayonnement maîtrisé.")}
      </div>
      <div class="row" style="align-items:center;justify-content:space-between;gap:2cqw;border-top:0.6px solid var(--rule);padding-top:1cqh;">
        <p class="ed-copy ed-copy--sm" style="max-width:72%;">
          En passant de l'objet de table à l'objet lumineux suspendu, NŪR perpétue une mémoire domestique constantinoise dans un registre minimaliste et intemporel.
        </p>
        <span class="eyebrow" style="white-space:nowrap;">Cuivre · Lumière</span>
      </div>
    </div>
  `, "ivory"));

  /* === 13–15 — PROJET 03 : CAN === */
  P.push(page(13, "03 · OBJECT & PRODUCT DESIGN", "CAN — Concept & Packaging", `
    <div class="col grow" style="gap:1.5cqh;">
      <div class="row" style="justify-content:space-between;align-items:flex-end;">
        <div>
          <p class="eyebrow">Projet 03 · Packaging Design</p>
          <h2 class="ed-title-lg" style="margin-top:0.5cqh;">CAN</h2>
          <p class="ed-sub" style="margin-top:0.4cqh;">MSAWDA Power — Blue Raspberry</p>
        </div>
        <button type="button" class="media-pill" data-video-src="assets/videos/can_preview.mp4" data-video-cap="CAN — Aperçu animation publicitaire Blender">&#9654; Aperçu vidéo</button>
      </div>
      ${fig("assets/img/29f71dce4e.jpg", "<strong>03.1</strong> Visuel publicitaire principal — mise en scène dynamique avec éclaboussures et glaçons modélisés.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Catégorie</span><span class="meta-v">Packaging / Boisson</span></div>
        <div class="meta-item"><span class="meta-k">Outil</span><span class="meta-v">Blender (Final)</span></div>
        <div class="meta-item"><span class="meta-k">Livrables</span><span class="meta-v">Rendus + Spot 20 s</span></div>
        <div class="meta-item"><span class="meta-k">Année</span><span class="meta-v">2026</span></div>
      </div>
    </div>
  `, "studio-blue"));

  P.push(page(14, "03 · OBJECT & PRODUCT DESIGN", "CAN — Identité graphique", `
    <div class="col grow" style="gap:1.5cqh;">
      ${fig("assets/img/fce67adacd.jpg", "<strong>03.2</strong> Développé à 360° — lecture complète de l'étiquette, de la typographie verticale et de la hiérarchie produit.", { flex: "0.9", contain: true })}
      <div class="grid-asym-r grow">
        <div class="col" style="justify-content:center;">
          <p class="eyebrow">Packaging &amp; Typographie</p>
          <h3 class="ed-title-sm" style="margin-top:0.7cqh;">Contraste chromatique &amp; lisibilité</h3>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.9cqh;">
            Le design graphique joue sur un contraste énergique entre le bleu nuit profond, le cyan électrique et le magenta saturé. La composition verticale optimise la reconnaissance instantanée de la marque <strong>MSAWDA</strong> sur un volume cylindrique élancé.
          </p>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.8cqh;">
            Les mentions nutritionnelles et la saveur <em>Blue Raspberry</em> sont hiérarchisées par des cartouches nets sans surcharger la silhouette métallique.
          </p>
        </div>
        ${fig("assets/img/971b08e7c9.jpg", "<strong>03.3</strong> Détail studio — condensation, relief du sertissage supérieur et finition aluminium brossé.")}
      </div>
    </div>
  `, "studio-blue"));

  P.push(page(15, "03 · OBJECT & PRODUCT DESIGN", "CAN — Production & Storyboard", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Direction publicitaire</p>
        <h3 class="ed-title-md" style="margin-top:0.5cqh;">Éclairage &amp; découpage du spot</h3>
      </div>
      ${fig("assets/img/bd7bde420d.jpg", "<strong>03.4</strong> Storyboard de caméras — enchaînement des plans pour la vidéo publicitaire de 20 secondes.", { flex: "0.85", contain: true })}
      <div class="grid-2" style="flex:1;">
        ${fig("assets/img/b8628a49e4.jpg", "<strong>03.5</strong> Scène d'éclairage Blender — contre-jours bleutés et débouchage des reflets métalliques.")}
        ${fig("assets/img/c3f7ce3857.jpg", "<strong>03.6</strong> Référence graphique initiale du packaging utilisée comme base de travail.")}
      </div>
    </div>
  `, "studio-blue"));

  /* === 16–19 — PROJET 04 : PAUSE === */
  P.push(page(16, "04 · OBJECT & PRODUCT DESIGN", "PAUSE — Concept spatial", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 04 · Micro Cultural Space · Design spatial</p>
        <h2 class="ed-title-lg" style="margin-top:0.5cqh;">PAUSE</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Pavillon culturel hybride — Refuge urbain de 15 m²</p>
      </div>
      ${fig("assets/img/c0ec209dd7.jpg", "<strong>04.1</strong> Perspective extérieure — toiture organique cuivrée, nervures bois et parois perforées.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Emprise</span><span class="meta-v">15,0 m² (5,20 × 3,27 m)</span></div>
        <div class="meta-item"><span class="meta-k">Hauteur max</span><span class="meta-v">+3,20 m (plancher +0,45 m)</span></div>
        <div class="meta-item"><span class="meta-k">Enveloppe</span><span class="meta-v">Bois, cuivre &amp; bronze perforé</span></div>
        <div class="meta-item"><span class="meta-k">Rendus</span><span class="meta-v">Blender 2K (QHD)</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(17, "04 · OBJECT & PRODUCT DESIGN", "PAUSE — Volumétrie & Contexte", `
    <div class="col grow" style="gap:1.5cqh;">
      <div class="grid-asym-l" style="flex:1.05;">
        ${fig("assets/img/bd90d23c2a.jpg", "<strong>04.2</strong> Angle latéral — porte-à-faux protecteur et porosité de la façade.")}
        <div class="col" style="justify-content:center;">
          <p class="eyebrow">Intention architecturale</p>
          <h3 class="ed-title-sm" style="margin-top:0.7cqh;">Un interstice calme en ville</h3>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.9cqh;">
            <strong>PAUSE</strong> est un micro-équipement culturel conçu comme une respiration dans le tissu urbain. Sa toiture ondulée, à la fois abri solaire et repère sculptural, enveloppe un espace semi-ouvert dédié à la lecture, à la détente et aux petites rencontres.
          </p>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.8cqh;">
            Les panneaux perforés en bronze filtrent le regard et la lumière directe, créant une transition douce entre l'agitation extérieure et l'intimité intérieure.
          </p>
        </div>
      </div>
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/a33f9e0ea2.jpg", "<strong>04.3</strong> Façade d'entrée en lumière naturelle — transparence des vitrages courbes.")}
        ${fig("assets/img/68424febae.jpg", "<strong>04.4</strong> Vue aérienne — lecture continue de la coque de toiture et du socle.")}
      </div>
    </div>
  `, "paper"));

  P.push(page(18, "04 · OBJECT & PRODUCT DESIGN", "PAUSE — Espace intérieur & Nuit", `
    <div class="col grow" style="gap:1.5cqh;">
      ${fig("assets/img/fe7b20781f.jpg", "<strong>04.5</strong> Vue intérieure — ambiance feutrée, lumière filtrée par les écrans perforés et assise intégrée.", { flex: "1.1" })}
      <div class="grid-2" style="flex:0.9;">
        ${fig("assets/img/2af931d658.jpg", "<strong>04.6</strong> Détail d'aménagement — ergonomie de lecture et continuité des textures bois.")}
        ${fig("assets/img/3ae86bd726.jpg", "<strong>04.7</strong> Scénario nocturne — le pavillon devient lanterne urbaine accueillante.")}
      </div>
    </div>
  `, "ivory"));

  P.push(page(19, "04 · OBJECT & PRODUCT DESIGN", "PAUSE — Système constructif", `
    <div class="col grow" style="gap:1.5cqh;">
      ${fig("assets/img/d9b72f0f31.jpg", "<strong>04.8</strong> Axonométrie éclatée — socle métallique, nervures lamellées-collées, toiture à joints debout et moucharabieh.", { flex: "1.1" })}
      <div class="grid-2" style="flex:0.8;">
        ${fig("assets/img/d4a2593741.jpg", "<strong>04.9</strong> Détail de toiture — sous-face bois et couverture métallique ton cuivre.")}
        ${fig("assets/img/28b779b95d.jpg", "<strong>04.10</strong> Détail de façade — plaques en bronze perforé montées sur cadres.")}
      </div>
    </div>
  `, "stone"));

  /* === 20–23 — PROJET 05 : URBAN LOOP === */
  P.push(page(20, "05 · OBJECT & PRODUCT DESIGN", "URBAN LOOP — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 05 · Mobilier urbain · Design durable</p>
        <h2 class="ed-title-lg" style="margin-top:0.5cqh;">URBAN LOOP</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Système modulaire d'assise, d'ombrage et de végétalisation</p>
      </div>
      ${fig("assets/img/25760c6bca.jpg", "<strong>05.1</strong> Implantation en duo — composition d'une polarité de repos sur une place contemporaine.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Catégorie</span><span class="meta-v">Mobilier urbain</span></div>
        <div class="meta-item"><span class="meta-k">Système</span><span class="meta-v">2 modules combinables</span></div>
        <div class="meta-item"><span class="meta-k">Intention</span><span class="meta-v">Ombrage · PV · Végétal</span></div>
        <div class="meta-item"><span class="meta-k">Statut</span><span class="meta-v">Concept documenté</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(21, "05 · OBJECT & PRODUCT DESIGN", "URBAN LOOP — Morphologie", `
    <div class="col grow" style="gap:1.4cqh;">
      <div class="grid-asym-l" style="flex:1;">
        ${fig("assets/img/15bff76c75.jpg", "<strong>05.2</strong> Module 01 — assise bois, jardinière intégrée et auvent continu.")}
        <div class="col" style="justify-content:center;">
          <p class="eyebrow">Design &amp; Usages</p>
          <h3 class="ed-title-sm" style="margin-top:0.7cqh;">Un ruban multifonctionnel</h3>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.8cqh;">
            <strong>URBAN LOOP</strong> associe un socle minéral robuste, une assise chaleureuse en lattes de bois, une jardinière de micro-biodiversité et une ombrière en tôle pliée pensée pour accueillir une surface photovoltaïque.
          </p>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.7cqh;">
            L'intention est d'offrir un confort climatique localisé et un point de rencontre lisible de jour comme de nuit.
          </p>
        </div>
      </div>
      <div class="grid-2" style="flex:0.82;">
        ${fig("assets/img/4b8d3b52b8.jpg", "<strong>05.3</strong> Élévation frontale — proportions et assise.")}
        ${fig("assets/img/028ad8c9ef.jpg", "<strong>05.4</strong> Élévation latérale — profil en boucle et porte-à-faux.")}
      </div>
      ${fig("assets/img/129ea75c2e.jpg", "<strong>05.5</strong> Vue en plan — emprise au sol et surface couverte par l'auvent.", { flex: "0.7" })}
    </div>
  `, "paper"));

  P.push(page(22, "05 · OBJECT & PRODUCT DESIGN", "URBAN LOOP — Technique & Détails", `
    <div class="col grow" style="gap:1.4cqh;">
      <div class="grid-2" style="flex:1;">
        ${fig("assets/img/c2d43ea97e.jpg", "<strong>05.6</strong> Axonométrie éclatée — strates constructives du module.")}
        ${fig("assets/img/2efd92677e.jpg", "<strong>05.7</strong> Coupe technique — liaison socle, assise, bac planté et auvent.")}
      </div>
      <div class="grid-2x2" style="flex:1.15;">
        ${fig("assets/img/ed586fe538.jpg", "<strong>05.8</strong> Rencontre métal, bois et base minérale.")}
        ${fig("assets/img/14dc5c221e.jpg", "<strong>05.9</strong> Intention d'intégration photovoltaïque en toiture.")}
        ${fig("assets/img/7b9a94c56d.jpg", "<strong>05.10</strong> Bac végétalisé intégré et drainage.")}
        ${fig("assets/img/8fed83eeeb.jpg", "<strong>05.11</strong> Détail d'assemblage et d'ancrage.")}
      </div>
    </div>
  `, "stone"));

  P.push(page(23, "05 · OBJECT & PRODUCT DESIGN", "URBAN LOOP — Contexte & Module 02", `
    <div class="col grow" style="gap:1.5cqh;">
      <div class="grid-2" style="flex:1;">
        ${fig("assets/img/b4f174dba8.jpg", "<strong>05.12</strong> Intégration urbaine — dialogue avec les flux piétons.")}
        ${fig("assets/img/2bdcc9fda5.jpg", "<strong>05.13</strong> Ambiance nocturne — éclairage linéaire intégré sous l'auvent.")}
      </div>
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/91550a00c2.jpg", "<strong>05.14</strong> Module 02 — variante compacte complémentaire.")}
        ${fig("assets/img/b9b1a19ecb.jpg", "<strong>05.15</strong> Coupe latérale du Module 02.")}
      </div>
    </div>
  `, "ivory"));

  /* === 24 — OUVERTURE SECTION 03 : ARCHITECTURE === */
  P.push(divider(
    24, "03", "SECTION 03 — ARCHITECTURE",
    "Architecture",
    "Six projets académiques et personnels explorant l'équipement public, l'habitat compact, le tourisme côtier, la santé, le commerce urbain et la maison individuelle.",
    [
      { n: "06", t: "Bibliothèque Universitaire — 4e année", p: 25 },
      { n: "07", t: "Tiny House — Djebel El Ouahch", p: 29 },
      { n: "08", t: "Complexe Balnéaire — Jijel", p: 32 },
      { n: "09", t: "Polyclinique — 3e année S1", p: 35 },
      { n: "10", t: "Marché Municipal — Tizi Ouzou", p: 38 },
      { n: "11", t: "Maison Familiale — 2e année S1", p: 41 }
    ]
  ));

  /* === 25–28 — PROJET 06 : BIBLIOTHÈQUE UNIVERSITAIRE === */
  P.push(page(25, "06 · ARCHITECTURE", "Bibliothèque Universitaire — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 06 · Équipement public · 4e année / Master 1 S1</p>
        <h2 class="ed-title-lg" style="margin-top:0.4cqh;">Bibliothèque<br/>Universitaire</h2>
      </div>
      ${fig("assets/img/a69b252ef7.jpg", "<strong>06.1</strong> Perspective principale — façade à lames verticales brise-soleil et parvis paysager.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Niveau</span><span class="meta-v">4e année (M1 · S1)</span></div>
        <div class="meta-item"><span class="meta-k">Programme</span><span class="meta-v">Équipement culturel</span></div>
        <div class="meta-item"><span class="meta-k">Dossier</span><span class="meta-v">11 rendus + DWG + 5 pl.</span></div>
        <div class="meta-item"><span class="meta-k">Atelier</span><span class="meta-v">UC3 Constantine</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(26, "06 · ARCHITECTURE", "Bibliothèque — Vues extérieures", `
    <div class="col grow" style="gap:1.4cqh;">
      <div class="row" style="gap:2cqw;align-items:flex-end;">
        <div style="flex:1.2;">
          <p class="eyebrow">Composition &amp; Enveloppe</p>
          <h3 class="ed-title-sm" style="margin-top:0.5cqh;">Filtrer la lumière, ouvrir le parvis</h3>
        </div>
        <p class="ed-copy ed-copy--sm" style="flex:1.6;">
          Organisée autour de volumes lisibles et d'un traitement généreux des abords, la bibliothèque articule transparence des salles de lecture et protection solaire par claustras verticaux.
        </p>
      </div>
      <div class="grid-2x2 grow">
        ${fig("assets/img/398cea2090.jpg", "<strong>06.2</strong> Amphithéâtre — perspective des gradins et plafond acoustique courbe.")}
        ${fig("assets/img/0dc97a92aa.jpg", "<strong>06.3</strong> Auditorium — axe scénique et traitement chaleureux du bois.")}
        ${fig("assets/img/ab7c697c58.jpg", "<strong>06.4</strong> Vue depuis la tribune — lecture des volumes intérieurs et accès.")}
        ${fig("assets/img/06832598e9.jpg", "<strong>06.5</strong> Façade d'entrée — arche vitrée, brise-soleil bois et parvis paysager.")}
      </div>
    </div>
  `, "paper"));

  P.push(page(27, "06 · ARCHITECTURE", "Bibliothèque — Espaces intérieurs", `
    <div class="col grow" style="gap:1.4cqh;">
      ${fig("assets/img/21503c9769.jpg", "<strong>06.6</strong> Atrium central — double hauteur baignée de lumière zénithale et circulations verticales.", { flex: "1.05" })}
      <div class="grid-2x2" style="flex:1.05;">
        ${fig("assets/img/bf81111a3b.jpg", "<strong>06.7</strong> Séquences extérieures et lecture des masses.")}
        ${fig("assets/img/d94a7cd9d2.jpg", "<strong>06.8</strong> Façade latérale et transparence des galeries.")}
        ${fig("assets/img/c25e38186b.jpg", "<strong>06.9</strong> Relations entre espaces de lecture et jardin.")}
        ${fig("assets/img/996ae742cc.jpg", "<strong>06.10</strong> Vue d'ensemble du complexe universitaire.")}
      </div>
    </div>
  `, "ivory"));

  P.push(page(28, "06 · ARCHITECTURE", "Bibliothèque — Planches techniques", `
    <div class="col grow" style="gap:1.3cqh;">
      <div>
        <p class="eyebrow">Représentation graphique &amp; Plans</p>
        <h3 class="ed-title-sm" style="margin-top:0.4cqh;">Planches du dossier académique</h3>
      </div>
      <div class="grid-2x2 grow">
        ${fig("assets/img/b1af1796e4.jpg", "<strong>06.11</strong> Planche 27 — Présentation et intentions du projet.", { contain: true, white: true })}
        ${fig("assets/img/55d73c8472.jpg", "<strong>06.12</strong> Planche 28 — Organisation spatiale et plans.", { contain: true, white: true })}
        ${fig("assets/img/8bbeb38bd7.jpg", "<strong>06.13</strong> Planche 29 — Développements et façades.", { contain: true, white: true })}
        ${fig("assets/img/94f1d3b265.jpg", "<strong>06.14</strong> Planche 30 — Vues et ambiances complémentaires.", { contain: true, white: true })}
      </div>
    </div>
  `, "stone"));

  /* === 29–31 — PROJET 07 : TINY HOUSE === */
  P.push(page(29, "07 · ARCHITECTURE", "Tiny House — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div class="row" style="justify-content:space-between;align-items:flex-end;">
        <div>
          <p class="eyebrow">Projet 07 · Habitat compact · D5 Render</p>
          <h2 class="ed-title-lg" style="margin-top:0.4cqh;">Tiny House</h2>
          <p class="ed-sub" style="margin-top:0.4cqh;">Cabine A-Frame — Djebel El Ouahch, Constantine</p>
        </div>
        <button type="button" class="media-pill" data-video-src="assets/videos/tiny_walkthrough.mp4" data-video-cap="Tiny House — Visite atmosphérique">&#9654; Vidéo</button>
      </div>
      ${fig("assets/img/829c158223.jpg", "<strong>07.1</strong> Insertion forestière — façade pignon vitrée, terrasse bois sur pilotis et toiture à panneaux solaires.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Site</span><span class="meta-v">Djebel El Ouahch</span></div>
        <div class="meta-item"><span class="meta-k">Typologie</span><span class="meta-v">Cabine A-Frame</span></div>
        <div class="meta-item"><span class="meta-k">Rendus</span><span class="meta-v">13 vues D5 Render</span></div>
        <div class="meta-item"><span class="meta-k">Année</span><span class="meta-v">2026</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(30, "07 · ARCHITECTURE", "Tiny House — Extérieur & Intégration", `
    <div class="col grow" style="gap:1.4cqh;">
      <div class="grid-asym-r" style="flex:0.85;">
        <div class="col" style="justify-content:center;">
          <p class="eyebrow">Architecture &amp; Paysage</p>
          <h3 class="ed-title-sm" style="margin-top:0.6cqh;">Compacité généreuse</h3>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.8cqh;">
            Posée légèrement sur le terrain par des plots en béton, la cabine préserve la topographie naturelle de Djebel El Ouahch. La géométrie triangulaire en A offre une double hauteur lumineuse ouverte sur les pins, prolongée par une terrasse conviviale.
          </p>
        </div>
        ${fig("assets/img/680dda527e.jpg", "<strong>07.2</strong> Façade principale et transparence du pignon sud.")}
      </div>
      <div class="grid-2x2 grow">
        ${fig("assets/img/a04d7a1809.jpg", "<strong>07.3</strong> Vue plongeante — insertion dans la clairière et toiture solaire.")}
        ${fig("assets/img/efb7733e85.jpg", "<strong>07.4</strong> Charpente A-Frame — mezzanine nuit et échelle en bois.")}
        ${fig("assets/img/b9959b9364.jpg", "<strong>07.5</strong> Double hauteur intérieure — rapport entre structure et paroi claire.")}
        ${fig("assets/img/d8f0bb2b35.jpg", "<strong>07.6</strong> Séjour lumineux — cadre panoramique ouvert sur les pins.")}
      </div>
    </div>
  `, "paper"));

  P.push(page(31, "07 · ARCHITECTURE", "Tiny House — Vie intérieure", `
    <div class="col grow" style="gap:1.4cqh;">
      ${fig("assets/img/54e96ddd9a.jpg", "<strong>07.7</strong> Séjour en double hauteur — continuité visuelle dedans/dehors.", { flex: "1.05" })}
      <div class="grid-2x2" style="flex:1.05;">
        ${fig("assets/img/ce378c1d14.jpg", "<strong>07.8</strong> Circulation et cadrage sur la forêt.")}
        ${fig("assets/img/9c16d6584f.jpg", "<strong>07.9</strong> Cuisine compacte et coin repas intégré.")}
        ${fig("assets/img/bbe2dce0b6.jpg", "<strong>07.10</strong> Mezzanine nuit sous les chevrons bois.")}
        ${fig("assets/img/43f9d96b21.jpg", "<strong>07.11</strong> Lueur intérieure au crépuscule.")}
      </div>
    </div>
  `, "dark"));

  /* === 32–34 — PROJET 08 : COMPLEXE BALNÉAIRE === */
  P.push(page(32, "08 · ARCHITECTURE", "Complexe Balnéaire — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 08 · Tourisme côtier · 3e année S2</p>
        <h2 class="ed-title-lg" style="margin-top:0.4cqh;">Complexe<br/>Balnéaire</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Zet Alouana, Jijel — Côte méditerranéenne</p>
      </div>
      ${fig("assets/img/a703f899c6.jpg", "<strong>08.1</strong> Vue d'ensemble — hôtel en front de mer, bungalows paysagers et esplanade piétonne.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Site</span><span class="meta-v">Zet Alouana, Jijel</span></div>
        <div class="meta-item"><span class="meta-k">Niveau</span><span class="meta-v">3e année · S2</span></div>
        <div class="meta-item"><span class="meta-k">Typologie</span><span class="meta-v">Hôtellerie &amp; Loisirs</span></div>
        <div class="meta-item"><span class="meta-k">Dossier</span><span class="meta-v">5 planches originales</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(33, "08 · ARCHITECTURE", "Complexe Balnéaire — Planches site", `
    <div class="col grow" style="gap:1.4cqh;">
      <p class="ed-copy ed-copy--sm">
        Implanté face à la Méditerranée, le complexe articule un bâtiment hôtelier principal, des unités de bungalows individuels, des espaces sportifs, piscines et promenades côtières pour offrir une expérience progressive du territoire vers la mer.
      </p>
      <div class="col grow" style="gap:1.4cqh;">
        ${fig("assets/img/f1c473814e.jpg", "<strong>08.2</strong> Planche 17 — Concept, analyse du site et implantation générale.", { contain: true, white: true, flex: "1" })}
        ${fig("assets/img/366e1a301c.jpg", "<strong>08.3</strong> Planche 18 — Organisation fonctionnelle et composition volumétrique.", { contain: true, white: true, flex: "1" })}
      </div>
    </div>
  `, "paper"));

  P.push(page(34, "08 · ARCHITECTURE", "Complexe Balnéaire — Vues & Détails", `
    <div class="col grow" style="gap:1.3cqh;">
      ${fig("assets/img/20c829da33.jpg", "<strong>08.4</strong> Planche 19 — Séquences architecturales et rapport au rivage.", { contain: true, white: true, flex: "1" })}
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/5f88a37a3d.jpg", "<strong>08.5</strong> Planche 20 — Villas, bungalows et piscines.", { contain: true, white: true })}
        ${fig("assets/img/46f61d1bf8.jpg", "<strong>08.6</strong> Planche 21 — Ambiances maritimes et perspectives.", { contain: true, white: true })}
      </div>
    </div>
  `, "stone"));

  /* === 35–37 — PROJET 09 : POLYCLINIQUE === */
  P.push(page(35, "09 · ARCHITECTURE", "Polyclinique — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 09 · Équipement de santé · 3e année S1</p>
        <h2 class="ed-title-lg" style="margin-top:0.4cqh;">Polyclinique</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Zonage fonctionnel &amp; clarté des parcours</p>
      </div>
      ${fig("assets/img/37d23f139f.jpg", "<strong>09.1</strong> Vue extérieure crépusculaire — volume d'entrée affirmé et façades rythmées par des lames verticales.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Niveau</span><span class="meta-v">3e année · S1</span></div>
        <div class="meta-item"><span class="meta-k">Programme</span><span class="meta-v">Santé &amp; Soins</span></div>
        <div class="meta-item"><span class="meta-k">Niveaux</span><span class="meta-v">RDC + R+1</span></div>
        <div class="meta-item"><span class="meta-k">Documents</span><span class="meta-v">Plans, coupes, façades</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(36, "09 · ARCHITECTURE", "Polyclinique — Plans RDC & R+1", `
    <div class="col grow" style="gap:1.4cqh;">
      <div>
        <p class="eyebrow">Organisation spatiale</p>
        <h3 class="ed-title-sm" style="margin-top:0.4cqh;">Séparation claire des flux patients et soins</h3>
      </div>
      ${fig("assets/img/41bff69db6.jpg", "<strong>09.2</strong> Plan du Rez-de-Chaussée — accueil central, consultations, urgences et circulations.", { contain: true, white: true, flex: "1.15" })}
      <div class="grid-asym-r" style="flex:0.85;">
        <div class="col" style="justify-content:center;">
          <p class="ed-copy ed-copy--sm">
            Le plan sépare distinctement l'accueil public, les ailes de consultations, les services techniques et les accès de service. Les cours intérieures et façades vitrées apportent un éclairage naturel apaisant dans les zones d'attente.
          </p>
        </div>
        ${fig("assets/img/3169e95738.jpg", "<strong>09.3</strong> Plan R+1 — administration et locaux complémentaires.", { contain: true, white: true })}
      </div>
    </div>
  `, "paper"));

  P.push(page(37, "09 · ARCHITECTURE", "Polyclinique — Coupes & Façades", `
    <div class="col grow" style="gap:1.3cqh;">
      ${fig("assets/img/0c454d5a75.jpg", "<strong>09.4</strong> Coupes architecturales — hauteurs libres, éclairage naturel et rapports d'échelle.", { contain: true, white: true, flex: "1" })}
      ${fig("assets/img/0f084e34d6.jpg", "<strong>09.5</strong> Élévation principale — horizontalité, séquences vitrées et porte-à-faux d'entrée.", { contain: true, white: true, flex: "0.55" })}
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/6e4b76dff9.jpg", "<strong>09.6</strong> Planche originale p. 15.", { contain: true, white: true })}
        ${fig("assets/img/5b7c146a98.jpg", "<strong>09.7</strong> Planche originale p. 16.", { contain: true, white: true })}
      </div>
    </div>
  `, "stone"));

  /* === 38–40 — PROJET 10 : MARCHÉ MUNICIPAL === */
  P.push(page(38, "10 · ARCHITECTURE", "Marché Municipal — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 10 · Équipement commercial · Été 2025</p>
        <h2 class="ed-title-lg" style="margin-top:0.4cqh;">Marché<br/>Municipal</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Tizi Ouzou — Architecture publique &amp; toiture paysagère</p>
      </div>
      ${fig("assets/img/0f701357da.jpg", "<strong>10.1</strong> Vue aérienne principale — coque ondulée végétalisée reliant la ville au front d'eau.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Lieu</span><span class="meta-v">Tizi Ouzou, Algérie</span></div>
        <div class="meta-item"><span class="meta-k">Date</span><span class="meta-v">Été 2025</span></div>
        <div class="meta-item"><span class="meta-k">Programme</span><span class="meta-v">Commerce &amp; Espace public</span></div>
        <div class="meta-item"><span class="meta-k">Dossier</span><span class="meta-v">5 rendus + 5 planches</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(39, "10 · ARCHITECTURE", "Marché Municipal — Espaces publics", `
    <div class="col grow" style="gap:1.4cqh;">
      <p class="ed-copy ed-copy--sm">
        Le marché se déploie sous une grande couverture organique qui protège les halles commerciales tout en dialoguant avec la promenade riveraine. Les accès séparent stationnement, livraisons et cheminements piétons généreux.
      </p>
      <div class="grid-2x2 grow">
        ${fig("assets/img/90d7495a3b.jpg", "<strong>10.2</strong> Vue aérienne alternative — insertion urbaine et gabarits.")}
        ${fig("assets/img/613f001ad5.jpg", "<strong>10.3</strong> Toiture-passerelle — continuité structurelle et trame.")}
        ${fig("assets/img/922a8a0944.jpg", "<strong>10.4</strong> Promenade au bord de l'eau — ouverture paysagère.")}
        ${fig("assets/img/d3d4c1b06e.jpg", "<strong>10.5</strong> Parvis d'accès et gestion du stationnement.")}
      </div>
    </div>
  `, "paper"));

  P.push(page(40, "10 · ARCHITECTURE", "Marché Municipal — Planches", `
    <div class="col grow" style="gap:1.3cqh;">
      <div class="grid-2x2 grow">
        ${fig("assets/img/22da758a6f.jpg", "<strong>10.6</strong> Planche 22 — Présentation générale.", { contain: true, white: true })}
        ${fig("assets/img/7401b982f7.jpg", "<strong>10.7</strong> Planche 23 — Composition et vues.", { contain: true, white: true })}
        ${fig("assets/img/e47cfce6fb.jpg", "<strong>10.8</strong> Planche 24 — Relations urbaines.", { contain: true, white: true })}
        ${fig("assets/img/f23800e6f7.jpg", "<strong>10.9</strong> Planche 25 — Séquence complémentaire.", { contain: true, white: true })}
      </div>
      ${fig("assets/img/fa5e7aa256.jpg", "<strong>10.10</strong> Planche 26 — Clôture graphique du projet Marché Municipal.", { contain: true, white: true, flex: "0.7" })}
    </div>
  `, "stone"));

  /* === 41–43 — PROJET 11 : MAISON FAMILIALE === */
  P.push(page(41, "11 · ARCHITECTURE", "Maison Familiale — Concept", `
    <div class="col grow" style="gap:1.5cqh;">
      <div>
        <p class="eyebrow">Projet 11 · Habitat individuel · 2e année S1</p>
        <h2 class="ed-title-lg" style="margin-top:0.4cqh;">Maison<br/>Familiale</h2>
        <p class="ed-sub" style="margin-top:0.4cqh;">Équilibre entre espaces privés, communs et confort thermique</p>
      </div>
      ${fig("assets/img/0c514b8684.jpg", "<strong>11.1</strong> Perspective de rue — jeu de cadres en porte-à-faux, matériaux minéraux et ouverture sur terrasse.", { flex: "1" })}
      <div class="meta-list meta-list--4">
        <div class="meta-item"><span class="meta-k">Niveau</span><span class="meta-v">2e année · S1</span></div>
        <div class="meta-item"><span class="meta-k">Typologie</span><span class="meta-v">Habitat individuel</span></div>
        <div class="meta-item"><span class="meta-k">Programme</span><span class="meta-v">RDC + R+1 + Terrasse</span></div>
        <div class="meta-item"><span class="meta-k">Dossier</span><span class="meta-v">Rendu HD + 5 planches</span></div>
      </div>
    </div>
  `, "ivory"));

  P.push(page(42, "11 · ARCHITECTURE", "Maison Familiale — Plans & Coupe", `
    <div class="col grow" style="gap:1.3cqh;">
      <p class="ed-copy ed-copy--sm">
        Le rez-de-chaussée regroupe les espaces de réception et de vie quotidienne ouverts sur la cour, tandis que l'étage préserve l'intimité des chambres et une terrasse familiale accessible.
      </p>
      ${fig("assets/img/b11d408a6a.jpg", "<strong>11.2</strong> Planche 08 — Présentation et intentions résidentielles.", { contain: true, white: true, flex: "1" })}
      ${fig("assets/img/8503775ca2.jpg", "<strong>11.3</strong> Planche 09 — Plans RDC / R+1 et organisation fonctionnelle.", { contain: true, white: true, flex: "1" })}
    </div>
  `, "paper"));

  P.push(page(43, "11 · ARCHITECTURE", "Maison Familiale — Façades & Vues", `
    <div class="col grow" style="gap:1.3cqh;">
      <div class="grid-2" style="flex:0.95;">
        ${fig("assets/img/e1b578d114.jpg", "<strong>11.4</strong> Planche 10 — Perspectives de rue et séquence d'entrée.", { contain: true, white: true })}
        ${fig("assets/img/0c7ca3c2e0.jpg", "<strong>11.5</strong> Planche 11 — Composition des façades et alignement urbain.", { contain: true, white: true })}
      </div>
      ${fig("assets/img/fbfc780dbe.jpg", "<strong>11.6</strong> Planche 12 — Vue aérienne hivernale et terrasse accessible.", { contain: true, white: true, flex: "1.05" })}
    </div>
  `, "stone"));

  /* === 44 — PROFIL PROFESSIONNEL & CV === */
  P.push(page(44, "SECTION 04 — PROFIL", "Profil & Curriculum Vitae", `
    <div class="col grow" style="gap:1.3cqh;">
      <div class="row" style="gap:2.4cqw;align-items:center;">
        <div style="width:24%;aspect-ratio:3/4;overflow:hidden;background:var(--bg-stone);flex-shrink:0;">
          <img src="${PROFILE.portrait}" alt="${PROFILE.fullName}" style="width:100%;height:100%;object-fit:cover;object-position:top center;" />
        </div>
        <div class="col" style="gap:0.7cqh;">
          <p class="eyebrow">Profil professionnel</p>
          <h2 class="ed-title-md">${PROFILE.fullName}</h2>
          <p class="ed-sub">${PROFILE.role}</p>
          <p class="ed-copy ed-copy--sm" style="margin-top:0.3cqh;">
            ${PROFILE.university}. Basé entre Constantine et Mila, je conçois des projets d'architecture et de design guidés par la lumière, la matière et la clarté constructive.
          </p>
        </div>
      </div>

      <div class="grid-2" style="gap:1.4cqh 2.4cqw;flex:1;">
        <div class="col" style="gap:1.2cqh;">
          <div class="cv-block">
            <h3 class="cv-block-title">Formation académique</h3>
            ${PROFILE.education.map((e) => `
              <div class="cv-item">
                <div class="cv-item-top">
                  <span class="cv-item-role">${e.degree}</span>
                  <span class="cv-item-date">${e.period}</span>
                </div>
                <div class="cv-item-sub">${e.school}</div>
              </div>
            `).join("")}
          </div>
          <div class="cv-block">
            <h3 class="cv-block-title">Expériences</h3>
            ${PROFILE.experience.map((e) => `
              <div class="cv-item">
                <div class="cv-item-top">
                  <span class="cv-item-role">${e.role}</span>
                  <span class="cv-item-date">${e.period}</span>
                </div>
                <div class="cv-item-sub">${e.detail}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="col" style="gap:1.2cqh;">
          <div class="cv-block">
            <h3 class="cv-block-title">Compétences</h3>
            ${PROFILE.skillGroups.map((g) => `
              <div style="margin-bottom:0.85cqh;">
                <div style="font-family:var(--font-mono);font-size:1.22cqw;color:var(--ink-muted);margin-bottom:0.4cqh;text-transform:uppercase;">${g.label}</div>
                <div class="skill-tags">${g.items.map((s) => `<span class="skill-tag">${s}</span>`).join("")}</div>
              </div>
            `).join("")}
          </div>
          <div class="cv-block">
            <h3 class="cv-block-title">Logiciels maîtrisés</h3>
            <div class="skill-tags">${PROFILE.software.map((s) => `<span class="skill-tag skill-tag--soft">${s}</span>`).join("")}</div>
          </div>
          <div class="cv-block">
            <h3 class="cv-block-title">Langues</h3>
            <div class="row" style="gap:2cqw;">
              ${PROFILE.languages.map((l) => `<div><div class="cv-item-role">${l.name}</div><div class="cv-item-sub">${l.level}</div></div>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>
  `, "paper"));

  /* === 45 — CONTACT & COLOPHON === */
  P.push(page(45, "SECTION 04 — CONTACT", "Contact & Colophon", `
    <div class="col grow" style="justify-content:space-between;padding:2cqh 0;">
      <div>
        <p class="eyebrow">Collaborations · Stages · Admissions</p>
        <h2 class="ed-title-xl" style="margin-top:1.4cqh;">Contact</h2>
        <p class="ed-copy" style="margin-top:1.6cqh;max-width:75%;">
          Disponible pour des échanges académiques, stages en agence d'architecture, collaborations de design objet/produit et projets de visualisation 3D.
        </p>
      </div>

      <div class="contact-grid">
        <div>
          <p class="contact-k">E-mail</p>
          <p class="contact-v"><a href="mailto:${PROFILE.email}">${PROFILE.email}</a></p>
        </div>
        <div>
          <p class="contact-k">Téléphone</p>
          <p class="contact-v"><a href="tel:+213674152342">${PROFILE.phone}</a></p>
        </div>
        <div>
          <p class="contact-k">Localisation</p>
          <p class="contact-v">${PROFILE.city}</p>
        </div>
        <div>
          <p class="contact-k">Adresse</p>
          <p class="contact-v">${PROFILE.address}</p>
        </div>
        <div>
          <p class="contact-k">LinkedIn</p>
          <p class="contact-v" style="font-size:2.4cqw;"><a href="https://www.linkedin.com/in/assil-mehazzem-927747267" target="_blank" rel="noopener">${PROFILE.linkedin}</a></p>
        </div>
        <div>
          <p class="contact-k">Behance &amp; Instagram</p>
          <p class="contact-v" style="font-size:2.4cqw;"><a href="https://www.behance.net/assilmehazzem" target="_blank" rel="noopener">${PROFILE.behance}</a><br/>${PROFILE.instagram}</p>
        </div>
      </div>

      <div class="row" style="justify-content:space-between;align-items:flex-end;font-family:var(--font-mono);font-size:1.35cqw;letter-spacing:0.12em;color:var(--ink-light-muted);text-transform:uppercase;">
        <span>Typographies : Cormorant Garamond · Inter · JetBrains Mono</span>
        <span>© 2026–2027 Assil Mehazzem</span>
      </div>
    </div>
  `, "dark"));

  /* === 46 — QUATRIÈME DE COUVERTURE === */
  P.push({
    num: 46,
    section: "COUVERTURE ARRIÈRE",
    label: "Quatrième de couverture",
    html: `
      <article class="ed-page ed-page--cover" data-page="46">
        <div class="cover-layer" style="display:flex;justify-content:space-between;align-items:center;">
          <span class="eyebrow" style="color:var(--ink-light-muted);">Architecture · Object Design · Product Design</span>
          <span class="cover-monogram" style="font-size:3cqw;">AM</span>
        </div>
        <div class="cover-layer" style="margin:auto 0;text-align:center;">
          <p class="cover-monogram" style="font-size:12cqw;letter-spacing:0.3em;color:rgba(179,111,71,0.55);">AM</p>
          <p class="ed-sub" style="margin-top:2cqh;letter-spacing:0.26em;color:var(--ink-light-2);">Assil Mehazzem</p>
          <p class="ed-copy" style="margin-top:1.5cqh;color:var(--ink-light-muted);">Constantine &amp; Mila &middot; Algérie</p>
        </div>
        <div class="cover-layer cover-foot">
          <span>Portfolio 2026–2027</span>
          <span>${PROFILE.email}</span>
        </div>
      </article>
    `
  });

  return P;
}

