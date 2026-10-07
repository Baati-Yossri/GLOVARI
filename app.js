/**
 * ==========================================================================
 * GLovari X Distribution — Application Principale (SPA)
 * Approvisionnement professionnel B2B en Tunisie
 * ==========================================================================
 */

// --- Traductions & Multilingue (i18n) ---
const T = {
  fr: {
    nav: ["Accueil", "Produits", "Secteurs", "Demander un devis", "Suivi en direct", "À propos"],
    h1: "Simplifiez tous vos achats professionnels en Tunisie.",
    hp: "Hygiène, nettoyage, bureautique, sanitaire, cuisine, quincaillerie et consommables : GLovari X Distribution centralise vos besoins auprès d'un interlocuteur unique pour un devis global négocié.",
    c1: "Demander un devis",
    c2: "Catalogue produits",
    c3: "Importer ma liste d'achat",
    c4: "Suivre un devis",
    lg: "Connexion",
    nf: "❓ Besoin spécifique ?"
  },
  en: {
    nav: ["Home", "Products", "Sectors", "Request a quote", "Live Tracking", "About"],
    h1: "Simplify all your business purchasing in Tunisia.",
    hp: "Hygiene, cleaning, office, sanitary, kitchen, hardware and supplies: GLovari X Distribution centralizes your needs with a single trusted partner for an optimized global quote.",
    c1: "Request a quote",
    c2: "Product catalog",
    c3: "Import shopping list",
    c4: "Track a quote",
    lg: "Login",
    nf: "❓ Specific need?"
  },
  ar: {
    nav: ["الرئيسية", "المنتجات", "القطاعات", "اطلب عرض سعر", "متابعة مباشرة", "من نحن"],
    h1: "بسّطوا كل مشترياتكم المهنية في تونس.",
    hp: "النظافة، التعقيم، المكتبية، المطاعم، الفندقة، الخردوات ومواد الصيانة: GLovari X Distribution تجمع وتفاوض كل احتياجاتكم لدى مزود ومحاور واحد.",
    c1: "اطلب عرض سعر",
    c2: "دليل المنتجات",
    c3: "استيراد قائمة المشتريات",
    c4: "متابعة العرض",
    lg: "دخول",
    nf: "❓ تبحث عن منتج خاص؟"
  }
};

let L = "fr";
const tr = () => T[L] || T.fr;

// --- Données Produits & Catégories ---
const CATS = [
  ["nett", "🧴", "Nettoyage & Entretien", "Détergents, désinfectants, sols, vitres, matériel de propreté"],
  ["hyg", "🧻", "Hygiène & Sanitaire", "Papier jumbo, essuie-mains, savons, distributeurs, gel"],
  ["bur", "📎", "Fournitures de Bureau", "Papier A4/A3, stylos, classeurs, archivage, toners"],
  ["cui", "🍽", "Cuisine & Restauration", "Vaisselle, ustensiles, film étirable, emballages alimentaires"],
  ["hot", "🏨", "Hôtellerie", "Housekeeping, buanderie, amenities et kits d'accueil"],
  ["que", "🎨", "Quincaillerie & Peinture", "Peintures pro, enduits, colles, abrasifs, fixations"]
];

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

function add(ref) {
  const p = P.find(x => x.r === ref);
  if (!p) return;
  const existing = cart.find(x => x.r === ref);
  if (existing) {
    existing.q += 10;
  } else {
    cart.push({ r: ref, n: p.n, c: p.c, q: 10, m: "" });
  }
  saveCart();
  toast(`✅ Ajouté à ma demande (${cart.length} ligne${cart.length > 1 ? 's' : ''})`);
  updPill();
}

function updPill() {
  const b2 = $("#b2");
  if (b2) {
    b2.textContent = tr().nav[3] + (cart.length ? ` (${cart.length})` : "");
  }
}

function prodCard(p) {
  const c = cat(p.cat);
  const g = CG[p.cat] || CG.nett;
  const br = qs && (p.b || "").toLowerCase().includes(qs.toLowerCase());
  return `
    <div class="c pc">
      <div class="im" style="background: linear-gradient(135deg, ${g[0]}, ${g[1]});">${c[1]}</div>
      <div class="mu s12">${c[2]} · Réf. <b>${p.r}</b></div>
      <b>${p.n}</b>
      <div class="mu s13">${p.c}<br>${p.d || ""}${br ? `<br><span class="t or">Marque : ${p.b}</span>` : ""}</div>
      <div class="tg">
        <span class="t ${(p.av||"").startsWith("En") ? "ok" : "or"}">${p.av}</span>
      </div>
      <div class="ft">
        <span class="mu s13">Prix sur devis</span>
        <button class="btn p s" onclick="add('${p.r}')">+ Ajouter au devis</button>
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

/* --- Page d'Accueil --- */
R["/"] = () => {
  const t = tr();
  const dbStatus = window.GLovariDB?.isFirestoreActive() 
    ? `<span class="status-badge-live">🟢 Connecté à Firestore</span>` 
    : `<span class="t pr">⚡ Stockage Local (Prêt pour Firestore)</span>`;

  return `
    <section class="hero">
      <div class="w">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
          <span class="t or">B2B · Tunisie</span>
          ${dbStatus}
        </div>
        <h1>${t.h1}</h1>
        <p>${t.hp}</p>
        <form class="sr" onsubmit="event.preventDefault(); qs = this.q.value; location.hash = '/produits'">
          <input name="q" placeholder="Rechercher un produit, référence, peinture, papier, détergent…">
          <button class="btn p">Rechercher</button>
        </form>
        <div class="row" style="margin-top: 14px;">
          <span class="mu s13" style="align-self:center;">Exemples :</span>
          ${["Papier toilette jumbo", "Peinture acrylique", "Détergent sols 5L", "Papier A4", "Silicone sanitaire"].map(x => `
            <span class="ch" onclick="qs='${x}'; location.hash='/produits'">${x}</span>
          `).join("")}
        </div>
      </div>
    </section>

    <div class="w">
      <div class="qa">
        <a href="#/demande">
          <div class="ic">📋</div>
          <b>${t.c1}</b>
          <span>Votre devis global multi-produits en quelques minutes</span>
        </a>
        <a href="#/produits">
          <div class="ic">🔎</div>
          <b>${t.c2}</b>
          <span>6 familles professionnelles, livraison groupée</span>
        </a>
        <a href="#/suivi">
          <div class="ic">📡</div>
          <b>${t.c4}</b>
          <span>Suivez l'état d'avancement de votre devis en direct</span>
        </a>
        <a href="#/introuvable">
          <div class="ic">❓</div>
          <b>${t.nf}</b>
          <span>Nous recherchons pour vous auprès de nos fournisseurs</span>
        </a>
      </div>
    </div>

    <section class="sec w">
      <h2>Que recherchez-vous ?</h2>
      <p class="sub">Six familles claires, un interlocuteur unique — pas de marque imposée.</p>
      <div class="g">
        ${CATS.map(c => `
          <a class="c k" href="#/produits/${c[0]}" onclick="qs=''">
            <div class="ic">${c[1]}</div>
            <b>${c[2]}</b>
            <div class="mu s13">${c[3]}</div>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="sec w">
      <h2>Vous êtes un…</h2>
      <p class="sub">Choisissez votre secteur : nous préparons la liste des consommables les plus courants.</p>
      <div class="g" style="grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));">
        ${SEC.map(s => `
          <a class="c k" href="#/secteur/${s[0]}">
            <div class="ic">${s[1]}</div>
            <b>${s[2]}</b>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="sec w">
      <h2>Comment fonctionne GLovari</h2>
      <div class="g">
        ${[
          ["01", "Sélectionnez vos besoins", "Parcourez les catégories ou importez directement votre fichier de commande."],
          ["02", "Envoyez votre demande", "Indiquez vos quantités estimées, votre gouvernorat et vos délais souhaités."],
          ["03", "Optimisation & Sourcing", "GLovari négocie avec son réseau de grossistes tunisiens pour bâtir une offre globale."],
          ["04", "Validation & Livraison", "Vous recevez votre devis chiffré, validez en un clic et êtes livré de manière groupée."]
        ].map(s => `
          <div class="c">
            <div class="n">${s[0]}</div>
            <b>${s[1]}</b>
            <div class="mu s13" style="margin-top:4px;">${s[2]}</div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="sec w">
      <h2>Produits professionnels les plus demandés</h2>
      <p class="sub">Disponibles immédiatement ou sous 48h chez nos partenaires en Tunisie.</p>
      <div class="g">
        ${P.filter((_, i) => i % 3 === 0).slice(0, 4).map(prodCard).join("")}
      </div>
    </section>

    <section class="sec w">
      <div class="cta">
        <h2 style="margin: 0 0 8px;">Un besoin. Une demande. Un seul fournisseur.</h2>
        <p class="mu">Obtenez votre devis global en quelques minutes — sans création de compte obligatoire.</p>
        <div class="row" style="justify-content:center; margin-top:16px;">
          <a class="btn p" href="#/demande">Préparer ma demande de devis</a>
          <a class="btn" href="#/suivi">Suivre une demande existante</a>
        </div>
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

  return `
    <section class="hero">
      <div class="w">
        <div class="ic">${s[1]}</div>
        <h1>Solutions approvisionnement pour ${s[2].toLowerCase()}</h1>
        <p>Les besoins récurrents les plus fréquents pour votre activité, centralisés en un devis unique.</p>
      </div>
    </section>

    <section class="sec w">
      <h3>Besoins récurrents clés</h3>
      <div class="row" style="margin: 0 0 24px;">
        ${s[4].map(x => `<span class="t pr" style="font-size:13px; padding:6px 14px;">${x}</span>`).join("")}
      </div>

      <h3>Produits suggérés pour votre secteur</h3>
      <div class="g">
        ${l.map(prodCard).join("")}
      </div>

      <div style="margin-top: 30px; text-align:center;">
        <a class="btn p" href="#/demande">Consulter ma demande de devis</a>
      </div>
    </section>
  `;
};

/* --- Page de Demande de Devis (Panier) --- */
R["/demande"] = () => {
  return `
    <section class="sec w">
      <h2>Ma demande de devis B2B</h2>
      <p class="sub">${sector ? `Secteur ciblé : <b>${sector}</b> · ` : ""}Demande gratuite en tant qu'acheteur professionnel — aucun compte requis.</p>

      ${cart.length ? `
        <div class="c sc">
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
                  <td><b>${i.n}</b></td>
                  <td class="mu">${i.r}</td>
                  <td>
                    <input type="number" min="1" value="${i.q}" onchange="cart[${k}].q = Math.max(1, +this.value); saveCart()">
                  </td>
                  <td>${i.c}</td>
                  <td>
                    <input value="${i.m || ""}" onchange="cart[${k}].m = this.value; saveCart()" placeholder="Ex: Marque souhaitée, fréquence...">
                  </td>
                  <td>
                    <button class="btn s" title="Supprimer la ligne" onclick="cart.splice(${k}, 1); saveCart(); go()">✕</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `
        <div class="c" style="text-align:center; padding: 40px 20px;">
          <div class="ic">📋</div>
          <b>Votre demande de devis est vide.</b>
          <p class="mu">Parcourez notre catalogue pour ajouter des articles ou importez directement une liste existante.</p>
          <div class="row" style="justify-content:center; margin-top:16px;">
            <a href="#/produits" class="btn p">Explorer les produits</a>
            <a href="#/import" class="btn">Importer une liste Excel / PDF</a>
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

    <div class="c" style="background:#F8FAFC; border: 1px dashed #CBD5E1;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <b>🛠 Testeur d'avancement en direct (Démo)</b>
          <div class="mu s12">Simulez le changement de statut pour observer la mise à jour temps réel.</div>
        </div>
        <div class="row">
          <button class="btn s" ${currentStep <= 0 ? "disabled" : ""} onclick="simulateStatusChange('${Q.ref}', ${currentStep - 1})">◀ Précédente</button>
          <button class="btn s p" ${currentStep >= WF.length - 1 ? "disabled" : ""} onclick="simulateStatusChange('${Q.ref}', ${currentStep + 1})">▶ Suivante</button>
        </div>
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
  const H = ["/", "/produits", "/secteur/hotel", "/demande", "/suivi", "/apropos"];
  const navEl = $("#nav");
  if (navEl) {
    const currentHash = location.hash || "#/";
    navEl.innerHTML = t.nav.map((n, i) => {
      const active = currentHash.startsWith("#" + H[i]) && (H[i] !== "/" || currentHash === "#/");
      return `<a href="#${H[i]}" class="${active ? 'active' : ''}">${n}</a>`;
    }).join("");
  }
  const nf = $("#nf");
  if (nf) nf.textContent = t.nf;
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