// ============================================================
//  DONNÉES PRODUITS
// ============================================================
const PRODUCTS = [
  { id:1,  name:"Robe Brodée Fleurie",     cat:"vetements",   price:85,  old:110, emoji:"👗", tag:"Bestseller",     desc:"Robe légère en coton brodée à la main avec des motifs floraux. Chaque pièce est unique. Disponible en personnalisation de couleur et de taille." },
  { id:2,  name:"Haut Crocheté Bohème",    cat:"vetements",   price:55,  old:null,emoji:"🧶", tag:"Nouveau",        desc:"Haut en crochet fait main, style bohème. Chaque pièce nécessite 6h de travail artisanal minutieux." },
  { id:3,  name:"Veste Brodée Oversize",   cat:"vetements",   price:120, old:150, emoji:"🧥", tag:null,             desc:"Veste oversize ornée de broderies florales sur les manches et le dos. Coton doux, idéale pour toutes saisons." },
  { id:4,  name:"Sac Tressé Bohème",       cat:"sacs",        price:70,  old:90,  emoji:"👜", tag:"Bestseller",     desc:"Sac en raphia tressé à la main avec fermeture dorée. Idéal pour l'été. Personnalisable avec initiales brodées." },
  { id:5,  name:"Pochette en Cuir",        cat:"sacs",        price:45,  old:null,emoji:"💼", tag:null,             desc:"Petite pochette en cuir véritable cousue main. Parfaite pour soirées. Gravure prénom ou message possible." },
  { id:6,  name:"Sac Macramé Naturel",     cat:"sacs",        price:65,  old:80,  emoji:"🧺", tag:"Nouveau",        desc:"Sac en macramé naturel fait à la main. Tendance et éco-responsable. Disponible en plusieurs tailles." },
  { id:7,  name:"Collier Perles Colorées", cat:"bijoux",      price:28,  old:null,emoji:"📿", tag:"Nouveau",        desc:"Collier fait main avec des perles naturelles colorées. Chaque collier est unique, aucune pièce identique." },
  { id:8,  name:"Bracelet Prénom",         cat:"bijoux",      price:22,  old:null,emoji:"💎", tag:"Personnalisable", desc:"Bracelet avec votre prénom ou message brodé. Le cadeau parfait et original pour toutes les occasions." },
  { id:9,  name:"Boucles Oreilles Fil",    cat:"bijoux",      price:18,  old:null,emoji:"✨", tag:null,             desc:"Boucles d'oreilles créoles ornées de fils colorés tressés à la main. Légères et élégantes." },
  { id:10, name:"Foulard Tie-Dye",         cat:"accessoires", price:35,  old:42,  emoji:"🎀", tag:null,             desc:"Foulard en soie naturelle coloré à la main par technique Tie-Dye. Couleurs toujours uniques." },
  { id:11, name:"Bandeau Fleuri",          cat:"accessoires", price:18,  old:null,emoji:"🌸", tag:"Nouveau",        desc:"Bandeau cheveux avec fleurs brodées à la main. Léger et élégant, pour toutes les occasions." },
  { id:12, name:"Ceinture Tissée",         cat:"accessoires", price:40,  old:55,  emoji:"🪢", tag:null,             desc:"Ceinture tissée à la main avec fils colorés. Finition dorée. S'adapte à toutes les tailles." },
];

// ============================================================
//  VARIABLES GLOBALES
// ============================================================
let currentCat   = "all";
let currentSort  = "";
let cart         = [];
let currentModal = null;
let toastTimer   = null;

// ============================================================
//  UTILITAIRES
// ============================================================
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function goTo(id) {
  document.querySelector(id).scrollIntoView({ behavior: "smooth" });
}

// ============================================================
//  TOAST NOTIFICATION
// ============================================================
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

// ============================================================
//  NAVBAR — scroll + menu mobile
// ============================================================
window.addEventListener("scroll", function () {
  document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 60);
});

function toggleMenu() {
  document.getElementById("mob-menu").classList.toggle("open");
}

function closeMob() {
  document.getElementById("mob-menu").classList.remove("open");
}

// ============================================================
//  PRODUITS — affichage
// ============================================================
function renderProducts(list) {
  const grid = document.getElementById("prod-grid");
  grid.innerHTML = "";

  if (!list.length) {
    grid.innerHTML = '<div class="no-products">Aucun produit dans cette catégorie.</div>';
    return;
  }

  list.forEach(function (p) {
    const card = document.createElement("div");
    card.className = "prod-card reveal";
    card.innerHTML =
      '<div class="prod-img" onclick="openModal(' + p.id + ')">' +
        p.emoji +
        '<div class="prod-img-overlay">Voir le détail</div>' +
        (p.tag ? '<div class="prod-badge">' + p.tag + "</div>" : "") +
      "</div>" +
      '<div class="prod-info">' +
        '<div class="prod-name">' + p.name + "</div>" +
        '<div class="prod-sub">' + capitalize(p.cat) + " • Fait main ✦</div>" +
        '<div class="prod-bottom">' +
          '<div class="prod-price">' +
            p.price + " DT" +
            (p.old ? '<span class="prod-old">' + p.old + " DT</span>" : "") +
          "</div>" +
          '<button class="add-btn" title="Ajouter au panier" onclick="event.stopPropagation(); addToCart(' + p.id + ')">+</button>' +
        "</div>" +
      "</div>";
    grid.appendChild(card);
  });

  // Déclenche les animations reveal
  setTimeout(function () {
    grid.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("on");
    });
  }, 50);
}

function applyFilters() {
  let list = currentCat === "all"
    ? PRODUCTS.slice()
    : PRODUCTS.filter(function (p) { return p.cat === currentCat; });

  if (currentSort === "asc")  list.sort(function (a, b) { return a.price - b.price; });
  if (currentSort === "desc") list.sort(function (a, b) { return b.price - a.price; });
  if (currentSort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });

  renderProducts(list);
}

// ============================================================
//  PRODUITS — filtres et tri
// ============================================================
function filter(cat, btn) {
  currentCat = cat;

  // Met à jour le bouton actif
  document.querySelectorAll(".ftab").forEach(function (t) {
    t.classList.remove("active");
  });

  if (btn) {
    btn.classList.add("active");
  } else {
    // Cherche le bon bouton automatiquement
    document.querySelectorAll(".ftab").forEach(function (t) {
      if (
        (cat === "all" && t.textContent.trim() === "Tout") ||
        t.textContent.toLowerCase().includes(cat.toLowerCase())
      ) {
        t.classList.add("active");
      }
    });
  }

  applyFilters();
}

function sortProds(val) {
  currentSort = val;
  applyFilters();
}

function filterAndGo(cat) {
  filter(cat, null);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ============================================================
//  MODAL DÉTAIL PRODUIT
// ============================================================
function openModal(id) {
  const p = PRODUCTS.find(function (x) { return x.id === id; });
  if (!p) return;

  currentModal = id;
  document.getElementById("m-img").textContent   = p.emoji;
  document.getElementById("m-cat").textContent   = capitalize(p.cat) + " • Fait main";
  document.getElementById("m-name").textContent  = p.name;
  document.getElementById("m-price").textContent = p.price + " DT" +
    (p.old ? "  (au lieu de " + p.old + " DT)" : "");
  document.getElementById("m-desc").textContent  = p.desc;

  document.getElementById("modal-bg").classList.add("show");
  document.body.style.overflow = "hidden";
}

document.getElementById("m-add-btn").onclick = function () {
  if (currentModal) {
    addToCart(currentModal);
    closeModal();
  }
};

function closeModal() {
  document.getElementById("modal-bg").classList.remove("show");
  document.body.style.overflow = "";
}

function closeBg(e) {
  if (e.target === document.getElementById("modal-bg")) {
    closeModal();
  }
}

// ============================================================
//  PANIER — ajouter / modifier / supprimer
// ============================================================
function addToCart(id) {
  const p  = PRODUCTS.find(function (x) { return x.id === id; });
  const ex = cart.find(function (x) { return x.id === id; });

  if (ex) {
    ex.qty++;
  } else {
    cart.push({ id: p.id, name: p.name, emoji: p.emoji, price: p.price, qty: 1 });
  }

  updateCart();
  showToast(p.emoji + ' "' + p.name + '" ajouté au panier');
}

function changeQty(id, delta) {
  const item = cart.find(function (x) { return x.id === id; });
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(function (x) { return x.id !== id; });
  }
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(function (x) { return x.id !== id; });
  updateCart();
}

// ============================================================
//  PANIER — affichage
// ============================================================
function updateCart() {
  const count = cart.reduce(function (s, x) { return s + x.qty; }, 0);
  const total = cart.reduce(function (s, x) { return s + x.price * x.qty; }, 0);

  document.getElementById("cart-count").textContent = count;

  const body = document.getElementById("cart-body");
  const ft   = document.getElementById("cart-ft");

  if (!cart.length) {
    body.innerHTML =
      '<div class="cart-empty-box">' +
        '<span>🛒</span>' +
        "<p>Votre panier est vide</p>" +
      "</div>";
    ft.style.display = "none";
    return;
  }

  ft.style.display = "block";
  document.getElementById("cart-total-val").textContent = total + " DT";

  body.innerHTML = "";
  cart.forEach(function (item) {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML =
      '<div class="ci-img">' + item.emoji + "</div>" +
      '<div class="ci-info">' +
        '<div class="ci-name">' + item.name + "</div>" +
        '<div class="ci-price">' + item.price + " DT</div>" +
        '<div class="ci-qty">' +
          '<button class="qty-btn" onclick="changeQty(' + item.id + ', -1)">−</button>' +
          '<span class="qty-val">' + item.qty + "</span>" +
          '<button class="qty-btn" onclick="changeQty(' + item.id + ', 1)">+</button>' +
        "</div>" +
      "</div>" +
      '<button class="ci-del" onclick="removeItem(' + item.id + ')" title="Supprimer">×</button>';
    body.appendChild(div);
  });
}

// ============================================================
//  PANIER — ouvrir / fermer
// ============================================================
function openCart() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-overlay").classList.add("show");
  document.body.style.overflow = "hidden";
  updateCart();
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-overlay").classList.remove("show");
  document.body.style.overflow = "";
}

// ============================================================
//  CHECKOUT — ouvrir / fermer / confirmer
// ============================================================
function openCheckout() {
  if (!cart.length) {
    showToast("⚠️ Votre panier est vide");
    return;
  }

  // Construit le récapitulatif
  let html  = "";
  let total = 0;
  cart.forEach(function (item) {
    const sub = item.price * item.qty;
    total += sub;
    html += '<div class="order-line"><span>' + item.emoji + " " + item.name + " ×" + item.qty + "</span><span>" + sub + " DT</span></div>";
  });
  html += '<div class="order-line total"><span>Total</span><span>' + total + " DT</span></div>";

  document.getElementById("order-summary").innerHTML = "<h4>Récapitulatif</h4>" + html;

  // Réinitialise l'état
  document.getElementById("checkout-form-area").style.display = "block";
  document.getElementById("order-done").style.display = "none";

  closeCart();
  document.getElementById("checkout-bg").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  document.getElementById("checkout-bg").classList.remove("show");
  document.body.style.overflow = "";
}

function closeCheckoutBg(e) {
  if (e.target === document.getElementById("checkout-bg")) {
    closeCheckout();
  }
}

function confirmOrder() {
  const prenom   = document.getElementById("co-prenom").value.trim();
  const nom      = document.getElementById("co-nom").value.trim();
  const tel      = document.getElementById("co-tel").value.trim();
  const adresse  = document.getElementById("co-adresse").value.trim();
  const paiement = document.getElementById("co-paiement").value;

  if (!prenom || !nom || !tel || !adresse || !paiement) {
    showToast("⚠️ Veuillez remplir tous les champs obligatoires *");
    return;
  }

  // Affiche la confirmation
  document.getElementById("checkout-form-area").style.display = "none";
  document.getElementById("order-done").style.display = "block";

  // Vide le panier
  cart = [];
  updateCart();
}

// ============================================================
//  FORMULAIRE PERSONNALISATION
// ============================================================
function submitPerso() {
  const prenom = document.getElementById("p-prenom").value.trim();
  const email  = document.getElementById("p-email").value.trim();
  const type   = document.getElementById("p-type").value;
  const desc   = document.getElementById("p-desc").value.trim();

  if (!prenom || !email || !type || !desc) {
    showToast("⚠️ Merci de remplir tous les champs obligatoires *");
    return;
  }

  document.getElementById("perso-form-inner").style.display = "none";
  document.getElementById("perso-ok").style.display = "block";
}

function resetPerso() {
  document.getElementById("perso-form-inner").style.display = "block";
  document.getElementById("perso-ok").style.display = "none";

  ["p-prenom", "p-nom", "p-email", "p-tel", "p-desc", "p-budget"].forEach(function (id) {
    document.getElementById(id).value = "";
  });
  document.getElementById("p-type").value = "";
}

// ============================================================
//  ANIMATIONS — reveal au scroll
// ============================================================
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("on");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(function (el) {
  revealObserver.observe(el);
});

// ============================================================
//  ANIMATIONS — compteurs hero
// ============================================================
const counterObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        const el  = e.target;
        const end = parseInt(el.dataset.target, 10);
        let cur   = 0;
        const step = end / 60;

        const timer = setInterval(function () {
          cur = Math.min(cur + step, end);
          el.textContent = Math.floor(cur) + (end === 100 ? "%" : "+");
          if (cur >= end) clearInterval(timer);
        }, 25);

        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll("[data-target]").forEach(function (el) {
  counterObserver.observe(el);
});

// ============================================================
//  INITIALISATION
// ============================================================
applyFilters();  // Affiche tous les produits au chargement
updateCart();    // Initialise le panier vide