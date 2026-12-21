/**
 * ==========================================================================
 * GLovari X Distribution — Application Principale (SPA)
 * Approvisionnement professionnel B2B en Tunisie
 * ==========================================================================
 */

// --- Traductions & Multilingue (i18n) ---
const T = {
  fr: {
    nav: [
      { l: "Catalogue", h: "/produits" },
      { l: "Solutions Métiers", h: "/solutions" },
      { l: "Suivi en direct", h: "/suivi" },
      { l: "À propos", h: "/apropos" }
    ],
    h1: "Tous vos achats professionnels.",
    h1Sub: "Un interlocuteur unique, un devis groupé aux meilleurs prix.",
    hp: "Hygiène, propreté, fournitures de bureau, cuisine, hôtellerie et quincaillerie : regroupez tous vos besoins auprès d'un partenaire de confiance en Tunisie pour un devis négocié direct usine et une livraison groupée.",
    c1: "Préparer ma demande de devis",
    c2: "Explorer le catalogue",
    c3: "Importer ma liste d'achat",
    c4: "Suivre un devis",
    lg: "Connexion",
    nf: "❓ Besoin spécifique ?"
  },
  en: {
    nav: [
      { l: "Catalogue", h: "/produits" },
      { l: "Sector Solutions", h: "/solutions" },
      { l: "Track Quote", h: "/suivi" },
      { l: "About Us", h: "/apropos" }
    ],
    h1: "All your business purchasing.",
    h1Sub: "A single partner, an optimized bulk quotation.",
    hp: "Hygiene, cleaning, office supplies, foodservice, hotel supplies and hardware: centralize all your company procurement with a single trusted partner in Tunisia for factory-direct prices.",
    c1: "Request a quote",
    c2: "Browse catalogue",
    c3: "Import shopping list",
    c4: "Track a quote",
    lg: "Login",
    nf: "❓ Specific need?"
  },
  ar: {
    nav: [
      { l: "دليل المنتجات", h: "/produits" },
      { l: "حلول القطاعات", h: "/solutions" },
      { l: "متابعة عرض السعر", h: "/suivi" },
      { l: "من نحن", h: "/apropos" }
    ],
    h1: "كل مشترياتكم المهنية.",
    h1Sub: "محاور ومزود واحد، عرض سعر شامل بأفضل الأسعار.",
    hp: "النظافة، التعقيم، المكتبية، المطاعم، الفندقة ومواد الصيانة: GLovari تجمع وتفاوض كل احتياجاتكم لدى شريك واحد بأسعار المصنع مع التوصيل لكل مناطق تونس.",
    c1: "اطلب عرض سعر",
    c2: "تصفح الدليل",
    c3: "استيراد قائمة المشتريات",
    c4: "متابعة العرض",
    lg: "دخول",
    nf: "❓ تبحث عن منتج خاص؟"
  }
};

let L = "fr";
const tr = () => T[L] || T.fr;

// --- Données Produits & Catégories Enrichies (Photos & Métadonnées) ---
const CATS = [
  ["nett", "🧴", "Nettoyage & Entretien", "Détergents, désinfectants virucides, sols, vitres, matériel de propreté"],
  ["hyg", "🧻", "Hygiène & Sanitaire", "Papier jumbo, essuie-mains pliés, savons, distributeurs, gel hydro"],
  ["bur", "📎", "Fournitures de Bureau", "Papier reprographie A4/A3, stylos, classeurs, archivage, toners"],
  ["cui", "🍽", "Cuisine & Restauration", "Vaisselle, emballages alimentaires, film étirable, dégraissants"],
  ["hot", "🏨", "Hôtellerie & Riads", "Housekeeping, buanderie, linge, kits d'accueil & amenities prestige"],
  ["que", "🎨", "Quincaillerie & Peinture", "Peintures pro int/ext, enduits, colles, abrasifs, fixations"]
];

const CAT_META = {
  nett: {
    name: "Nettoyage & Entretien",
    icon: "🧴",
    tagline: "Propreté industrielle & surfaces",
    desc: "Détergents, désinfectants virucides, microfibres, chariots de ménage et javel concentrée",
    tags: ["Détergents", "Désinfectants", "Microfibres", "Javel 5L"],
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80",
    color: "#0D9488",
    gradient: "linear-gradient(135deg, rgba(13, 148, 136, 0.88), rgba(11, 25, 44, 0.94))"
  },
  hyg: {
    name: "Hygiène & Sanitaire",
    icon: "🧻",
    tagline: "Consommables sanitaires & lavage",
    desc: "Papier jumbo pro, essuie-mains pliés en Z, savons liquides 5L, distributeurs muraux",
    tags: ["Papier Jumbo", "Essuie-mains", "Savon 5L", "Gel"],
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80",
    color: "#0284C7",
    gradient: "linear-gradient(135deg, rgba(2, 132, 199, 0.88), rgba(11, 25, 44, 0.94))"
  },
  bur: {
    name: "Fournitures de Bureau",
    icon: "📎",
    tagline: "Papeterie & gestion d'entreprise",
    desc: "Papier A4 80g zéro bourrage, stylos, classeurs à levier, chemises et toners laser",
    tags: ["Papier A4 80g", "Classeurs", "Toners", "Stylos"],
    img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=80",
    color: "#4F46E5",
    gradient: "linear-gradient(135deg, rgba(79, 70, 229, 0.88), rgba(11, 25, 44, 0.94))"
  },
  cui: {
    name: "Cuisine & Restauration",
    icon: "🍽",
    tagline: "Consommables CHR & emballages",
    desc: "Film étirable pro 300m, vaisselle kraft, gobelets café, dégraissants four et plonge",
    tags: ["Film étirable 300m", "Gobelets kraft", "Dégraissants"],
    img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
    color: "#EA580C",
    gradient: "linear-gradient(135deg, rgba(234, 88, 12, 0.88), rgba(11, 25, 44, 0.94))"
  },
  hot: {
    name: "Hôtellerie & Riads",
    icon: "🏨",
    tagline: "Housekeeping & accueil prestige",
    desc: "Kits de bienvenue complets, flacons cosmétiques, savonnettes d'accueil, linge et buanderie",
    tags: ["Kits amenities", "Savonnettes hôtel", "Linge"],
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=700&q=80",
    color: "#BE185D",
    gradient: "linear-gradient(135deg, rgba(190, 24, 93, 0.88), rgba(11, 25, 44, 0.94))"
  },
  que: {
    name: "Quincaillerie & Peinture",
    icon: "🎨",
    tagline: "Rénovation & maintenance des locaux",
    desc: "Peintures mates lavables 25kg, enduits, adhésifs industriels, rouleaux et outillage pro",
    tags: ["Peinture mate 25kg", "Enduits", "Rouleaux", "Adhésifs"],
    img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=80",
    color: "#D97706",
    gradient: "linear-gradient(135deg, rgba(217, 119, 6, 0.88), rgba(11, 25, 44, 0.94))"
  }
};

// --- Icônes vectorielles sur-mesure par famille (Style Ejem) ---
const CAT_ICONS = {
  nett: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 14h16l-2 6H24l-2-6Z" fill="#16A34A"/>
    <path d="M27 10h12v4H27v-4Z" fill="#212529"/>
    <path d="M39 11h7l2 4-3 2-6-3v-3Z" fill="#16A34A"/>
    <rect x="21" y="22" width="18" height="30" rx="6" fill="#DCFCE7" stroke="#212529" stroke-width="2.2"/>
    <rect x="25" y="30" width="10" height="12" rx="2" fill="#22C55E"/>
    <circle cx="48" cy="36" r="3" fill="#22C55E"/>
    <circle cx="52" cy="44" r="2" fill="#86EFAC"/>
    <circle cx="45" cy="48" r="2.5" fill="#16A34A"/>
  </svg>`,
  hyg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="18" rx="16" ry="6" fill="#FFFFFF" stroke="#212529" stroke-width="2.2"/>
    <ellipse cx="32" cy="18" rx="5" ry="2" fill="#E5E7EB" stroke="#212529" stroke-width="1.6"/>
    <path d="M16 18v26c0 3.3 7.2 6 16 6s16-2.7 16-6V18" fill="#F0FDF4" stroke="#212529" stroke-width="2.2"/>
    <path d="M48 26h5v24c0 2-2 3-5 3" stroke="#212529" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M22 31h20M22 38h14" stroke="#22C55E" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  bur: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="14" width="28" height="36" rx="3" fill="#FFFFFF" stroke="#212529" stroke-width="2.2"/>
    <rect x="19" y="10" width="28" height="36" rx="3" fill="#DCFCE7" stroke="#212529" stroke-width="2.2"/>
    <path d="M25 20h16M25 27h16M25 34h10" stroke="#16A34A" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M45 48l7-14 4 2-7 14-5 2 1-4Z" fill="#22C55E" stroke="#212529" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,
  cui: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 26h32l-4 22H20l-4-22Z" fill="#DCFCE7" stroke="#212529" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M13 26l5-10h28l5 10" fill="#FFFFFF" stroke="#212529" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M26 16v10M38 16v10" stroke="#16A34A" stroke-width="2.2"/>
    <rect x="24" y="34" width="16" height="8" rx="2" fill="#22C55E"/>
  </svg>`,
  hot: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="24" width="14" height="26" rx="4" fill="#DCFCE7" stroke="#212529" stroke-width="2.2"/>
    <rect x="18" y="17" width="6" height="7" rx="1.5" fill="#16A34A" stroke="#212529" stroke-width="1.8"/>
    <rect x="33" y="28" width="16" height="22" rx="4" fill="#FFFFFF" stroke="#212529" stroke-width="2.2"/>
    <path d="M41 20v8M37 20h8" stroke="#212529" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="41" cy="39" r="4" fill="#22C55E"/>
    <rect x="18" y="33" width="6" height="10" rx="1.5" fill="#22C55E"/>
  </svg>`,
  que: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 26h28l-3 24H17l-3-24Z" fill="#DCFCE7" stroke="#212529" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M12 24h32" stroke="#212529" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M21 24c0-5 14-5 14 0" stroke="#16A34A" stroke-width="2.2"/>
    <rect x="34" y="12" width="18" height="9" rx="3" fill="#22C55E" stroke="#212529" stroke-width="2"/>
    <path d="M43 21v7l-5 4v6" stroke="#212529" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

const SEC_IMAGES = {
  hotel: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=500&q=80",
  resto: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80",
  cafe: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=500&q=80",
  ecole: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=500&q=80",
  admin: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80",
  clinique: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=500&q=80",
  nettoyage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80",
  industrie: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=500&q=80",
  commerce: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=500&q=80",
  entreprise: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80"
};

const PROD_IMG_FALLBACKS = {
  "GX-NET-101": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=500&q=80",
  "GX-NET-118": "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=500&q=80",
  "GX-NET-140": "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=500&q=80",
  "GX-NET-155": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80",
  "GX-HYG-201": "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?auto=format&fit=crop&w=500&q=80",
  "GX-HYG-214": "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=500&q=80",
  "GX-BUR-301": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=500&q=80",
  "GX-CUI-401": "https://images.unsplash.com/photo-1584473457406-6240486418e9?auto=format&fit=crop&w=500&q=80",
  "GX-HOT-501": "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=500&q=80",
  "GX-PEI-601": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=500&q=80",
  "GX-HYG-220": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80",
  "GX-CUI-420": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=500&q=80"
};

function getProdImg(p) {
  if (p && p.img) return p.img;
  if (p && p.r && PROD_IMG_FALLBACKS[p.r]) return PROD_IMG_FALLBACKS[p.r];
  const meta = p && p.cat ? CAT_META[p.cat] : null;
  return meta ? meta.img : "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80";
}

const CG = {
  nett: ["#DBEAFE", "#BFDBFE"],
  hyg:  ["#CCFBF1", "#99F6E4"],
  bur:  ["#EDE9FE", "#DDD6FE"],
  cui:  ["#FEF3C7", "#FDE68A"],
  hot:  ["#FCE7F3", "#FBCFE8"],
  que:  ["#FFEDD5", "#FED7AA"]
};

const SUBS = {
  nett: ["Détergent", "Désinfectant", "Microfibres", "Javel", "Chariot"],
  hyg:  ["Papier", "Essuie-mains", "Gel", "Savon"],
  bur:  ["Papier", "Toner", "Classeur"],
  cui:  ["Assiettes", "Film", "Gobelets"],
  hot:  ["Kit amenities", "Linge"],
  que:  ["Peinture", "Primaire", "Enduit", "Laque", "Vernis", "Colle", "Silicone", "Rouleaux", "Abrasif", "Vis", "Ruban"]
};

// ==========================================================================
// CATALOGUE PRODUITS DYNAMIQUE (Chargé depuis Firestore / LocalFallback)
// ==========================================================================
let P = [];

const SEC = [
  ["hotel", "🏨", "Hôtel & Résidence", ["hot", "hyg", "nett", "cui", "que"], ["Nettoyage chambres", "Produits sanitaires", "Papier jumbo", "Housekeeping", "Cuisine", "Buanderie", "Amenities"]],
  ["resto", "🍽", "Restaurant & Traiteur", ["cui", "nett", "hyg", "que"], ["Vaisselle", "Emballages", "Dégraissants four", "Hygiène HACCP"]],
  ["cafe", "☕", "Café & Salon de thé", ["cui", "hyg", "nett"], ["Gobelets & tasses", "Essuie-mains", "Sacs poubelle", "Produits plonge"]],
  ["ecole", "🏫", "Établissement Scolaire", ["hyg", "bur", "nett", "que"], ["Papier toilette", "Fournitures pédagogiques", "Désinfection", "Savons liquides"]],
  ["admin", "🏢", "Administration & Bureaux", ["bur", "hyg", "nett", "que"], ["Papier A4 / A3", "Toners compatibles", "Entretien locaux", "Sanitaires"]],
  ["clinique", "🏥", "Clinique & Cabinet Médical", ["hyg", "nett"], ["Désinfectants de surface", "Gel hydroalcoolique", "Gants & EPI", "Sacs DASRI"]],
  ["nettoyage", "🧹", "Société de Propreté", ["nett", "hyg", "que"], ["Détergents en gros volume", "Microfibres pro", "Monobrosse & raclettes", "Sacs poubelle forts"]],
  ["industrie", "🏭", "Industrie & Usine", ["nett", "hyg", "bur", "que"], ["Dégraissants mécaniques", "Essuyage industriel", "EPI & maintenance", "Peinture marquage"]],
  ["commerce", "🏪", "Commerce & Grande Surface", ["bur", "hyg", "nett", "que"], ["Papier thermique", "Étiquetage", "Entretien quotidien", "Papeterie"]],
  ["entreprise", "💼", "PME & Siège Social", ["bur", "hyg", "nett", "cui", "que"], ["Consommables bureau", "Entretien cuisine/cafétéria", "Hygiène personnel", "Peinture locaux"]]
];

const SUP = [
  ["Tunisie Hygiène SA", "Hygiène & Nettoyage", "Principal", "Tunis", "Sami B.", "30 j fin de mois", 5],
  ["Papyrus Import", "Fournitures & Papier", "Principal", "Sfax", "Leila M.", "Comptant -3%", 3],
  ["HôtelPro Supply", "Hôtellerie & Cuisine", "Secondaire", "Sousse", "Karim T.", "45 j", 7],
  ["ChimiTun", "Chimie professionnelle", "Actif", "Ben Arous", "Nour H.", "30 j", 4],
  ["PrintLine", "Consommables IT & Toners", "En attente", "Tunis", "Walid R.", "Comptant", 6]
];

const CONTACT = {
  wa: "21692941212",
  mail: "glovari.distribution@gmail.com",
  phone: "+216 92 941 212",
  address: "12 Rue de l'Industrie, Tunis, Tunisie"
};

const LOGO = "logo.png";

// Les 11 étapes de traitement d'un devis
const WF = [
  "Nouvelle demande",
  "Analyse en cours",
  "Sourcing fournisseur",
  "Devis en préparation",
  "Devis envoyé au client",
  "Accepté par le client",
  "Commande confirmée",
  "Approvisionnement",
  "Expédié",
  "Livré",
  "Facturé"
];

// --- Gestion du Panier (RFQ Cart) ---
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("gxc") || "[]");
} catch (e) {
  cart = [];
}

const saveCart = () => {
  try {
    localStorage.setItem("gxc", JSON.stringify(cart));
  } catch (e) {}
};

// Variables d'état d'interface
let sector = null;
let qs = "";
let flt = { av: "", un: "" };
let activeQuoteSub = null; // Listener en direct pour le devis

const $ = s => document.querySelector(s);
const app = $("#app");

const toast = (message, duration = 2200) => {
  const t = $("#toast");
  if (!t) return;
  t.textContent = message;
  t.style.display = "block";
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.display = "none";
  }, duration);
};

const cat = id => CATS.find(c => c[0] === id) || CATS[0];

function add(ref, btnEl) {
  const p = P.find(x => x.r === ref);
  if (!p) return;
  const existing = cart.find(x => x.r === ref);
  if (existing) {
    existing.q += 10;
  } else {
    cart.push({ r: ref, n: p.n, c: p.c, q: 10, m: "", img: getProdImg(p) });
  }
  saveCart();
  toast(`✅ « ${p.n} » ajouté au devis (${cart.length} référence${cart.length > 1 ? 's' : ''})`);
  updPill();

  if (btnEl) {
    const origHtml = btnEl.innerHTML;
    btnEl.innerHTML = `<span>✓ Ajouté !</span>`;
    btnEl.classList.add("added-pulse");
    setTimeout(() => {
      btnEl.innerHTML = origHtml;
      btnEl.classList.remove("added-pulse");
    }, 1200);
  }
}

function updPill() {
  const b2 = $("#b2");
  const countBadge = $("#cart-badge");
  const bnBadge = $("#bn-badge");
  const count = cart.length;

  if (countBadge) {
    if (count > 0) {
      countBadge.style.display = "inline-flex";
      countBadge.textContent = count;
      countBadge.classList.remove("bump");
      void countBadge.offsetWidth;
      countBadge.classList.add("bump");
    } else {
      countBadge.style.display = "none";
    }
  }

  if (bnBadge) {
    if (count > 0) {
      bnBadge.style.display = "inline-block";
      bnBadge.textContent = count;
    } else {
      bnBadge.style.display = "none";
    }
  }

  if (b2) {
    const span = b2.querySelector("span");
    if (span) {
      span.textContent = `📋 Mon devis` + (count ? ` (${count})` : "");
    } else {
      b2.textContent = `📋 Mon devis` + (count ? ` (${count})` : "");
    }
  }
}

function prodCard(p) {
  const c = cat(p.cat);
  const imgUrl = getProdImg(p);
  const isAvailable = (p.av || "").startsWith("En stock") || (p.av || "").includes("stock");
  const br = qs && (p.b || "").toLowerCase().includes(qs.toLowerCase());

  return `
    <div class="c pc" data-cat="${p.cat}">
      <div class="pc-img-wrap">
        <img src="${imgUrl}" alt="${p.n}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80'">
        <div class="pc-badge-row">
          <span class="pc-badge ${isAvailable ? 'in-stock' : 'on-order'}">
            ${isAvailable ? '● En stock' : '⏱ Sur commande'}
          </span>
          <span class="pc-cat-badge">${c[1]} ${c[2]}</span>
        </div>
      </div>

      <div class="pc-body">
        <div class="pc-ref-row">
          <span class="pc-ref">Réf. <b>${p.r}</b></span>
          ${p.b ? `<span class="pc-brand">${p.b}</span>` : ""}
        </div>

        <h3 class="pc-title" title="${p.n}">${p.n}</h3>

        <div class="pc-pkg">
          <span>📦 ${p.c || "Conditionnement standard"}</span>
        </div>

        <p class="pc-desc">${p.d || ""}</p>
      </div>

      <div class="pc-footer">
        <div class="pc-price-box">
          <span class="pc-price-label">Tarif B2B</span>
          <span class="pc-price-value">Sur devis groupé</span>
        </div>
        <button class="btn p s btn-add-cart" onclick="add('${p.r}', this)">
          <span>+ Ajouter</span>
        </button>
      </div>
    </div>
  `;
}

function stp(a, cur) {
  return `
    <div class="stp">
      ${a.map((s, i) => {
        let cls = "";
        if (i < cur) cls = "d";
        else if (i === cur) cls = "active";
        return `<span class="${cls}">${i < cur ? "✓ " : ""}${s}</span>`;
      }).join("")}
    </div>
  `;
}

// ==========================================================================
// Moteur de Routage (SPA)
// ==========================================================================
const R = {};

/* --- Carrousel Multi-Vignettes Verticales (Style Ejem Section 7) --- */
const HERO_STRIP_SETS = [
  [
    { tag: "Nettoyage Pro", title: "Détergents & Désinfectants", href: "#/produits/nett", img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80" },
    { tag: "Hygiène Sanitaire", title: "Papier Jumbo & Savons", href: "#/produits/hyg", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80" },
    { tag: "Cuisine & CHR", title: "Emballages & Films Pro", href: "#/produits/cui", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80" },
    { tag: "Bureautique", title: "Papeterie & Papier A4", href: "#/produits/bur", img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80" },
    { tag: "Hôtellerie", title: "Kits d'Accueil & Prestige", href: "#/produits/hot", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=600&q=80" }
  ],
  [
    { tag: "Quincaillerie", title: "Peintures & Rénovation", href: "#/produits/que", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80" },
    { tag: "Logistique B2B", title: "Stock Permanent Tunis", href: "#/produits", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" },
    { tag: "Restauration", title: "Gobelets & Vaisselle", href: "#/secteur/resto", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" },
    { tag: "Cliniques & Santé", title: "Normes Virucides EN", href: "#/secteur/clinique", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80" },
    { tag: "Sourcing Express", title: "Devis Groupé sous 2h", href: "#/demande", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" }
  ]
];

let heroSlideIdx = 0;
let heroSlideTimer = null;

window.setHeroSlide = (idx, resetTimer = false) => {
  heroSlideIdx = (idx + HERO_STRIP_SETS.length) % HERO_STRIP_SETS.length;
  const track = document.querySelector(".ej-strip-track");
  if (track) {
    const dirSign = document.documentElement.dir === "rtl" ? 1 : -1;
    track.style.transform = `translateX(${dirSign * heroSlideIdx * 100}%)`;
  }
  if (resetTimer) startHeroCarousel();
};

function startHeroCarousel() {
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    const wrap = document.querySelector(".ej-strip-wrap");
    if (!wrap) {
      clearInterval(heroSlideTimer);
      return;
    }
    if (!wrap.matches(":hover")) {
      window.setHeroSlide(heroSlideIdx + 1);
    }
  }, 5500);
}

/* --- Page d'Accueil (Très proche de ejem-emballages.tn) --- */
R["/"] = () => {
  setTimeout(startHeroCarousel, 50);

  return `
    <!-- 1. Carrousel Multi-Vignettes Verticales (Slide horizontal fluide) -->
    <section class="ej-strip-section">
      <div class="w">
        <div class="ej-strip-wrap">
          <div class="ej-strip-viewport">
            <div class="ej-strip-track" style="transform: translateX(${(document.documentElement.dir === 'rtl' ? 1 : -1) * heroSlideIdx * 100}%);">
              ${HERO_STRIP_SETS.map((set, i) => `
                <div class="ej-strip-slide">
                  ${set.map(card => `
                    <a class="ej-strip-card" href="${card.href}">
                      <img src="${card.img}" alt="${card.title}" loading="${i === 0 ? 'eager' : 'lazy'}">
                      <div class="ej-strip-overlay">
                        <span class="ej-strip-tag">${card.tag}</span>
                        <h2 class="ej-strip-title">${card.title}</h2>
                      </div>
                    </a>
                  `).join("")}
                </div>
              `).join("")}
            </div>
          </div>

          <button type="button" class="ej-strip-arrow prev" onclick="setHeroSlide(heroSlideIdx - 1, true)" aria-label="Précédent">‹</button>
          <button type="button" class="ej-strip-arrow next" onclick="setHeroSlide(heroSlideIdx + 1, true)" aria-label="Suivant">›</button>
        </div>
      </div>
    </section>

    <!-- 2. Titre Centré + 6 Cercles Catégories (Exactement comme Ejem) -->
    <section class="ej-cats-section w">
      <h1 class="ej-main-h1">Importateur et distributeur B2B multi-catégories en Tunisie</h1>

      <div class="ej-cat-row">
        ${CATS.map(c => {
          const meta = CAT_META[c[0]] || {};
          return `
            <a class="ej-cat-item" href="#/produits/${c[0]}" onclick="qs=''">
              <div class="ej-cat-circle">
                ${CAT_ICONS[c[0]] || `<img src="${meta.img || ''}" alt="${c[2]}" loading="lazy">`}
              </div>
              <h3 class="ej-cat-title">${c[2]}</h3>
              <p class="ej-cat-sub">${meta.tagline || c[3]}</p>
            </a>
          `;
        }).join("")}
      </div>
    </section>

    <!-- 3. Grille Bento / Masonry Stats & Ambition (Couleurs & Proportions Ejem) -->
    <section class="ej-bento-section w">
      <div class="ej-bento-grid">
        <div class="ej-bento-card ej-bento-slate ej-bento-ambition">
          <h3 style="margin:0 0 8px; font-size:20px; color:var(--tx-dark);"><em>Notre ambition</em></h3>
          <p class="ej-stat-label"><em>faire de l’exigence un standard, et de l’excellence une habitude.</em></p>
        </div>

        <div class="ej-bento-card ej-bento-gray ej-bento-stat1">
          <div class="ej-stat-big">98%</div>
          <p class="ej-stat-label">des livraisons respectent la date annoncée</p>
        </div>

        <div class="ej-bento-photo ej-bento-img1">
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80" alt="Entrepôt logistique GLovari" loading="lazy">
        </div>

        <div class="ej-bento-card ej-bento-green ej-bento-zero">
          <div class="ej-stat-big" style="font-size:32px; letter-spacing:0.5px;">ZERO</div>
          <p class="ej-stat-label">compromis sur la qualité et l'hygiène</p>
        </div>

        <div class="ej-bento-card ej-bento-dark ej-bento-stock">
          <div class="ej-stat-big">+500</div>
          <p class="ej-stat-label">Références en <b>STOCK</b></p>
        </div>
      </div>
    </section>

    <!-- 4. Produits Phares & Best-Sellers -->
    <section class="sec w" style="padding-top:10px;">
      <div class="sec-header">
        <div>
          <h2><span class="ej-underline-title">Produits Phares</span></h2>
          <p class="sub">Sélection de consommables professionnels disponibles sur devis groupé.</p>
        </div>
        <a class="btn s" href="#/produits">Tout le catalogue →</a>
      </div>

      <div class="g">
        ${P.slice(0, 8).map(prodCard).join("")}
      </div>
    </section>

    <!-- 5. Masonry 3 Blocs : Sourcing, Liste & Express (Exactement comme Ejem Sec 10) -->
    <section class="ej-masonry2-section w">
      <div class="ej-masonry2-grid">
        <div class="ej-m2-photo">
          <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80" alt="Import de liste d'achat B2B" loading="lazy">
        </div>

        <div class="ej-m2-card ej-m2-light">
          <span style="font-size:17px; font-weight:800; color:var(--pr); margin-bottom:6px;">Centralisez vos achats</span>
          <strong style="font-size:14px; color:var(--tx-dark); margin-bottom:10px;">À PARTIR DE 1 DEMANDE</strong>
          <p style="font-size:13px; color:var(--mu); margin:0 0 18px; line-height:1.5;">
            Importez votre fichier Excel, PDF ou photo de bon de commande pour obtenir un devis groupé négocié.
          </p>
          <div>
            <a class="btn p s" href="#/import">Importer ma liste</a>
          </div>
        </div>

        <div class="ej-m2-card ej-m2-dark">
          <span style="font-size:17px; font-weight:800; color:#86EFAC; margin-bottom:6px;">Soyez rapide</span>
          <strong style="font-size:14px; color:#FFFFFF; margin-bottom:10px;">DEVIS CHIFFRÉ SOUS 2H</strong>
          <p style="font-size:13px; color:#D1D5DB; margin:0 0 18px; line-height:1.5;">
            Un conseiller dédié négocie vos tarifs directs usines et assure votre suivi sur WhatsApp au <b>+216 92 941 212</b>.
          </p>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <a class="btn p s" href="#/demande">Mon devis</a>
            <a class="btn wa s" target="_blank" rel="noopener" href="https://wa.me/21692941212">💬 WhatsApp</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Nos Secteurs Clients (Style Nos Clients Ejem) -->
    <section class="sec w" style="padding-top:10px; text-align:center;">
      <h2 style="margin-bottom:24px;"><span class="ej-underline-title">Nos secteurs clients</span></h2>

      <div class="sec-grid-visual" style="text-align:left;">
        ${SEC.slice(0, 5).map(s => `
          <a class="sec-card-visual" href="#/secteur/${s[0]}">
            <div class="sec-img-wrap">
              <img src="${SEC_IMAGES[s[0]] || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'}" alt="${s[2]}" loading="lazy">
            </div>
            <div class="sec-card-body">
              <div class="sec-card-title">${s[1]} ${s[2]}</div>
              <span class="sec-card-link">Voir les produits →</span>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
};

/* --- Catalogue Produits --- */
R["/produits"] = (a) => {
  const f = a[0];
  let l = P.filter(p => 
    (!f || p.cat === f) &&
    (!qs || (p.n + p.r + (p.b||"")).toLowerCase().includes(qs.toLowerCase())) &&
    (!flt.av || (flt.av === "s" ? (p.av||"").startsWith("En") : (p.av||"").startsWith("Sur"))) &&
    (!flt.un || (p.c||"").toLowerCase().includes(flt.un))
  );

  const ch = (lab, on, fn) => `<button class="btn s ${on ? "on" : ""}" onclick="${fn}">${lab}</button>`;

  return `
    <section class="sec w">
      <h2>Catalogue professionnel</h2>
      <p class="sub">Cherchez un besoin, pas une marque. Prix négociés sur mesure et livraison en gros volume.</p>
      
      <form class="sr" style="margin: 0 0 16px; max-width: none;" onsubmit="event.preventDefault(); qs = this.q.value; go()">
        <input name="q" value="${qs}" placeholder="Rechercher par besoin : papier toilette, peinture, javel, toner…">
        <button class="btn p">🔎 Rechercher</button>
      </form>

      <div class="cr">
        ${ch("Tout le catalogue", !f, "qs=''; location.hash='/produits'")}
        ${CATS.map(c => ch(c[1] + " " + c[2], f === c[0], `qs=''; location.hash='/produits/${c[0]}'`)).join("")}
      </div>

      ${f ? `
        <div class="cr">
          <span class="mu s13">Sous-familles :</span>
          ${(SUBS[f] || []).map(x => ch(x, qs === x, `qs = (qs === '${x}') ? '' : '${x}'; go()`)).join("")}
        </div>
      ` : ""}

      <div class="cr">
        <span class="mu s13">Filtres de stock :</span>
        ${ch("Tous", !flt.av, "flt.av=''; go()")}
        ${ch("En stock", flt.av === "s", "flt.av='s'; go()")}
        ${ch("Sur commande", flt.av === "c", "flt.av='c'; go()")}
        <span class="mu s13">·</span>
        <span class="mu s13">Conditionnement :</span>
        ${ch("Tous", !flt.un, "flt.un=''; go()")}
        ${ch("Carton", flt.un === "carton", "flt.un = (flt.un==='carton') ? '' : 'carton'; go()")}
        ${ch("Unité / Bidon", flt.un === "unité", "flt.un = (flt.un==='unité') ? '' : 'unité'; go()")}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin: 16px 0 10px;">
        <p class="mu s13"><b>${l.length}</b> produit(s) trouvé(s)</p>
        ${(qs || flt.av || flt.un) ? `<button class="btn s" onclick="qs=''; flt.av=''; flt.un=''; go()">Réinitialiser les filtres</button>` : ""}
      </div>

      <div class="g">
        ${l.map(prodCard).join("") || `
          <div class="c" style="grid-column: 1 / -1; text-align:center; padding: 40px 20px;">
            <p class="mu">Aucun produit ne correspond exactement à votre recherche « <b>${qs}</b> ».</p>
            <a href="#/introuvable" class="btn p" style="margin-top:10px;">Demander ce produit spécifique à notre équipe de sourcing</a>
          </div>
        `}
      </div>
    </section>
  `;
};

/* --- Solutions par Secteur --- */
R["/secteur"] = (a) => {
  const s = SEC.find(x => x[0] === a[0]) || SEC[0];
  sector = s[2];
  const l = P.filter(p => s[3].includes(p.cat));
  const secImg = SEC_IMAGES[s[0]] || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80";

  return `
    <section class="hero" style="padding: 44px 0 52px;">
      <div class="w">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
          <a href="#/solutions" class="btn s">← Tous les secteurs</a>
          <span class="t pr">${s[1]} ${s[2]}</span>
        </div>
        <h1>Solutions approvisionnement pour ${s[2].toLowerCase()}</h1>
        <p>Les consommables et matériels récurrents les plus commandés pour votre activité en Tunisie, centralisés en un devis unique.</p>
      </div>
    </section>

    <section class="sec w">
      <div class="sec-header">
        <div>
          <h3>Besoins récurrents clés dans votre secteur</h3>
          <div class="row" style="margin: 8px 0 0;">
            ${s[4].map(x => `<span class="t pr" style="font-size:13px; padding:6px 14px;">${x}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="sec-header" style="margin-top:20px;">
        <div>
          <h3>Produits suggérés pour ${s[2]}</h3>
          <p class="sub">Sélection directe pour vos locaux. Cliquez pour ajouter à votre demande de devis.</p>
        </div>
      </div>

      <div class="g">
        ${l.map(prodCard).join("")}
      </div>

      <div style="margin-top: 36px; text-align:center;">
        <a class="btn btn-hero-cta" href="#/demande">Consulter ma demande de devis (${cart.length} ligne${cart.length > 1 ? 's' : ''}) →</a>
      </div>
    </section>
  `;
};

R["/solutions"] = () => `
  <section class="sec w">
    <div class="sec-header">
      <div>
        <h2>Solutions d'Approvisionnement par Métier</h2>
        <p class="sub">Choisissez votre domaine d'activité pour découvrir nos paniers types et nos consommables certifiés adaptés à vos contraintes.</p>
      </div>
    </div>
    <div class="sec-grid-visual" style="grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px;">
      ${SEC.map(s => `
        <a class="sec-card-visual" href="#/secteur/${s[0]}">
          <div class="sec-img-wrap" style="height: 140px;">
            <img src="${SEC_IMAGES[s[0]] || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80'}" alt="${s[2]}" loading="lazy">
          </div>
          <div class="sec-card-body">
            <div class="sec-card-title" style="font-size: 16px;">${s[1]} ${s[2]}</div>
            <div class="mu s12" style="margin-bottom: 10px;">${s[4].slice(0, 3).join(" · ")}</div>
            <span class="sec-card-link">Voir les produits adaptés →</span>
          </div>
        </a>
      `).join("")}
    </div>
  </section>
`;

/* --- Page de Demande de Devis (Panier) --- */
R["/demande"] = () => {
  return `
    <section class="sec w">
      <div class="sec-header">
        <div>
          <h2>Ma demande de devis B2B</h2>
          <p class="sub">${sector ? `Secteur ciblé : <b>${sector}</b> · ` : ""}Demande 100% gratuite et sans engagement — aucun compte obligatoire.</p>
        </div>
        ${cart.length ? `<a href="#/produits" class="btn s">+ Ajouter d'autres références</a>` : ""}
      </div>

      ${cart.length ? `
        <div class="c sc" style="margin-bottom: 24px;">
          <table>
            <thead>
              <tr>
                <th>Produit</th>
                <th>Réf.</th>
                <th style="text-align:center;">Quantité</th>
                <th>Conditionnement</th>
                <th>Commentaire / Spécification</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${cart.map((i, k) => `
                <tr>
                  <td>
                    <div style="display:flex; align-items:center; gap:12px;">
                      <img src="${i.img || getProdImg(i)}" alt="${i.n}" style="width:48px; height:48px; object-fit:cover; border-radius:8px; border:1px solid var(--bd);" onerror="this.style.display='none'">
                      <div>
                        <b>${i.n}</b>
                      </div>
                    </div>
                  </td>
                  <td class="mu">${i.r}</td>
                  <td>
                    <input type="number" min="1" value="${i.q}" onchange="cart[${k}].q = Math.max(1, +this.value); saveCart(); updPill()">
                  </td>
                  <td>${i.c || "—"}</td>
                  <td>
                    <input value="${i.m || ""}" onchange="cart[${k}].m = this.value; saveCart()" placeholder="Ex: Marque souhaitée, fréquence...">
                  </td>
                  <td>
                    <button class="btn s" title="Supprimer la ligne" onclick="cart.splice(${k}, 1); saveCart(); updPill(); go()">✕</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `
        <div class="c" style="text-align:center; padding: 50px 20px;">
          <div style="font-size: 48px; margin-bottom: 12px;">📋</div>
          <b style="font-size: 18px;">Votre demande de devis est vide.</b>
          <p class="mu" style="max-width: 500px; margin: 8px auto 20px;">
            Parcourez notre catalogue pour ajouter vos consommables habituels ou transmettez-nous directement votre liste d'achats.
          </p>
          <div class="row" style="justify-content:center; gap: 12px;">
            <a href="#/produits" class="btn btn-hero-cta">Explorer le catalogue</a>
            <a href="#/import" class="btn">Importer une liste Excel / PDF</a>
            <a href="https://wa.me/21692941212" target="_blank" rel="noopener" class="btn wa">💬 Devis par WhatsApp</a>
          </div>
        </div>
      `}

      <div class="g g2" style="margin-top: 20px;">
        <div class="c f">
          <b>Informations de livraison en Tunisie</b>
          <div>
            <label for="dl">Délai souhaité</label>
            <select id="dl">
              <option value="Standard (5-7 j)">Standard (5 à 7 jours)</option>
              <option value="Urgent (48-72 h)">Urgent (48 à 72 h)</option>
              <option value="Approvisionnement planifié">Approvisionnement planifié (mensuel)</option>
            </select>
          </div>
          <div>
            <label for="gv">Gouvernorat de livraison</label>
            <select id="gv">
              <option value="Tunis">Tunis (Grand Tunis)</option>
              <option value="Ariana">Ariana</option>
              <option value="Ben Arous">Ben Arous</option>
              <option value="Manouba">Manouba</option>
              <option value="Nabeul">Nabeul / Cap Bon</option>
              <option value="Sousse">Sousse / Sahel</option>
              <option value="Monastir">Monastir</option>
              <option value="Sfax">Sfax</option>
              <option value="Bizerte">Bizerte</option>
              <option value="Autre gouvernorat">Autre gouvernorat</option>
            </select>
          </div>
        </div>

        <div class="c f">
          <b>Votre entreprise</b>
          <div>
            <label for="co">Raison sociale / Société *</label>
            <input id="co" placeholder="Ex: Hôtel Les Jasmins, Clinique El Manar...">
          </div>
          <div>
            <label for="ct">Contact responsable (Email / Téléphone) *</label>
            <input id="ct" placeholder="Ex: Mohamed K. · 98 000 000 · contact@societe.tn">
          </div>
        </div>
      </div>

      <div style="margin-top: 24px; display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
        <button class="btn p" id="btn-submit-quote" onclick="submitQuote()" ${!cart.length ? "disabled" : ""}>
          🚀 Envoyer ma demande de devis (${cart.length} ligne${cart.length > 1 ? 's' : ''})
        </button>
        <a class="btn" href="#/produits">+ Ajouter d'autres produits</a>
      </div>
    </section>
  `;
};

async function submitQuote() {
  if (!cart.length) {
    return toast("⚠️ Veuillez ajouter au moins un produit à votre demande");
  }

  const co = $("#co")?.value.trim();
  const ct = $("#ct")?.value.trim();
  const dl = $("#dl")?.value || "Standard (5-7 j)";
  const gv = $("#gv")?.value || "Tunis";

  if (!co || !ct) {
    return toast("⚠️ Veuillez renseigner le nom de votre société et un contact");
  }

  const submitBtn = $("#btn-submit-quote");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = "⏳ Enregistrement du devis...";
  }

  const ref = "DV-2026-" + Math.floor(1000 + Math.random() * 9000);
  const quoteData = {
    ref,
    co,
    ct,
    dl,
    gv,
    lines: JSON.parse(JSON.stringify(cart)),
    st: 0 // 0 = "Nouvelle demande"
  };

  try {
    await window.GLovariDB.submitQuote(quoteData);
    
    cart = [];
    saveCart();
    updPill();

    toast(`✅ Devis ${ref} enregistré !`);
    location.hash = `/suivi/${ref}`;
  } catch (err) {
    console.error("Erreur soumission devis:", err);
    toast("❌ Erreur lors de l'envoi de la demande. Veuillez réessayer.");
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = "🚀 Envoyer ma demande de devis";
    }
  }
}

/* --- Page de Suivi en Direct --- */
R["/suivi"] = (a) => {
  const targetRef = a[0];

  if (!targetRef) {
    const localQuotes = (typeof getLocalQuotes === "function") ? getLocalQuotes() : [];
    return `
      <section class="sec w">
        <h2>Suivi de demande de devis en direct</h2>
        <p class="sub">Consultez en temps réel l'avancement de votre approvisionnement et vos devis chiffrés.</p>
        
        <div class="c" style="max-width: 600px; margin-bottom: 24px;">
          <b>Rechercher un devis par sa référence</b>
          <form class="sr" style="margin-top: 12px; box-shadow:none; border-color:var(--bd);" onsubmit="event.preventDefault(); const val=this.ref.value.trim(); if(val) location.hash='/suivi/'+val;">
            <input name="ref" placeholder="Exemple : DV-2026-412" required>
            <button class="btn p">Suivre</button>
          </form>
        </div>

        ${localQuotes.length ? `
          <div class="c">
            <b>Vos demandes récentes sur cet appareil :</b>
            <div style="margin-top: 12px;">
              ${localQuotes.map(q => `
                <div style="display:flex; justify-content:space-between; align-items:center; padding: 10px 0; border-bottom: 1px solid var(--bd);">
                  <div>
                    <b><a href="#/suivi/${q.ref}" style="color:var(--pr);">${q.ref}</a></b> — ${q.co}
                    <div class="mu s12">${q.lines?.length || 0} produit(s) · ${q.gv} · ${new Date(q.createdAt || Date.now()).toLocaleDateString('fr-TN')}</div>
                  </div>
                  <div>
                    <span class="t ${q.st >= 4 ? 'ok' : 'or'}">${WF[q.st] || WF[0]}</span>
                    <a href="#/suivi/${q.ref}" class="btn s" style="margin-left: 8px;">Voir →</a>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </section>
    `;
  }

  setTimeout(() => loadLiveQuote(targetRef), 10);

  return `
    <section class="sec w">
      <div id="live-quote-container">
        <div class="c" style="text-align:center; padding: 40px 20px;">
          <div class="ic">📡</div>
          <b>Connexion aux serveurs GLovari en cours...</b>
          <p class="mu">Récupération des données en temps réel pour le devis <b>${targetRef}</b></p>
        </div>
      </div>
    </section>
  `;
};

function loadLiveQuote(refId) {
  const container = $("#live-quote-container");
  if (!container) return;

  if (typeof activeQuoteSub === "function") {
    activeQuoteSub();
    activeQuoteSub = null;
  }

  activeQuoteSub = window.GLovariDB.subscribeQuote(refId, (quote) => {
    if (!quote) {
      container.innerHTML = `
        <div class="c" style="text-align:center; padding: 40px 20px;">
          <div class="ic">❓</div>
          <b>Devis non trouvé</b>
          <p class="mu">Aucune demande ne correspond à la référence « <b>${refId}</b> ».</p>
          <div class="row" style="justify-content:center; margin-top:14px;">
            <a href="#/suivi" class="btn">Rechercher un autre numéro</a>
            <a href="#/demande" class="btn p">Créer une nouvelle demande</a>
          </div>
        </div>
      `;
      return;
    }
    renderLiveQuoteView(container, quote);
  }, (err) => {
    container.innerHTML = `<div class="c"><b>Erreur de connexion</b></div>`;
  });
}

function renderLiveQuoteView(container, Q) {
  const currentStep = Q.st ?? 0;
  const isFirestore = window.GLovariDB?.isFirestoreActive();

  const waMsg = encodeURIComponent(`Bonjour GLovari X Distribution,\nJe souhaite suivre ma demande de devis ${Q.ref} pour la société ${Q.co}.`);
  const waUrl = `https://wa.me/${CONTACT.wa}?text=${waMsg}`;

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0 0 4px;">Demande ${Q.ref}</h2>
        <span class="mu s13">Client : <b>${Q.co}</b> · ${Q.gv} · Délai : ${Q.dl}</span>
      </div>
      <div>
        ${isFirestore ? `<span class="status-badge-live">🟢 Synchronisation Firestore Active</span>` : `<span class="t pr">⚡ Stockage Local Connecté</span>`}
      </div>
    </div>

    <div class="c" style="margin-bottom: 20px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <b>Statut actuel du traitement :</b>
        <span class="t ${currentStep >= 5 ? 'ok' : 'or'}" style="font-size:13px; padding:6px 14px;">
          Étape ${currentStep + 1} / 11 : ${WF[currentStep]}
        </span>
      </div>
      <div style="margin-top: 14px;">
        ${stp(WF, currentStep)}
      </div>
      <div style="margin-top: 18px; padding-top: 14px; border-top:1px solid var(--bd);" class="row">
        <a class="btn p wa" target="_blank" rel="noopener" href="${waUrl}">💬 Discuter sur WhatsApp</a>
        <a class="btn" href="#/devis/${Q.ref}">📄 Voir la version chiffrée</a>
      </div>
    </div>

    <div class="c" style="margin-bottom: 20px;">
      <b>Détail des produits demandés</b>
      <div class="sc" style="margin-top: 10px;">
        <table>
          <thead>
            <tr><th>Produit</th><th>Référence</th><th>Quantité</th><th>Conditionnement</th><th>Note client</th></tr>
          </thead>
          <tbody>
            ${(Q.lines || []).map(l => `
              <tr>
                <td><b>${l.n}</b></td><td class="mu">${l.r}</td><td><b>${l.q}</b></td><td>${l.c || "—"}</td><td class="mu">${l.m || "—"}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

  `;
}

async function simulateStatusChange(refId, newIndex) {
  if (newIndex >= 0 && newIndex < WF.length) {
    await window.GLovariDB.updateQuoteStatus(refId, newIndex);
    toast(`Statut passé à : « ${WF[newIndex]} »`);
  }
}

/* --- Devis Chiffré --- */
const sp = l => (l.cost + l.tr) * (1 + l.mg / 100);

R["/devis"] = async (a) => {
  const ref = a[0];
  let quote = null;
  if (ref) quote = await window.GLovariDB.getQuote(ref);

  const rawLines = quote?.lines || [];

  const ls = rawLines.map((l, i) => {
    const p = P.find(x => x.r === l.r);
    l.cost = l.cost ?? (p?.cost || 50);
    l.tr = l.tr ?? (p?.tr || 2);
    l.mg = l.mg ?? (p?.mg || 18);
    return l;
  });

  const ht = ls.reduce((s, l) => s + sp(l) * l.q, 0);
  const tva = ht * 0.19; 
  const ttc = ht + tva;

  return `
    <section class="sec w">
      <div class="c">
        <div class="row" style="justify-content: space-between; margin: 0; align-items:flex-start;">
          <div>
            <b style="font-size: 20px; color:var(--nv);">GLovari X Distribution</b>
            <div class="mu s13">
              12 Rue de l'Industrie, Tunis · MF 1234567/A<br>
              glovari.distribution@gmail.com · +216 92 941 212
            </div>
          </div>
          <div style="text-align: right;">
            <b style="font-size: 18px; color:var(--pr);">${quote ? quote.ref : "DV-2026-TEST"}</b>
            <div class="mu s13">Date : ${new Date().toLocaleDateString('fr-TN')} · Validité : 15 jours</div>
          </div>
        </div>

        <div style="margin: 20px 0; padding: 12px; background:var(--bg); border-radius:10px;">
          <b>Destinataire :</b> ${quote ? quote.co : "Client"}<br>
          <span class="mu s13">Contact : ${quote ? quote.ct : "—"}</span>
        </div>

        <div class="sc">
          <table>
            <thead>
              <tr><th>Désignation</th><th style="text-align:center;">Qté</th><th style="text-align:right;">Prix Unit. HT</th><th style="text-align:right;">Total HT</th></tr>
            </thead>
            <tbody>
              ${ls.map(l => `
                <tr>
                  <td><b>${l.n}</b><br><span class="mu s12">Réf. ${l.r}</span></td>
                  <td style="text-align:center;">${l.q}</td>
                  <td style="text-align:right;">${sp(l).toFixed(3)} DT</td>
                  <td style="text-align:right;"><b>${(sp(l) * l.q).toFixed(3)} DT</b></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div style="text-align: right; margin-top: 20px;">
          <p class="s13" style="margin: 4px 0;">Total Brut HT : <b>${ht.toFixed(3)} DT</b></p>
          <p class="s13" style="margin: 4px 0;">TVA (19%) : <b>${tva.toFixed(3)} DT</b></p>
          <p class="kp" style="color:var(--pr); margin: 8px 0;">${ttc.toFixed(3)} DT TTC</p>
        </div>

        <div class="row" style="margin-top: 20px;">
          <button class="btn p" onclick="acceptQuote('${quote ? quote.ref : ""}')">✅ Valider et accepter le devis</button>
          <button class="btn" onclick="window.print()">🖨 Imprimer PDF</button>
          ${quote ? `<a class="btn" href="#/suivi/${quote.ref}">← Retour au suivi</a>` : ""}
        </div>
      </div>
    </section>
  `;
};

window.acceptQuote = async (refId) => {
  if (refId) {
    await window.GLovariDB.updateQuoteStatus(refId, 5); 
    toast("Devis accepté ! Commande confirmée.");
    location.hash = `/suivi/${refId}`;
  }
};

/* --- Import & Demandes Spécifiques --- */
R["/import"] = () => `
  <section class="sec w">
    <h2>Importer votre liste</h2>
    <div class="g g2">
      <div class="c f">
        <b>Importer un fichier (Excel, PDF, image)</b>
        <input type="file" style="margin-top: 12px;" onchange="toast('Fichier prêt')">
        <button class="btn d" onclick="toast('Envoyé à notre équipe')">Envoyer</button>
      </div>
    </div>
  </section>
`;

R["/introuvable"] = () => `
  <section class="sec w">
    <h2>Besoin d'un produit spécifique ?</h2>
    <div class="c f" style="max-width: 600px;">
      <input placeholder="Désignation exacte du produit">
      <input type="number" placeholder="Quantité">
      <button class="btn p" onclick="toast('Demande transmise !'); location.hash='/'">Lancer la recherche</button>
    </div>
  </section>
`;

/* --- Espace Administrateur & CRUD Produits --- */
const AM = [
  ["dash", "Dashboard"],
  ["demandes", "Demandes reçues"],
  ["produits", "Catalogue Produits"],
  ["fournisseurs", "Fournisseurs"]
];

window.saveProductFromForm = async (id) => {
  const payload = {
    ...(window._tempProduct || {}),
    r: document.getElementById('f_r').value,
    n: document.getElementById('f_n').value,
    cat: document.getElementById('f_cat').value,
    b: document.getElementById('f_b').value,
    c: document.getElementById('f_c').value,
    av: document.getElementById('f_av').value,
    cost: parseFloat(document.getElementById('f_cost').value) || 0,
    d: document.getElementById('f_d').value
  };
  
  if (id) {
    await window.GLovariDB.updateProduct(id, payload);
    toast("Produit mis à jour");
  } else {
    await window.GLovariDB.addProduct(payload);
    toast("Produit ajouté");
  }
  
  P = await window.GLovariDB.getProducts();
  location.hash = "/admin/produits";
};

window.deleteProduct = async (id) => {
  if (confirm("Supprimer ce produit du catalogue ?")) {
    await window.GLovariDB.deleteProduct(id);
    toast("Produit supprimé");
    P = await window.GLovariDB.getProducts();
    go();
  }
};

R["/admin"] = async (a) => {
  const tab = a[0] || "dash";
  let bodyContent = "";

  const allQuotes = await window.GLovariDB.getAllQuotes(20);

  if (tab === "dash") {
    bodyContent = `
      <h2>Tableau de bord</h2>
      <div class="g">
        <div class="c"><div class="kp">${allQuotes.length}</div><span class="mu">Demandes</span></div>
        <div class="c"><div class="kp">${P.length}</div><span class="mu">Produits au catalogue</span></div>
      </div>
    `;
  } else if (tab === "produits") {
    bodyContent = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h2>Catalogue Produits B2B</h2>
        <a class="btn p s" href="#/admin/produit-edit">+ Ajouter un produit</a>
      </div>
      <div class="c sc" style="margin-top:10px;">
        <table>
          <thead>
            <tr><th>Réf</th><th>Nom</th><th>Catégorie</th><th>Cond.</th><th>Achat HT</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${P.map(p => `
              <tr>
                <td><b>${p.r}</b></td>
                <td>${p.n}</td>
                <td>${p.cat}</td>
                <td>${p.c}</td>
                <td>${p.cost} DT</td>
                <td>
                  <a class="btn s" href="#/admin/produit-edit/${p.id}">Éditer</a>
                  <button class="btn s" onclick="deleteProduct('${p.id}')">✕</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  } else if (tab === "demandes") {
    bodyContent = `
      <h2>Toutes les demandes</h2>
      <div class="c sc">
        <table>
          <thead><tr><th>Réf</th><th>Client</th><th>Lignes</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            ${allQuotes.map(q => `
              <tr>
                <td><b>${q.ref}</b></td><td>${q.co}</td><td>${q.lines?.length || 0}</td>
                <td><span class="t ${q.st >= 4 ? 'ok' : 'or'}">${WF[q.st] || WF[0]}</span></td>
                <td><a class="btn s" href="#/suivi/${q.ref}">Suivi</a> <a class="btn s p" href="#/devis/${q.ref}">Devis</a></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  } else if (tab === "produit-edit") {
    const pid = a[1];
    const p = pid ? P.find(x => x.id === pid) : { r: "GX-", cat: "nett", av: "Sur commande", cost: 0, tr: 2, mg: 18 };
    window._tempProduct = p;

    bodyContent = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h2>${pid ? "Éditer le produit" : "Nouveau produit"}</h2>
        <a class="btn s" href="#/admin/produits">← Retour au catalogue</a>
      </div>
      <form class="c f" style="margin-top:16px;" onsubmit="event.preventDefault(); saveProductFromForm('${pid || ''}')">
        <div class="g g2">
          <div>
            <label>Référence (ex: GX-NET-123)</label>
            <input id="f_r" value="${p.r}" required>
          </div>
          <div>
            <label>Nom du produit</label>
            <input id="f_n" value="${p.n || ''}" required>
          </div>
          <div>
            <label>Catégorie</label>
            <select id="f_cat">
              ${CATS.map(c => `<option value="${c[0]}" ${p.cat===c[0]?'selected':''}>${c[1]} ${c[2]}</option>`).join("")}
            </select>
          </div>
          <div>
            <label>Marque</label>
            <input id="f_b" value="${p.b || ''}">
          </div>
          <div>
            <label>Conditionnement (ex: Carton de 4, Unité)</label>
            <input id="f_c" value="${p.c || ''}">
          </div>
          <div>
            <label>Disponibilité</label>
            <select id="f_av">
              <option ${(p.av||'').includes('stock')?'selected':''}>En stock partenaire</option>
              <option ${(p.av||'').includes('commande')?'selected':''}>Sur commande (3-5 j)</option>
            </select>
          </div>
          <div>
            <label>Coût d'achat HT (DT)</label>
            <input type="number" step="0.001" id="f_cost" value="${p.cost || 0}">
          </div>
          <div>
            <label>Image du produit (Bientôt)</label>
            <input type="file" id="f_pic" disabled title="Fonctionnalité d'ajout de photo à venir !">
          </div>
        </div>
        <div style="margin-top:16px;">
          <label>Description détaillée / Fiche technique</label>
          <textarea id="f_d" rows="4">${p.d || ''}</textarea>
        </div>
        <div style="margin-top: 24px;">
          <button class="btn p" type="submit">💾 Enregistrer le produit</button>
        </div>
      </form>
    `;
  } else if (tab === "fournisseurs") {
    bodyContent = `<h2>Fournisseurs</h2><div class="c">Gestion des fournisseurs à venir...</div>`;
  }

  return `
    <section class="sec w">
      <div class="lay">
        <div class="side">
          ${AM.map(i => `<a class="${tab === i[0] ? "on" : ""}" href="#/admin/${i[0]}">${i[1]}</a>`).join("")}
        </div>
        <div>${bodyContent}</div>
      </div>
    </section>
  `;
};

R["/apropos"] = () => `<section class="sec w"><h2>À propos</h2><p>GLovari X Distribution - Tunisie</p></section>`;

// ==========================================================================
// Rendu et Navigation
// ==========================================================================
async function go() {
  // Charger le catalogue au premier rendu ou s'il est vide
  if (P.length === 0 && window.GLovariDB) {
    P = await window.GLovariDB.getProducts();
  }

  const hash = (location.hash || "#/").slice(1).split("/").filter(Boolean);
  const routeKey = "/" + (hash[0] || "");
  const routeFn = R[routeKey] || R["/"];

  const content = await routeFn(hash.slice(1));
  app.innerHTML = content;
  window.scrollTo(0, 0);
  nv();
}

function nv() {
  const t = tr();
  const navEl = $("#nav");
  const currentHash = location.hash || "#/";

  if (navEl) {
    navEl.innerHTML = t.nav.map(item => {
      const active = currentHash.startsWith("#" + item.h);
      if (item.h === "/produits") {
        return `
          <div class="nav-dropdown">
            <a href="#${item.h}" class="${active ? 'active' : ''}">${item.l} ▾</a>
            <div class="nav-mega">
              ${CATS.map(c => {
                const meta = CAT_META[c[0]] || {};
                return `
                  <a class="nav-mega-item" href="#/produits/${c[0]}" onclick="qs=''">
                    <div class="nav-mega-icon">${CAT_ICONS[c[0]] || ''}</div>
                    <div>
                      <span class="nav-mega-title">${c[2]}</span>
                      <span class="nav-mega-sub">${meta.tagline || ''}</span>
                    </div>
                  </a>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }
      return `<a href="#${item.h}" class="${active ? 'active' : ''}">${item.l}</a>`;
    }).join("");
  }

  const bnEl = $("#bn");
  if (bnEl) {
    const links = bnEl.querySelectorAll("a");
    links.forEach(link => {
      const href = link.getAttribute("href");
      const active = currentHash.startsWith(href) && (href !== "#/" || currentHash === "#/");
      if (active) link.classList.add("active");
      else link.classList.remove("active");
    });
  }

  updPill();
}

const langSelect = $("#lang");
if (langSelect) {
  langSelect.onchange = (e) => {
    L = e.target.value;
    document.documentElement.dir = (L === "ar") ? "rtl" : "ltr";
    document.documentElement.lang = L;
    go();
  };
}

window.addEventListener("hashchange", go);
document.addEventListener("DOMContentLoaded", go);