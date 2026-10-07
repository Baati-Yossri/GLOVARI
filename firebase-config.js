/**
 * ==========================================================================
 * GLovari X Distribution — Firebase & Firestore Data Layer
 * ==========================================================================
 * 
 * Ce fichier gère la persistance des demandes de devis et leur suivi en direct.
 * 
 * 1. Pour connecter votre projet Google Firebase réel :
 *    - Créez un projet sur https://console.firebase.google.com
 *    - Activez "Firestore Database" en mode test ou production
 *    - Collez vos identifiants ci-dessous dans l'objet `firebaseConfig`.
 * 
 * 2. Mode Démo / Hors-ligne automatique :
 *    - Si les clés ne sont pas encore renseignées, le système bascule
 *      automatiquement sur un stockage local haute-fidélité (LocalStorage + événements).
 *    - Ainsi, l'application fonctionne IMMÉDIATEMENT sans aucune erreur !
 */

const firebaseConfig = {
  apiKey: "VOTRE_API_KEY_ICI",
  authDomain: "glovari-distribution.firebaseapp.com",
  projectId: "glovari-distribution",
  storageBucket: "glovari-distribution.appspot.com",
  messagingSenderId: "VOTRE_SENDER_ID",
  appId: "VOTRE_APP_ID"
};

// État de la connexion
let db = null;
let isFirestoreConnected = false;

// Initialisation intelligente
(function initDatabase() {
  const isKeyProvided = firebaseConfig.apiKey && 
                        firebaseConfig.apiKey !== "VOTRE_API_KEY_ICI" && 
                        !firebaseConfig.apiKey.includes("VOTRE_");

  if (typeof firebase !== "undefined" && isKeyProvided) {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }
      db = firebase.firestore();
      isFirestoreConnected = true;
      console.log("%c[GLovari DB] Connecté à Google Cloud Firestore avec succès ! 🚀", "color: #10B981; font-weight: bold;");
    } catch (err) {
      console.warn("[GLovari DB] Erreur de connexion Firestore, basculement sur le stockage local :", err);
      isFirestoreConnected = false;
    }
  } else {
    console.info("%c[GLovari DB] Mode local actif (prêt pour vos clés Firebase dans firebase-config.js). Les devis sont enregistrés localement avec simulation temps-réel.", "color: #2563EB;");
  }
})();

// ==========================================================================
// Stockage Local Fallback (Simulation temps réel)
// ==========================================================================
const LOCAL_STORAGE_KEY = "gx_quotes_db";
const LOCAL_PRODUCTS_KEY = "gx_products_db";

// -- Données Produits initiales (Catalogue de base) --
const DEFAULT_PRODUCTS = [
  { id: "GX-NET-101", r: "GX-NET-101", n: "Détergent sols concentré 5L", cat: "nett", c: "Carton de 4 bidons", b: "Ecolab-type", av: "En stock partenaire", d: "Dilution 1:100, parfum frais persistant", cost: 62, tr: 4, mg: 18 },
  { id: "GX-NET-118", r: "GX-NET-118", n: "Désinfectant surfaces virucide 1L", cat: "nett", c: "Carton de 12", b: "Sanitec", av: "Sur commande (3-5 j)", d: "Norme EN 1276 & EN 14476", cost: 48, tr: 3, mg: 18 },
  { id: "GX-NET-140", r: "GX-NET-140", n: "Microfibres 40x40 (lot 10)", cat: "nett", c: "Sachet de 10", b: "ProClean", av: "En stock partenaire", d: "Haute densité, lavable 300 cycles", cost: 9, tr: 1, mg: 18 },
  { id: "GX-NET-155", r: "GX-NET-155", n: "Eau de Javel concentrée 5L", cat: "nett", c: "Carton de 4", b: "Sanitec", av: "En stock partenaire", d: "9,6% chlore actif dégraissant", cost: 14, tr: 1, mg: 18 },
  { id: "GX-HYG-201", r: "GX-HYG-201", n: "Papier toilette jumbo maxi", cat: "hyg", c: "Palette 40 colis", b: "Softy Pro", av: "Sur commande (2-4 j)", d: "Pure ouate 2 plis, 300 m", cost: 95, tr: 8, mg: 18 },
  { id: "GX-HYG-214", r: "GX-HYG-214", n: "Essuie-mains pliés en Z", cat: "hyg", c: "Carton de 20 paquets", b: "Softy Pro", av: "En stock partenaire", d: "Blanc gaufré, 2 plis absorption rapide", cost: 38, tr: 3, mg: 18 },
  { id: "GX-BUR-301", r: "GX-BUR-301", n: "Papier reprographie A4 80g", cat: "bur", c: "Carton de 5 ramettes", b: "Premium Print", av: "En stock partenaire", d: "500 feuilles/ramette, blancheur CIE 160", cost: 88, tr: 4, mg: 18 },
  { id: "GX-CUI-401", r: "GX-CUI-401", n: "Film étirable alimentaire 300m", cat: "cui", c: "Carton de 6 rouleaux", b: "FreshWrap", av: "En stock partenaire", d: "Largeur 45 cm, contact direct agréé", cost: 54, tr: 3, mg: 18 },
  { id: "GX-HOT-501", r: "GX-HOT-501", n: "Kit amenities chambre hôtel", cat: "hot", c: "Carton de 500 kits", b: "Hôtelia", av: "Sur commande (7-10 j)", d: "Savonnette végétale, shampoing, gel douche", cost: 420, tr: 15, mg: 18 },
  { id: "GX-PEI-601", r: "GX-PEI-601", n: "Peinture acrylique mate intérieur 25 kg", cat: "que", c: "Seau de 25 kg", b: "Pro", av: "Sur commande (3-5 j)", d: "Blanc pur, haut pouvoir couvrant lavable", cost: 75, tr: 5, mg: 15 }
];

function getLocalQuotes() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveLocalQuotes(quotes) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(quotes));
    window.dispatchEvent(new CustomEvent("gx_quote_db_changed", { detail: quotes }));
  } catch (e) {
    console.error("Erreur d'écriture localStorage:", e);
  }
}

function getLocalProducts() {
  try {
    const p = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (!p) {
      saveLocalProducts(DEFAULT_PRODUCTS);
      return DEFAULT_PRODUCTS;
    }
    return JSON.parse(p);
  } catch (e) {
    return DEFAULT_PRODUCTS;
  }
}

function saveLocalProducts(products) {
  try {
    localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent("gx_products_db_changed", { detail: products }));
  } catch (e) {
    console.error("Erreur d'écriture localStorage:", e);
  }
}

// ==========================================================================
// Services API Devis (Quotes)
// ==========================================================================

/**
 * Envoie une nouvelle demande de devis vers Firestore (ou stockage local)
 * @param {Object} quoteData - Données du devis { ref, lines, co, ct, dl, gv, st, ... }
 * @returns {Promise<{success: boolean, ref: string, isFirestore: boolean}>}
 */
async function dbSubmitQuote(quoteData) {
  const payload = {
    ...quoteData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    st: quoteData.st ?? 0 // 0 = "Nouvelle demande"
  };

  if (isFirestoreConnected && db) {
    try {
      // Enregistrement dans la collection 'quotes' avec docId = ref
      await db.collection("quotes").doc(payload.ref).set({
        ...payload,
        serverTimestamp: firebase.firestore.FieldValue.serverTimestamp()
      });
      console.log(`[Firestore] Devis ${payload.ref} enregistré avec succès.`);
      return { success: true, ref: payload.ref, isFirestore: true };
    } catch (error) {
      console.error("[Firestore] Échec d'écriture, sauvegarde en local de secours :", error);
      // Fallback local en cas d'erreur réseau
      const quotes = getLocalQuotes().filter(q => q.ref !== payload.ref);
      quotes.unshift(payload);
      saveLocalQuotes(quotes);
      return { success: true, ref: payload.ref, isFirestore: false, warning: "Enregistré en cache local" };
    }
  } else {
    // Mode local haute-fidélité
    const quotes = getLocalQuotes().filter(q => q.ref !== payload.ref);
    quotes.unshift(payload);
    saveLocalQuotes(quotes);
    return { success: true, ref: payload.ref, isFirestore: false };
  }
}

/**
 * Récupère un devis par sa référence
 * @param {string} refId - Exemple: "DV-2026-412"
 * @returns {Promise<Object|null>}
 */
async function dbGetQuote(refId) {
  if (!refId) return null;

  if (isFirestoreConnected && db) {
    try {
      const doc = await db.collection("quotes").doc(refId).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() };
      }
    } catch (err) {
      console.warn("[Firestore] Erreur lecture devis, recherche locale:", err);
    }
  }

  // Recherche dans le stockage local
  const quotes = getLocalQuotes();
  return quotes.find(q => q.ref === refId) || null;
}

/**
 * Écoute les changements d'un devis en temps réel (WebSocket Firestore ou événement local)
 * @param {string} refId - Référence du devis
 * @param {Function} onUpdate - Callback recevant le devis mis à jour
 * @param {Function} onError - Callback d'erreur optionnel
 * @returns {Function} unsubscribe - Fonction pour stopper l'écoute
 */
function dbSubscribeQuote(refId, onUpdate, onError) {
  if (!refId) return () => {};

  if (isFirestoreConnected && db) {
    try {
      const unsubscribe = db.collection("quotes").doc(refId).onSnapshot((doc) => {
        if (doc.exists) {
          onUpdate({ id: doc.id, ...doc.data() });
        } else {
          onUpdate(null);
        }
      }, (err) => {
        console.error("[Firestore Snapshot Error]", err);
        if (onError) onError(err);
      });
      return unsubscribe;
    } catch (e) {
      console.error("Erreur attachement listener Firestore:", e);
    }
  }

  // Écoute locale via CustomEvent
  const handler = () => {
    const q = getLocalQuotes().find(item => item.ref === refId);
    onUpdate(q || null);
  };

  window.addEventListener("gx_quote_db_changed", handler);
  // Déclenchement immédiat
  handler();

  return () => {
    window.removeEventListener("gx_quote_db_changed", handler);
  };
}

/**
 * Met à jour le statut d'un devis (ex: par l'administrateur ou après acceptation client)
 * @param {string} refId - Référence du devis
 * @param {number} newStatusIndex - Index dans WF (0 à 10)
 * @param {Object} extraData - Données additionnelles (ex: prix calculés, notes)
 */
async function dbUpdateQuoteStatus(refId, newStatusIndex, extraData = {}) {
  const updatePayload = {
    st: newStatusIndex,
    updatedAt: new Date().toISOString(),
    ...extraData
  };

  if (isFirestoreConnected && db) {
    try {
      await db.collection("quotes").doc(refId).update({
        ...updatePayload,
        serverTimestamp: firebase.firestore.FieldValue.serverTimestamp()
      });
      console.log(`[Firestore] Statut du devis ${refId} mis à jour -> étape ${newStatusIndex}`);
      return true;
    } catch (err) {
      console.error("[Firestore] Erreur mise à jour statut:", err);
    }
  }

  // Mise à jour locale
  const quotes = getLocalQuotes();
  const index = quotes.findIndex(q => q.ref === refId);
  if (index !== -1) {
    quotes[index] = { ...quotes[index], ...updatePayload };
    saveLocalQuotes(quotes);
    return true;
  }
  return false;
}

/**
 * Récupère la liste de toutes les demandes de devis récentes
 * @param {number} limitCount 
 * @returns {Promise<Array>}
 */
async function dbGetAllQuotes(limitCount = 20) {
  if (isFirestoreConnected && db) {
    try {
      const snap = await db.collection("quotes")
                           .orderBy("updatedAt", "desc")
                           .limit(limitCount)
                           .get();
      return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
      console.warn("[Firestore] Impossible de récupérer la liste globale, bascule locale:", err);
    }
  }
  return getLocalQuotes().slice(0, limitCount);
}

/**
 * Indique si Firestore est en ligne ou en mode simulation locale
 */
function isFirestoreActive() {
  return isFirestoreConnected;
}

// ==========================================================================
// Services API Produits (Catalogue)
// ==========================================================================

async function dbGetProducts() {
  if (isFirestoreConnected && db) {
    try {
      const snap = await db.collection("products").get();
      if (!snap.empty) {
        return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      } else {
        // Init Firestore with default products if empty
        const batch = db.batch();
        DEFAULT_PRODUCTS.forEach(p => {
          const ref = db.collection("products").doc(p.id);
          batch.set(ref, p);
        });
        await batch.commit();
        return DEFAULT_PRODUCTS;
      }
    } catch (err) {
      console.warn("[Firestore] Impossible de récupérer le catalogue, bascule locale:", err);
    }
  }
  return getLocalProducts();
}

async function dbAddProduct(productData) {
  const newProduct = { ...productData, id: productData.r || "GX-" + Math.floor(Math.random() * 10000) };
  
  if (isFirestoreConnected && db) {
    await db.collection("products").doc(newProduct.id).set(newProduct);
    return newProduct;
  }
  
  const products = getLocalProducts();
  products.push(newProduct);
  saveLocalProducts(products);
  return newProduct;
}

async function dbUpdateProduct(id, productData) {
  if (isFirestoreConnected && db) {
    await db.collection("products").doc(id).update(productData);
    return true;
  }
  
  const products = getLocalProducts();
  const idx = products.findIndex(p => p.id === id);
  if (idx !== -1) {
    products[idx] = { ...products[idx], ...productData };
    saveLocalProducts(products);
    return true;
  }
  return false;
}

async function dbDeleteProduct(id) {
  if (isFirestoreConnected && db) {
    await db.collection("products").doc(id).delete();
    return true;
  }
  
  const products = getLocalProducts();
  const filtered = products.filter(p => p.id !== id);
  saveLocalProducts(filtered);
  return true;
}

// Exposer globalement pour app.js
window.GLovariDB = {
  submitQuote: dbSubmitQuote,
  getQuote: dbGetQuote,
  subscribeQuote: dbSubscribeQuote,
  updateQuoteStatus: dbUpdateQuoteStatus,
  getAllQuotes: dbGetAllQuotes,
  getProducts: dbGetProducts,
  addProduct: dbAddProduct,
  updateProduct: dbUpdateProduct,
  deleteProduct: dbDeleteProduct,
  isFirestoreActive: isFirestoreActive,
  config: firebaseConfig
};
