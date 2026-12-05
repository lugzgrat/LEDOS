// LEDOS MEDICAL CENTRE LIMITED
// Storefront catalogue and shopping cart
const API_URL = "https://ledos-pharmacy-api.lugemdeogratius.workers.dev";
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


// LEDOS MEDICAL CENTRE LIMITED
// COMPLETE PRODUCT IMAGE LINKS — 80 PRODUCTS

const productImageLinks = {
  // 1–10: PAIN RELIEF
  1: "https://www.eahealth.org/sites/www.eahealth.org/files/styles/800-16x9/public/content/product/images/2018-07-22/N2.jpg?itok=0_AAnwiR",
  2: "https://www.kpi.co.ug/wp-content/uploads/2020/08/analgesics13.jpg",
  3: "https://www.yliopistonverkkoapteekki.fi/WebRoot/KYA/Shops/KYA/4DBB/9A1C/733E/1832/1D94/0A28/1051/20D2/Aspirin_500mg_pakkaus_100_tabl_yliopistonverkkoapteekki.jpg",
  4: "https://www.kpi.co.ug/wp-content/uploads/2020/08/analgesics10.jpg",
  5: "https://www.theindependentpharmacy.co.uk/_next/image?q=75&url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fzbeduy22%2Fproduction%2F37e53106c22b94f19a88be136739287bcc74a2e4-926x926.jpg%3Fq%3D100%26auto%3Dformat&w=1920",
  6: "https://shop.rowlandspharmacy.co.uk/cdn/shop/files/NumarkParacetamolSuspension6_250mg5ml80ml.jpg?v=1748421383&width=500",
  7: "https://www.mavidgroup.co.ug/assets/images/products/fluvid-img.png",
  8: "https://cdn11.bigcommerce.com/s-dmb1ykvg7m/images/stencil/1280x1280/products/31356/9467/voltaren__90853.1607586142.jpg?c=2",
  9: "https://www.advacarepharma.com/static/bd2089da4e8c37aa3f4913b644e0dc50/323c6/mefenamic-acid-capsules-box.png",
  10: "https://www.merlin-medical.co.uk/medias/1200Wx1200H-178246-Primary?context=bWFzdGVyfGltYWdlc3w5NTY0OXxpbWFnZS9qcGVnfGFEVXlMMmhsTVM4eE1ERTVNamcwTnpZd01UWTVOQzh4TWpBd1YzZ3hNakF3U0Y4eE56Z3lORFpmVUhKcGJXRnllUXw5N2I4ZmQ3YTQ0MWI3MmE3YzJjMjYwZDVjYTdjMzMxMTViMzk3NGNmMDg3MGRlZjI5MjNiYmEwYzBlMGVlZDYx",

  // 11–20: ANTIBIOTICS
  11: "https://www.kpi.co.ug/wp-content/uploads/2020/08/micro10.jpg",
  12: "https://www.kpi.co.ug/wp-content/uploads/2020/08/micro9.jpg",
  13: "https://cdn.sanity.io/images/zbeduy22/production/217e78875581bdda9e1de06a2fe5626c96bebb53-600x600.jpg",
  14: "https://gishenpharmacy.org/assets/img/products/CIPROFLOXACIN.jpg",
  15: "https://www.meldinpharma.com/web/image/product.template/1795/image_1024?unique=851bb78",
  16: "https://www.kpi.co.ug/wp-content/uploads/2020/08/micro2.jpg",
  17: "https://www.ddgroup.com/globalassets/productimages/nap030/nap030_1.jpg",
  18: "https://ql.thuocchuan.vn/storage/app/sanpham/4932045_08-09-31-06022025.jpg",
  19: "https://www.meldinpharma.com/web/image/product.template/6291/image_1024?unique=5b3558e",
  20: "https://www.kpi.co.ug/wp-content/uploads/2020/08/micro3.jpg",

  // 21–30: VITAMINS & SUPPLEMENTS
  21: "https://www.faces.sa/dw/image/v2/BJSM_PRD/on/demandware.static/-/Sites-faces-mirakl-master-catalog/default/dw3d616cee/images/hi-res/8a5c17b3237f42b187303a5031831e9a.jpg?sh=800&sw=800",
  22: "https://www.chemist.net/media/catalog/product/v/a/valupak_vitamin_d3_1000iu_capsules_30s.jpg",
  23: "https://pharmily.co.ke/storage/files/2024/05/13/pharmily.co.ke_Vitamins_Vitamin_B_Complex_60_Tablets.jpg",
  24: "https://fukanghealthcareuganda.com/wp-content/uploads/elementor/thumbs/Multivitamin-removebg-preview-1-q9woonz98hrbl1x40c80zidiktwxchwlkc7y0lycco.png",
  25: "https://www.wellnessdistrict.co.uk/cdn/shop/files/VP573_1200x1200.png?v=1761942855",
  26: "https://www.chemistdirect.com.au/media/catalog/product/b/l/blackmores_vitamin_b12_tab_x_75_1.jpg?bg-color=255&quality=80",
  27: "https://manesolpharmacy.com/storage/app/public/product/meta/2026-03-04-69a896c406d2e.webp",
  28: "https://images.pharmaplus.co.ke/images/700_x_700/F0142.webp",
  29: "https://images.hollandandbarrettimages.co.uk/productimages/HB/724/100644_A.png",
  30: "https://gleinmed.com/cdn/shop/products/AQUADAYVITAMINAGLEINPHARMA00004.webp?v=1713863593",

  // 31–40: COLD & FLU
  31: "https://www.mavidgroup.co.ug/assets/images/products/fluvid-img.png",
  32: "https://www.meldinpharma.com/web/image/product.template/7604/image_1024?unique=9fd8e0a",
  33: "https://kaisarpharmacy.com/cdn/shop/products/c1602d05bf9c36aa84ba87ef3918bb5a.jpg?v=1689916106&width=1946",
  34: "https://api.pharmaplus.co.ke/images/cold%20and%20flu/strepsils-honey-and-lemon-16-lozenges.jpg",
  35: "https://chemcarepharmacy.com/cdn/shop/files/aphsalinenasal.jpg?v=1712038217",
  36: "https://groceries.morrisons.com/images-v3/4b85987b-1398-4173-a0c1-3546047c9d74/ef4ad28c-4a09-4289-a42c-3120bcfeaf1a/640x640.jpg",
  37: "https://www.kpi.co.ug/wp-content/uploads/2020/08/flu1.jpg",
  38: "https://kjefbicetlxsoahelwix.supabase.co/storage/v1/object/public/products/lemsip-cold-ampamp-flu-sachets-10s.webp",
  39: "https://cdn11.bigcommerce.com/s-dru0n5qi4q/images/stencil/960w/products/2596/7525/Loratadine-10__85186.1660264579.jpg?c=1",
  40: "https://i5.walmartimages.com/seo/Dop-Chest-Rub-2-5-Oz_76a65d3d-7d6c-4c3d-bcc2-a6cbc6eac3c0.8bbd13cb5c8bce1785360013184be859.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768",

  // 41–50: DIGESTIVE HEALTH
  41: "https://www.meldinpharma.com/web/image/product.product/7434/image_1024/%5BPRK-15%5D%20ORS%20Flavoured%2025%27s%20%28PRG%29?unique=851bb78",
  42: "https://wellonapharma.com/admincms/product_img/product_resize_img/zinc-sulphate-tablet_1536934053.jpg",
  43: "https://superformulations.com/wp-content/uploads/2024/08/46.png",
  44: "https://www.farmaciauno.it/media/catalog/product/cache/e403028fbb11a478ce331f156d2022fa/0/2/024352039.jpg",
  45: "https://www.amkamed.com/web/image/product.product/1084/image_1920?unique=5d9e185",
  46: "https://www.simplymedsonline.co.uk/storage/products/5390/images/product-7426409711648041715.png",
  47: "https://ixxilon.mauve.de/700/01418925_2.jpg",
  48: "https://ehealth.ritemed.com.ph/cdn/shop/files/RMBISACODYL5MGTAB-Front.webp?v=1739413351&width=416",
  49: "https://www.maximed.co.za/cdn/shop/files/EntiroProbiotic30Capsules_450x450.jpg?v=1706099848",
  50: "https://shop.vaidspharmacy.co.za/cdn/shop/files/vitatech-digestive-enzymes-tablets-30s-484480.webp?v=1747045251",

  // 51–60: SKIN CARE
  51: "https://cdn-881a96c5-a77b871b.commercebuild.com/e5679379b58995ada200c19806353331/contents/z-Hydrocortisone_Creams/1139_hydrocortisone_BX_tube_.png",
  52: "https://www.imres.nl/media/products/13525.jpg",
  53: "https://cpimg.tistatic.com/4391031/b/4/miconazole-cream.jpg",
  54: "https://cdn01.pharmeasy.in/dam/products_otc/B36597/canesten-antifungal-dusting-powder-5-in-1-relief-formula-for-fungal-and-skin-infection-50gm-2-1677661485.jpg?dim=1200x1200&q=75",
  55: "https://upolife.com/cdn/shop/files/bepanthen-30g-03.jpg?v=1772395720&width=1000",
  56: "https://clicks.co.za/medias/?context=bWFzdGVyfHByb2R1Y3QtaW1hZ2VzfDk5MjU3fGltYWdlL2pwZWd8Y0hKdlpIVmpkQzFwYldGblpYTXZhRFZoTDJnMllTOHhNRE00TmpVMk1qTTFNVEV6TkM1cWNHY3wyZTVhYWJjZmM4Yjk3ZWFkNGRkYTc2YmY2YzU1NGJmNzUwMDE0ODAyM2Q1ZTI3MjU0YTgyZWNiMTkzNWQ0OWQz",
  57: "https://i.ebayimg.com/images/g/JmgAAOSwaERjEZez/s-l1200.png",
  58: "https://medecify.com/storage/2025/08/B-DD-ACC-D-C-3000x3265.jpeg",
  59: "https://www.dermaxgen.com/cdn/shop/files/Dermaxgen-Sunscreen-Lotion-Broad-Spectrum-SPF-50-Lightweight-Non-Greasy-Sun-Protection-All-Skin-Types-Hydrates-Shields-UVA-UVB-Water-Resistant-Covera_120328f2-87c6-4ba8-9608-66a993b79_1120x.jpg?v=1727272338",
  60: "https://kuludonline.com/cdn/shop/files/67594_19a2bb90-452a-46f4-ae00-bc436347edfc.jpg?v=1749650455",

  // 61–70: MOTHER & BABY
  61: "https://sifsaf.com/sites/default/files/styles/canvas_scale_height_900/public/pampers_1_21_diapers_new_baby_3.jpg?itok=baOdwxaG",
  62: "https://www.bigw.com.au/medias/sys_master/images/images/hab/h93/99497163784222.jpg",
  63: "https://bk.shajgoj.com/storage/2022/10/ASDA-Little-Angels-Bubble-Bath-amp-Wash.jpg",
  64: "https://media.allonline.7eleven.co.th/pdmain/351523_01_Johnsons.jpg",
  65: "https://idapharmacy.shop/cdn/shop/products/VaselineBabyHealingPetroleumJelly_800x.png?v=1604443978",
  66: "https://media.naheed.pk/catalog/product/cache/2f2d0cb0c5f92580479e8350be94f387/i/u/iu1097591-2.jpg",
  67: "https://babiesrus.com.au/cdn/shop/files/9e4f8de41453e7893ed37b7107441e0734fa364d4bdef421fc2b5c750258faf4.jpg?v=1718276902&width=1500",
  68: "https://clicks.co.za/medias/?context=bWFzdGVyfHByb2R1Y3QtaW1hZ2VzfDI1MjIxMXxpbWFnZS9qcGVnfHByb2R1Y3QtaW1hZ2VzL2hlMS9oNTUvMTAzODY0NjEwNjUyNDYuanBnfGU3MmRlNWMxZDM1ODVmMGRhMzk3NjU1YWYyZmU4ZDkyZjkyNWE0MmQz",
  69: "https://cache.rossmann.hu/asset/5060062991000_163412_fklhio_5_e_png_8b38d86a.png",
  70: "https://callanspharmacy.ie/cdn/shop/products/sudocrem-nappy-rash-cream-60g-tub_530x%402x.jpg?v=1695469462",

  // 71–80: FIRST AID
  71: "https://cdn.salla.sa/qVbqW/fe90ecaf-700a-4031-86ef-7495e3b3f9d6-1000x1000-eNKX8wyn3zlV3HHQsT3B5lg5auclLy53AId5ABHg.jpg",
  72: "https://images.apteka.ru/original_634583a7-2a1c-40d9-aa3d-bc66eba3915f.webp",
  73: "https://a.allegroimg.com/original/110a8c/c933ec2a4f48be7e862a85960a1b/GAZIKI-DO-DEZYNFEKCJI-NASACZONE-ALKOHOLEM-ANTYBAKTERYJNE-65mmx56mm-DUZE",
  74: "https://i5.walmartimages.com/seo/MEDPRIDE-Sterile-Gauze-Pads-for-Wound-Dressing-First-Aid-Kit-4-x-4-100-Pack_941d3f14-41e5-4f31-afe8-e4c0461f3e98.de7c242b89f5f22d069893ccfb221d0e.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
  75: "https://guardian.com.sg/media/catalog/product/6/d/6db84ccffcb8feff2ffd09c851da470f56be575bc5666483287d547ab453829a.jpeg?bg-color=255%2C255%2C255&fit=bounds&height=&optimize=high&width=",
  76: "https://internationalsafety.s3.amazonaws.com/uploads/sku_image/image/247597/AAB50.png",
  77: "https://121pharmacy.co.uk/cdn/shop/files/mm1530-125_grande.webp?v=1737731456",
  78: "https://med365.co.za/cdn/shop/files/Healthease_Cotton_Wool_Roll_100g_7117316d-9cf3-48b5-be1e-8080ee8cb273_1200x1200.jpg?v=1750944704",
  79: "https://tacmedaustralia.com.au/cdn/shop/files/AGNPF01-S_01_1000px_ad8b23a42defc72a6bd93465dd490e45_fb36d3f7-103a-4c46-8da7-6e63a8c29be4.webp?v=1751331037&width=1080",
  80: "https://down-my.img.susercontent.com/file/sg-11134201-22090-7q91fynsb1hvc8"
};

// APPLY THE IMAGE LINKS TO ALL 80 PRODUCTS
products = products.map(product => ({
  ...product,
  image: productImageLinks[product.id] || product.image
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

const deletedProductIds = JSON.parse(
  localStorage.getItem("ledosDeletedProducts") || "[]"
).map(String);

products = products.filter(
  product => !deletedProductIds.includes(String(product.id))
);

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
