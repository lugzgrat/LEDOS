// LEDOS MEDICAL CENTRE LIMITED
// Storefront catalogue and shopping cart

const categories = [
  { id: "pain-relief", name: "Pain relief", desc: "Pain and fever relief", icon: "💊" },
  { id: "antibiotics", name: "Antibiotics", desc: "Prescription medicines", icon: "🧪" },
  { id: "vitamins", name: "Vitamins & supplements", desc: "Vitamins and nutritional products", icon: "🍊" },
  { id: "cold-and-flu", name: "Cold & flu", desc: "Cold, cough and flu care", icon: "🤧" },
  { id: "digestive-health", name: "Digestive health", desc: "Digestive and hydration products", icon: "🌿" },
  { id: "skin-care", name: "Skin care", desc: "Skin treatments and skin care", icon: "🧴" },
  { id: "mother-and-baby", name: "Mother & baby", desc: "Mother and baby care products", icon: "🍼" },
  { id: "first-aid", name: "First aid", desc: "First aid and wound care", icon: "➕" }
];

// Format: category|product name|active ingredient|prescription required
const productRows = `
pain-relief|Paracetamol tablets|Paracetamol|no
pain-relief|Ibuprofen tablets|Ibuprofen|no
pain-relief|Aspirin tablets|Acetylsalicylic acid|no
pain-relief|Diclofenac tablets|Diclofenac|yes
pain-relief|Naproxen tablets|Naproxen|yes
pain-relief|Paracetamol oral suspension|Paracetamol|no
pain-relief|Ibuprofen oral suspension|Ibuprofen|no
pain-relief|Topical diclofenac gel|Diclofenac|no
pain-relief|Mefenamic acid capsules|Mefenamic acid|no
pain-relief|Paracetamol suppositories|Paracetamol|no

antibiotics|Amoxicillin capsules|Amoxicillin|yes
antibiotics|Amoxicillin oral suspension|Amoxicillin|yes
antibiotics|Azithromycin tablets|Azithromycin|yes
antibiotics|Ciprofloxacin tablets|Ciprofloxacin|yes
antibiotics|Metronidazole tablets|Metronidazole|yes
antibiotics|Doxycycline capsules|Doxycycline|yes
antibiotics|Flucloxacillin capsules|Flucloxacillin|yes
antibiotics|Cefalexin capsules|Cefalexin|yes
antibiotics|Co-amoxiclav tablets|Amoxicillin + clavulanic acid|yes
antibiotics|Erythromycin tablets|Erythromycin|yes

vitamins|Vitamin C tablets|Ascorbic acid|no
vitamins|Vitamin D3 capsules|Cholecalciferol|no
vitamins|Vitamin B-complex tablets|B vitamins|no
vitamins|Multivitamin tablets|Multiple vitamins|no
vitamins|Zinc tablets|Zinc|no
vitamins|Iron tablets|Iron salt|no
vitamins|Folic acid tablets|Folic acid|no
vitamins|Calcium tablets|Calcium|no
vitamins|Vitamin B12 tablets|Cyanocobalamin|no
vitamins|Vitamin A capsules|Vitamin A|no

cold-and-flu|Cough mixture|Ingredients vary by brand|no
cold-and-flu|Dry cough syrup|Ingredients vary by brand|no
cold-and-flu|Expectorant syrup|Ingredients vary by brand|no
cold-and-flu|Throat lozenges|Ingredients vary by brand|no
cold-and-flu|Saline nasal spray|Sodium chloride|no
cold-and-flu|Nasal decongestant spray|Decongestant varies|no
cold-and-flu|Cold relief tablets|Combination product|no
cold-and-flu|Flu relief sachets|Combination product|no
cold-and-flu|Antihistamine tablets|Antihistamine varies|no
cold-and-flu|Menthol chest rub|Menthol and other ingredients|no

digestive-health|Oral rehydration salts sachets|Glucose and electrolytes|no
digestive-health|Zinc oral tablets|Zinc|no
digestive-health|Antacid tablets|Antacid ingredients vary|no
digestive-health|Antacid suspension|Antacid ingredients vary|no
digestive-health|Omeprazole capsules|Omeprazole|yes
digestive-health|Loperamide capsules|Loperamide|no
digestive-health|Lactulose syrup|Lactulose|no
digestive-health|Bisacodyl tablets|Bisacodyl|no
digestive-health|Probiotic capsules|Probiotic cultures|no
digestive-health|Digestive enzyme tablets|Digestive enzymes|no

skin-care|Hydrocortisone cream|Hydrocortisone|yes
skin-care|Clotrimazole cream|Clotrimazole|no
skin-care|Miconazole cream|Miconazole|no
skin-care|Antifungal powder|Antifungal ingredient varies|no
skin-care|Antiseptic cream|Antiseptic ingredient varies|no
skin-care|Moisturising lotion|Moisturising ingredients vary|no
skin-care|Petroleum jelly|Petrolatum|no
skin-care|Calamine lotion|Calamine|no
skin-care|Sunscreen lotion|UV filters vary|no
skin-care|Zinc oxide cream|Zinc oxide|no

mother-and-baby|Baby diapers|Absorbent hygiene product|no
mother-and-baby|Baby wipes|Cleansing wipes|no
mother-and-baby|Baby bathing wash|Baby cleanser|no
mother-and-baby|Baby lotion|Moisturising lotion|no
mother-and-baby|Baby petroleum jelly|Petrolatum|no
mother-and-baby|Feeding bottles|Baby feeding accessory|no
mother-and-baby|Baby thermometer|Digital thermometer|no
mother-and-baby|Maternity sanitary pads|Maternity hygiene product|no
mother-and-baby|Breast pads|Breastfeeding accessory|no
mother-and-baby|Nappy rash cream|Barrier cream|no

first-aid|Povidone-iodine solution|Povidone-iodine|no
first-aid|Chlorhexidine solution|Chlorhexidine|no
first-aid|Alcohol swabs|Isopropyl alcohol|no
first-aid|Sterile gauze pads|Medical dressing|no
first-aid|Crepe bandage|Elastic bandage|no
first-aid|Adhesive bandages|Wound dressings|no
first-aid|Medical adhesive tape|Medical tape|no
first-aid|Cotton wool|Absorbent cotton|no
first-aid|Disposable gloves|Medical gloves|no
first-aid|Digital thermometer|Temperature measuring device|no
`.trim();

let products = productRows.split("\n")
  .map(row => row.trim())
  .filter(row => row && row.includes("|"))
  .map((row, index) => {
    const [category, name, ingredient, prescription] = row.split("|");
    const slug = name.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    return {
      id: index + 1,
      category,
      name,
      ingredient,
      description: "Strength, formulation and pack size to be confirmed",
      price: null,
      priceLabel: "Price pending verification",
      prescription: prescription === "yes",
      image: `images/${category}/${slug}.jpg`
    };
  });

// Share the catalogue with the admin dashboard
let savedOverrides = {};

try {
  savedOverrides = JSON.parse(
    localStorage.getItem("ledosProductOverrides") || "{}"
  );
} catch (error) {
  savedOverrides = {};
}

products = products.map(product => ({
  ...product,
  ...(savedOverrides[String(product.id)] || {})
}));

localStorage.setItem(
  "ledosBaseCatalogue",
  JSON.stringify(products)
);


  let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("ledosCart") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

let activeCategory = null;

const $ = id => document.getElementById(id);

const money = amount =>
  "UGX " + Number(amount || 0).toLocaleString("en-UG");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderCategories() {
  $("categoryGrid").innerHTML = categories.map(category => `
    <button class="category-card" type="button"
      data-category="${category.id}">
      <span class="category-icon">${category.icon}</span>
      <span>
        <strong>${category.name}</strong>
        <small>View products →</small>
      </span>
    </button>
  `).join("");

  document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
      openCategory(button.dataset.category);
    });
  });
}

function openCategory(categoryId, searchTerm = "") {
  const category = categories.find(item => item.id === categoryId);
  if (!category) return;

  activeCategory = categoryId;

  $("homeView").classList.add("hidden");
  $("productsView").classList.remove("hidden");
  $("categoryTitle").textContent = category.name;
  $("categoryDescription").textContent = category.desc;
  $("searchInput").value = searchTerm;

  renderProducts();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showCategories() {
  activeCategory = null;

  $("productsView").classList.add("hidden");
  $("homeView").classList.remove("hidden");
  $("searchInput").value = "";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderProducts() {
  if (!activeCategory) return;

  const term = $("searchInput").value.trim().toLowerCase();
  const sort = $("sortProducts").value;

  let list = products.filter(product =>
    product.category === activeCategory &&
    (!term || [
      product.name,
      product.ingredient,
      product.description
    ].join(" ").toLowerCase().includes(term))
  );

  list.sort((a, b) =>
    sort === "za"
      ? b.name.localeCompare(a.name)
      : a.name.localeCompare(b.name)
  );

  $("productCount").textContent = `${list.length} products`;

  $("productGrid").innerHTML = list.length
    ? list.map(product => {
        const category = categories.find(
          item => item.id === product.category
        );

        return `
          <article class="product-card">
            <div class="product-photo">
              <img
                src="${product.image}"
                alt="Full retail packaging of ${escapeHTML(product.name)}"
                onerror="this.remove();this.parentElement.innerHTML='<div class=\\'photo-pending\\'><span class=\\'box-icon\\'>L+</span><strong>Full package photo</strong><small>Official product image pending</small></div>'"
              >
            </div>

            <div class="product-body">
              <span class="product-category">
                ${escapeHTML(category.name)}
              </span>

              <h3>${escapeHTML(product.name)}</h3>

              <p>
                <b>Active ingredient:</b>
                ${escapeHTML(product.ingredient)}
                <br>
                ${escapeHTML(product.description)}
              </p>

              <div class="product-price">
  ${product.sellingPrice != null
    ? money(product.sellingPrice)
    : product.priceLabel}
  <span class="pending">
   
    }
  </span>
</div>

              ${product.prescription
                ? `<span class="prescription-tag">
                    Prescription / pharmacist review required
                  </span>`
                : ""}

              <div class="product-actions">
                <button type="button"
                  onclick="showDetails(${product.id})">
                  Details
                </button>

                <button type="button"
                  onclick="addToCart(${product.id})">
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        `;
      }).join("")
    : `<div class="empty-state">
         No products match your search in this category.
       </div>`;
}

function showDetails(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  alert(
    `${product.name}\n` +
    `Active ingredient: ${product.ingredient}\n` +
    `${product.description}\n` +
    `Price: Pending verification\n\n` +
    `Product details and any alternative must be confirmed by the pharmacist.`
  );
}

function saveCart() {
  localStorage.setItem("ledosCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  saveCart();

  $("cartDrawer").classList.add("open");
  $("drawerBackdrop").classList.add("show");
}

function changeQty(id, difference) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;

  item.qty += difference;
  cart = cart.filter(entry => entry.qty > 0);

  saveCart();
}

function renderCart() {
  $("cartCount").textContent = cart.reduce(
    (total, item) => total + item.qty, 0
  );

  $("cartItems").innerHTML = cart.length
    ? cart.map(item => {
        const product = products.find(
          entry => entry.id === item.id
        );

        if (!product) return "";

        return `
          <div class="cart-line">
            <div>
              <strong>${escapeHTML(product.name)}</strong>
              <small>Price pending confirmation</small>

              <div class="qty-controls">
                <button type="button"
                  onclick="changeQty(${product.id}, -1)">−</button>

                ${item.qty}

                <button type="button"
                  onclick="changeQty(${product.id}, 1)">+</button>
              </div>
            </div>

            <button class="icon-button" type="button"
              onclick="changeQty(${product.id}, -${item.qty})">
              ×
            </button>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">Your cart is empty.</div>`;

  // Prices are not yet verified, so the displayed total is provisional.
  $("cartTotal").textContent = "Pending price confirmation";
  $("checkoutButton").disabled = cart.length === 0;
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("drawerBackdrop").classList.remove("show");
}

// Search products
$("searchInput").addEventListener("input", () => {
  const term = $("searchInput").value.trim().toLowerCase();

  if (activeCategory) {
    renderProducts();
    return;
  }

  if (!term) return;

  const match = products.find(product =>
    `${product.name} ${product.ingredient}`
      .toLowerCase()
      .includes(term)
  );

  if (match) {
    openCategory(match.category, term);
    $("searchInput").focus();
    $("searchInput").setSelectionRange(term.length, term.length);
  }
});

// Category and product controls
$("backToCategories").addEventListener("click", showCategories);
$("sortProducts").addEventListener("change", renderProducts);

// Cart controls
$("openCart").addEventListener("click", () => {
  $("cartDrawer").classList.add("open");
  $("drawerBackdrop").classList.add("show");
});

$("closeCart").addEventListener("click", closeCart);
$("drawerBackdrop").addEventListener("click", closeCart);

// Checkout controls
$("checkoutButton").addEventListener("click", () => {
  $("checkoutModal").classList.add("show");
});

$("closeCheckout").addEventListener("click", () => {
  $("checkoutModal").classList.remove("show");
});

$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  const customer = Object.fromEntries(
    new FormData(event.target)
  );

  const order = {
    reference: "LED-" + Date.now().toString().slice(-7),
    createdAt: new Date().toISOString(),
    customer,
    items: cart.map(item => {
      const product = products.find(
        entry => entry.id === item.id
      );

      return {
        id: item.id,
        qty: item.qty,
        product: product ? product.name : "Unknown product"
      };
    }),
    status: "Pending pharmacy confirmation"
  };

  let orders = [];

  try {
    orders = JSON.parse(
      localStorage.getItem("ledosOrders") || "[]"
    );

    if (!Array.isArray(orders)) orders = [];
  } catch {
    orders = [];
  }

  orders.push(order);
  localStorage.setItem("ledosOrders", JSON.stringify(orders));

  $("checkoutResult").textContent =
    `Request ${order.reference} saved in this browser only. ` +
    `Call +256 200 909 828 or +256 772 093 889 ` +
    `to confirm with LEDOS.`;

  cart = [];
  saveCart();
  event.target.reset();
});

// Start the website
$("year").textContent = new Date().getFullYear();

renderCategories();
renderCart();
