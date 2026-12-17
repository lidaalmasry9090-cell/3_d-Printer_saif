// رقم الواتساب الخاص بالمتجر (بصيغة مصر الدولية بدون + أو 00)
const WHATSAPP_NUMBER = "201102511772";

// صورة احتياطية في حال تعطل أي رابط أونلاين مستقبلاً
const FALLBACK_IMAGE =
  "https://media.printables.com/media/prints/106225/images/1059635_413f271a-7a5e-4efc-8597-defd139fc7a9/thumbs/inside/1280x960/jpg/all_2x_yellow.webp";

// الألوان المتاحة للطباعة
const AVAILABLE_COLORS = [
  { name: "أسود", hex: "#111827" },
  { name: "أبيض", hex: "#f8fafc" },
  { name: "رمادي", hex: "#64748b" },
  { name: "أزرق سماوي", hex: "#00e5ff" },
  { name: "أحمر", hex: "#ef4444" }
];

// قائمة المنتجات (14 منتج)
const products = [
  {
    id: 1,
    name: "علبة معيارية لبوردات الحوسبة والتبريد",
    category: "enclosures",
    categoryLabel: "علب إلكترونيات",
    price: 130,
    material: "PLA+ / PETG",
    size: "10 × 7 × 3.5 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://media.printables.com/media/prints/106225/images/1059635_413f271a-7a5e-4efc-8597-defd139fc7a9/thumbs/inside/1280x960/jpg/all_2x_yellow.webp",
    desc: "هاوسينج عملي بتركيب سريع ومنافذ واضحة لتنظيم المشاريع الإلكترونية."
  },
  {
    id: 2,
    name: "بوكس حماية بوردات تهوية كاملة",
    category: "enclosures",
    categoryLabel: "علب إلكترونيات",
    price: 110,
    material: "PLA+",
    size: "9.5 × 6.5 × 3 سم",
    time: "يوم عمل واحد",
    image:
      "https://media.printables.com/media/prints/106787/images/1063596_94eaf9dd-8f31-43bc-8198-626546b124ba/thumbs/inside/1280x960/jpg/front-open.webp",
    desc: "غطاء قابل للفتح بسهولة مع فتحات جانبية للكابلات والتهوية."
  },
  {
    id: 3,
    name: "ذراع وحامل تثبيت للكاميرات والقطع",
    category: "enclosures",
    categoryLabel: "علب إلكترونيات",
    price: 145,
    material: "PETG متين",
    size: "14 × 6 × 5 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://media.printables.com/media/prints/25205/images/253474_1adf9345-b79d-48f2-b24c-0c55fdc8cc62/thumbs/inside/1280x960/jpg/img_4315_25205.webp",
    desc: "ذراع تثبيت مرن وقوي لتوجيه الكاميرات أو الحساسات في الزاوية المطلوبة."
  },
  {
    id: 4,
    name: "حامل جداري لكاميرا المراقبة الصغيرة",
    category: "enclosures",
    categoryLabel: "علب إلكترونيات",
    price: 85,
    material: "PLA+ / PETG",
    size: "7 × 6 × 6 سم",
    time: "يوم عمل واحد",
    image:
      "https://media.printables.com/media/prints/257109/images/2304335_92e6faf2-a3e9-4703-96f9-68af2e5628e7/thumbs/inside/1280x960/png/large_display_ring_indoor_cam_mount_257109.webp",
    desc: "قاعدة تثبيت مدمجة تدي زاوية رؤية أعلى وأثبت على الحائط أو الرف."
  },
  {
    id: 5,
    name: "ميدالية مفاتيح بالاسم",
    category: "decor",
    categoryLabel: "ديكورات وميداليات",
    price: 45,
    material: "PLA ناعم عالية الدقة",
    size: "6.5 × 2.5 سم",
    time: "يوم عمل واحد",
    image:
      "https://i.etsystatic.com/41102546/r/il/c676c2/6957222546/il_1080xN.6957222546_h017.jpg",
    desc: "ميدالية مطبوعة ثلاثية الأبعاد باسمك أو اسم تحبه بخط واضح وأنيق."
  },
  {
    id: 6,
    name: "ميدالية مخصصة للشنط والمفاتيح",
    category: "decor",
    categoryLabel: "ديكورات وميداليات",
    price: 55,
    material: "PLA+",
    size: "6 × 3 سم",
    time: "يوم عمل واحد",
    image:
      "https://i.etsystatic.com/55887918/r/il/cdc080/7061677525/il_fullxfull.7061677525_5tje.jpg",
    desc: "تصميم مخصص بخامة خفيفة وقوية يناسب المفاتيح وشنط المدرسة والجامعة."
  },
  {
    id: 7,
    name: "أصيص زرع هندسي مفرغ",
    category: "decor",
    categoryLabel: "ديكورات وميداليات",
    price: 160,
    material: "PLA عالي الجودة",
    size: "12 × 11 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://media.printables.com/media/prints/5d69502e-0caf-49f4-aa2f-a7a205da2891/images/11557726_7467bdc0-51ad-4401-bff6-183ee1e1e74b_9c00da52-a0ea-4613-80a3-cfaa7e2b956c/thumbs/cover/800x800/jpg/d28-1.jpg",
    desc: "أصيص ديكور بنقشة هندسية حديثة للنباتات الصغيرة والعصاريات."
  },
  {
    id: 8,
    name: "أصيص زرع متعدد الأوجه للمكتب",
    category: "decor",
    categoryLabel: "ديكورات وميداليات",
    price: 135,
    material: "PLA",
    size: "10 × 9.5 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://i.etsystatic.com/39900100/r/il/54e923/8113281977/il_fullxfull.8113281977_dzkb.jpg",
    desc: "شكل هندسي بسيط وعصري يضيف لمسة مميزة للمكتب أو رف المكتبة."
  },
  {
    id: 9,
    name: "منظّم كابلات وشواحن للمكتب",
    category: "accessories",
    categoryLabel: "إكسسوارات",
    price: 60,
    material: "PLA+",
    size: "11 × 2.5 × 2 سم",
    time: "يوم عمل واحد",
    image:
      "https://makerworld.bblmw.com/makerworld/model/US7de962518a39c6/design/de0a5873db473bf2.jpg?x-oss-process=image/resize,w_1000/format,webp",
    desc: "يثبت كابلات الشحن والبيانات في مكانها ويمنع سقوطها خلف المكتب."
  },
  {
    id: 10,
    name: "حامل كابلات بمشبك لحافة المكتب",
    category: "accessories",
    categoryLabel: "إكسسوارات",
    price: 75,
    material: "PLA+ / PETG",
    size: "8 × 3 × 3.5 سم",
    time: "يوم عمل واحد",
    image:
      "https://makerworld.bblmw.com/makerworld/model/US603a5520109477/design/2025-11-16_ad36ae6dfc124.jpeg",
    desc: "يركب بسهولة على حافة المكتب لترتيب الكابلات اليومية في متناول إيدك."
  },
  {
    id: 11,
    name: "ستاند دراع تحكم ألعاب (Gaming)",
    category: "accessories",
    categoryLabel: "إكسسوارات",
    price: 150,
    material: "PLA+",
    size: "13 × 11 × 12 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://media.printables.com/media/prints/127977/images/1228066_a0eaba2f-b480-444b-b557-e043f8a1116e/thumbs/cover/800x800/jpg/pxl_20220127_161401435.jpg",
    desc: "حامل ثابت ومريح لدراعات البلايستيشن والإكس بوكس على مكتب الجيمنج."
  },
  {
    id: 12,
    name: "حامل دراعات مزدوج للجيمنج",
    category: "accessories",
    categoryLabel: "إكسسوارات",
    price: 185,
    material: "PLA+",
    size: "18 × 12 × 11 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://media.printables.com/media/prints/209988/images/1926878_e355f2e3-2ab3-4e96-b7f0-bad1771baec6/thumbs/inside/1280x960/jpg/xbox-controller-couch-view-front.webp",
    desc: "تصميم عملي لحفظ الدراعات بشكل منظم وحمايتها من الخدوش والوقوع."
  },
  {
    id: 13,
    name: "مقلمة مكتب هندسية عصرية",
    category: "desk",
    categoryLabel: "مكتب ومذاكرة",
    price: 115,
    material: "PLA",
    size: "10 × 10 × 11 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://media.printables.com/media/prints/e7fae17f-e5d5-4bb9-beab-71f1ebad440d/images/9628146_49b15b68-29eb-4fda-b484-375ddb635f29_988216d2-a1d3-485c-be6a-3394958f7580/thumbs/inside/1280x960/png/elongated-hexagon-kumiko-desk-organizer-8.webp",
    desc: "منظّم أقلام وأدوات مكتبية بنقشة هندسية جذابة للمذاكرة والعمل."
  },
  {
    id: 14,
    name: "منظّم أدوات ومذاكرة للمكتب",
    category: "desk",
    categoryLabel: "مكتب ومذاكرة",
    price: 125,
    material: "PLA+",
    size: "12 × 10 × 10 سم",
    time: "1 - 2 يوم عمل",
    image:
      "https://makerworld.bblmw.com/makerworld/model/US8fe7782fe9765d/design/2025-03-16_2e3397ea9b2ee.png?x-oss-process=image/resize,w_1000/format,webp",
    desc: "يجمع الأقلام والمساطر والأدوات الصغيرة في مكان واحد بشكل مرتب."
  }
];

// تحميل السلة المحفوظة من localStorage
let cart = JSON.parse(localStorage.getItem("layerlab_cart") || "[]");
let activeCategory = "all";
let searchQuery = "";
let selectedProduct = null;
let selectedColor = AVAILABLE_COLORS[0].name;
let modalQty = 1;

// عناصر الصفحة
const productsGrid = document.getElementById("productsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const shipNameInput = document.getElementById("shipName");
const shipAddressInput = document.getElementById("shipAddress");

const modalOverlay = document.getElementById("productModalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImg = document.getElementById("modalImg");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDesc = document.getElementById("modalDesc");
const modalMaterial = document.getElementById("modalMaterial");
const modalSize = document.getElementById("modalSize");
const modalTime = document.getElementById("modalTime");
const modalColors = document.getElementById("modalColors");
const modalQtyMinus = document.getElementById("modalQtyMinus");
const modalQtyPlus = document.getElementById("modalQtyPlus");
const modalQtyVal = document.getElementById("modalQtyVal");
const modalAddBtn = document.getElementById("modalAddBtn");

const customOrderForm = document.getElementById("customOrderForm");
const toast = document.getElementById("toast");

function saveCart() {
  localStorage.setItem("layerlab_cart", JSON.stringify(cart));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// عرض المنتجات مع الفلترة والبحث
function renderProducts() {
  const filtered = products.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      item.name.includes(searchQuery) ||
      item.desc.includes(searchQuery) ||
      item.categoryLabel.includes(searchQuery);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<p class="no-results">مفيش منتجات مطابقة لبحثك حالياً.</p>`;
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <div class="product-card">
        <div class="product-thumb" onclick="openProductModal(${product.id})" title="اضغط لعرض التفاصيل">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          />
        </div>
        <div class="product-body">
          <span class="product-category">${product.categoryLabel}</span>
          <h3 class="product-title" onclick="openProductModal(${product.id})">${product.name}</h3>
          <p class="product-desc">${product.desc}</p>
          <div class="product-footer">
            <span class="price">${product.price} ج.م</span>
            <button class="btn btn-primary" onclick="openProductModal(${product.id})">
              اختر اللون / اطلب
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

// نافذة تفاصيل المنتج (Quick View)
function openProductModal(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  selectedProduct = product;
  selectedColor = AVAILABLE_COLORS[0].name;
  modalQty = 1;

  modalImg.src = product.image;
  modalImg.alt = product.name;
  modalImg.onerror = () => {
    modalImg.onerror = null;
    modalImg.src = FALLBACK_IMAGE;
  };
  modalCategory.textContent = product.categoryLabel;
  modalTitle.textContent = product.name;
  modalPrice.textContent = `${product.price} ج.م`;
  modalDesc.textContent = product.desc;
  modalMaterial.textContent = product.material;
  modalSize.textContent = product.size;
  modalTime.textContent = product.time;
  modalQtyVal.textContent = modalQty;

  modalColors.innerHTML = AVAILABLE_COLORS.map(
    (c, idx) => `
      <button
        type="button"
        class="swatch-btn ${idx === 0 ? "active" : ""}"
        style="background:${c.hex}"
        title="${c.name}"
        aria-label="${c.name}"
        onclick="selectColor(this, '${c.name}')"
      ></button>
    `
  ).join("");

  modalOverlay.classList.add("open");
}

function selectColor(btn, colorName) {
  selectedColor = colorName;
  modalColors.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

function closeProductModal() {
  modalOverlay.classList.remove("open");
}

closeModalBtn.addEventListener("click", closeProductModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeProductModal();
});

modalQtyMinus.addEventListener("click", () => {
  if (modalQty > 1) {
    modalQty -= 1;
    modalQtyVal.textContent = modalQty;
  }
});

modalQtyPlus.addEventListener("click", () => {
  modalQty += 1;
  modalQtyVal.textContent = modalQty;
});

modalAddBtn.addEventListener("click", () => {
  if (!selectedProduct) return;

  const key = `${selectedProduct.id}-${selectedColor}`;
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += modalQty;
  } else {
    cart.push({
      key,
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      color: selectedColor,
      qty: modalQty
    });
  }

  saveCart();
  updateCartUI();
  closeProductModal();
  showToast(`تمت إضافة "${selectedProduct.name}" (${selectedColor}) للسلة`);
});

// إدارة السلة
function changeQty(key, delta) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== key);
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalCount;
  cartTotal.textContent = `${totalPrice} ج.م`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">السلة فاضية حالياً.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="cart-item-meta">اللون: ${item.color}</span>
          <span class="cart-item-price">${item.price * item.qty} ج.م</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${item.key}', -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// إتمام الطلب عبر واتساب مع بيانات الشحن
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("السلة فاضية! أضف منتج أولاً.");
    return;
  }

  const shipName = shipNameInput.value.trim();
  const shipAddress = shipAddressInput.value.trim();

  if (!shipName) {
    showToast("من فضلك اكتب اسمك في خانة بيانات الشحن.");
    shipNameInput.focus();
    return;
  }

  const lines = cart.map(
    (item) => `• ${item.name} (لون: ${item.color}) × ${item.qty} = ${item.price * item.qty} ج.م`
  );
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const message =
    `مرحباً LayerLab 3D، عايز أطلب المنتجات دي:\n\n` +
    lines.join("\n") +
    `\n\nالإجمالي: ${totalPrice} ج.م\n` +
    `الاسم: ${shipName}\n` +
    `العنوان: ${shipAddress || "سيتم تحديده في الشات"}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

// إرسال طلب طباعة مخصص عبر واتساب
customOrderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const color = document.getElementById("custColor").value;
  const details = document.getElementById("custDetails").value.trim();

  const message =
    `مرحباً LayerLab 3D، عندي طلب طباعة مخصص:\n\n` +
    `الاسم: ${name}\n` +
    `اللون المطلوب: ${color}\n` +
    `التفاصيل: ${details}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
  customOrderForm.reset();
  showToast("تم فتح الواتساب لإرسال طلبك!");
});

// تشغيل العرض وتحديث السلة المحفوظة عند فتح الموقع
renderProducts();
updateCartUI();