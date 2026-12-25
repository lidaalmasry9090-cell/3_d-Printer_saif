const WHATSAPP_PHONE = "201000000000";

const PRODUCTS = [
  { id: 1, title: "علبة Raspberry Pi / إلكترونيات", category: "electronics", catLabel: "علب إلكترونيات", material: "PETG / ABS", priceNum: 140, img: "https://media.printables.com/media/prints/106225/images/1059635_413f271a-7a5e-4efc-8597-defd139fc319/thumbs/inside/1280x960/png/raspberry-pi-4-case-yellow.webp", desc: "علبة محكمة مع فتحات تهوية ومسامير تثبيت دقيقة مصممة لحماية البوردات." },
  { id: 2, title: "غلاف باور بانك Type-C مخصص", category: "electronics", catLabel: "علب إلكترونيات", material: "PETG", priceNum: 120, img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80", desc: "تصميم مخصص على مقاس بطاريات الليثيوم وبوردة الشحن TP4056." },
  { id: 3, title: "ميداليات بالاسم مفرغة / بارزة", category: "gifts", catLabel: "ميداليات وهدايا", material: "PLA / PLA+", priceNum: 45, img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80", desc: "ميداليات مصممة خصيصاً باسمك أو لوجو مشروعك بألوان متعددة." },
  { id: 4, title: "منظم مكتب هندسي عصري", category: "decor", catLabel: "ديكورات ومكتب", material: "PLA+", priceNum: 160, img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80", desc: "منظم أنيق للأقلام والفلاشات والأدوات المكتبية." },
  { id: 5, title: "شاسيه روبوت وعربة تحكم", category: "projects", catLabel: "مشاريع وروبوتات", material: "PETG / ABS", priceNum: 240, img: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=800&q=80", desc: "أجزاء ميكانيكية وشاسيهات خفيفة ومتينة لمشاريع التخرج." },
  { id: 6, title: "ديكور ومجسمات مودرن", category: "decor", catLabel: "ديكورات ومكتب", material: "PLA", priceNum: 130, img: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80", desc: "فازات وديكورات ثلاثية الأبعاد بخطوط انسيابية." },
  { id: 7, title: "تروس وحوامل ميكانيكية", category: "projects", catLabel: "مشاريع وروبوتات", material: "ABS / ASA", priceNum: 95, img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80", desc: "تروس وقطع غيار وحوامل ميكانيكية تتحمل الجهد والحرارة." },
  { id: 8, title: "لوحة اسم ومجسم هدية مخصص", category: "gifts", catLabel: "ميداليات وهدايا", material: "PLA+", priceNum: 110, img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80", desc: "لوحات أسماء بارزة للمكاتب والهدايا الشخصية." }
];

document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const drawer = document.getElementById("cart-drawer");
  const toast = document.getElementById("toast");

  const showToast = (msg = "تم نسخ ملخص الطلب بنجاح ✓") => {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  };

  const updateCart = () => {
    const itemsEl = document.getElementById("cart-items");
    document.getElementById("cart-count").textContent = cart.length;
    itemsEl.innerHTML = cart.map((it, idx) => `
      <div class="cart-item">
        <div><strong>${it.title}</strong><br><small>${it.price} ج.م</small></div>
        <button data-idx="${idx}" class="btn btn-ghost btn-sm rm-item">حذف</button>
      </div>
    `).join("") || "<p style='color:#94a3b8'>السلة فارغة حالياً.</p>";
    itemsEl.querySelectorAll(".rm-item").forEach((b) => {
      b.onclick = () => { cart.splice(+b.dataset.idx, 1); updateCart(); };
    });
    const total = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById("cart-total").textContent = `${total} ج.م`;
  };
  updateCart();

  document.getElementById("open-cart-btn").onclick = () => drawer.classList.add("open");
  document.getElementById("close-cart-btn").onclick = () => drawer.classList.remove("open");

  // Reticle Cursor
  const reticle = document.getElementById("cursor-reticle");
  window.addEventListener("mousemove", (e) => {
    reticle.style.left = `${e.clientX}px`;
    reticle.style.top = `${e.clientY}px`;
  });

  // Canvas Particles
  const canvas = document.getElementById("bg-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w, h, pts;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      pts = Array.from({ length: Math.min(44, Math.floor(w / 30)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45, r: Math.random() * 2 + 1
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = "rgba(250,204,21,0.45)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 125) {
            ctx.strokeStyle = `rgba(250,204,21,${(1 - d / 125) * 0.14})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    };
    resize(); window.addEventListener("resize", resize); draw();
  }

  // Progress + Menu
  const progress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
  });
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuToggle?.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  // Typewriter
  const words = ["علب إلكترونيات", "مشاريع تخرج", "باور بانك مخصص", "هدايا بالاسم"];
  const typeEl = document.getElementById("typewriter");
  let wi = 0, ci = 0, del = false;
  (function loop() {
    const w = words[wi];
    typeEl.textContent = w.slice(0, ci);
    if (!del && ci < w.length) { ci++; setTimeout(loop, 90); }
    else if (del && ci > 0) { ci--; setTimeout(loop, 45); }
    else { del = !del; if (!del) wi = (wi + 1) % words.length; setTimeout(loop, del ? 1250 : 260); }
  })();

  // 3D Wireframe Box
  const c3d = document.getElementById("box-3d-canvas");
  const ctx3d = c3d.getContext("2d");
  const rL = document.getElementById("r-l"), rW = document.getElementById("r-w"), rH = document.getElementById("r-h"), rColor = document.getElementById("r-color");
  let rotX = 0.55, rotY = 0.7, drag = false, lx = 0, ly = 0;
  c3d.addEventListener("pointerdown", (e) => { drag = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener("pointerup", () => { drag = false; });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    rotY += (e.clientX - lx) * 0.012; rotX += (e.clientY - ly) * 0.012; lx = e.clientX; ly = e.clientY;
  });
  (function render3D() {
    const l = +rL.value, w = +rW.value, h = +rH.value;
    document.getElementById("v-l").textContent = l;
    document.getElementById("v-w").textContent = w;
    document.getElementById("v-h").textContent = h;
    if (!drag) rotY += 0.008;
    const sx = l * 1.1, sy = h * 1.3, sz = w * 1.1;
    const pts = [[-sx,-sy,-sz],[sx,-sy,-sz],[sx,sy,-sz],[-sx,sy,-sz],[-sx,-sy,sz],[sx,-sy,sz],[sx,sy,sz],[-sx,sy,sz]].map(([x,y,z]) => {
      const cy = Math.cos(rotY), syy = Math.sin(rotY), x1 = x * cy - z * syy, z1 = x * syy + z * cy;
      const cx = Math.cos(rotX), sxx = Math.sin(rotX), y1 = y * cx - z1 * sxx, z2 = y * sxx + z1 * cx;
      const fov = 360 / (360 + z2);
      return [c3d.width / 2 + x1 * fov, c3d.height / 2 + y1 * fov];
    });
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    ctx3d.clearRect(0, 0, c3d.width, c3d.height);
    ctx3d.strokeStyle = rColor.value; ctx3d.lineWidth = 2.4;
    edges.forEach(([a,b]) => { ctx3d.beginPath(); ctx3d.moveTo(...pts[a]); ctx3d.lineTo(...pts[b]); ctx3d.stroke(); });
    requestAnimationFrame(render3D);
  })();

  document.getElementById("add-custom-box-btn").onclick = () => {
    cart.push({ title: `علبة مخصصة (${rL.value}×${rW.value}×${rH.value}mm)`, price: 180 });
    updateCart(); drawer.classList.add("open"); showToast("تمت إضافة العلبة للسلة ✓");
  };

  // Products + Modal
  const grid = document.getElementById("products-grid");
  const emptyMsg = document.getElementById("empty-msg");
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("product-sort");
  const modal = document.getElementById("product-modal");
  const colorNameEl = document.getElementById("selected-color-name");
  let selectedColor = "أسود مطفي", activeCategory = "all", currentProduct = null;

  document.querySelectorAll("#modal-swatches .swatch").forEach((sw) => {
    sw.onclick = () => {
      document.querySelectorAll("#modal-swatches .swatch").forEach((s) => s.classList.remove("active"));
      sw.classList.add("active");
      selectedColor = sw.dataset.color; colorNameEl.textContent = selectedColor;
    };
  });

  const attachFX = () => {
    document.querySelectorAll(".spotlight").forEach((el) => {
      el.onmousemove = (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      };
    });
    document.querySelectorAll(".tilt-card").forEach((c) => {
      c.onmousemove = (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      };
      c.onmouseleave = () => (c.style.transform = "");
    });
  };

  const renderProducts = () => {
    const q = (searchInput.value || "").trim().toLowerCase();
    let list = PRODUCTS.filter((p) => (activeCategory === "all" || p.category === activeCategory) && (!q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
    if (sortSelect.value === "price-asc") list.sort((a,b) => a.priceNum - b.priceNum);
    if (sortSelect.value === "price-desc") list.sort((a,b) => b.priceNum - a.priceNum);
    grid.innerHTML = "";
    emptyMsg.hidden = list.length > 0;
    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = "product-card spotlight tilt-card reveal active";
      card.innerHTML = `
        <div class="product-img-wrap"><img src="${p.img}" alt="${p.title}" loading="lazy" /><span class="product-badge">${p.catLabel}</span></div>
        <div class="product-body"><h3>${p.title}</h3><p>${p.desc}</p><div class="product-footer"><span class="product-price">يبدأ من ${p.priceNum} ج.م</span><span class="product-view">التفاصيل ←</span></div></div>
      `;
      card.onclick = () => {
        currentProduct = p;
        document.getElementById("modal-img").src = p.img;
        document.getElementById("modal-cat").textContent = p.catLabel;
        document.getElementById("modal-title").textContent = p.title;
        document.getElementById("modal-desc").textContent = p.desc;
        document.getElementById("modal-mat").textContent = p.material;
        document.getElementById("modal-price").textContent = `${p.priceNum} ج.م`;
        modal.classList.add("open");
      };
      grid.appendChild(card);
    });
    attachFX();
  };

  document.querySelectorAll("#product-filters .filter-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll("#product-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active"); activeCategory = btn.dataset.filter; renderProducts();
    };
  });
  searchInput.oninput = sortSelect.onchange = renderProducts;
  renderProducts();

  document.getElementById("modal-close").onclick = () => modal.classList.remove("open");
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };
  document.getElementById("modal-add-cart").onclick = () => {
    if (!currentProduct) return;
    cart.push({ title: `${currentProduct.title} (${selectedColor})`, price: currentProduct.priceNum });
    updateCart(); modal.classList.remove("open"); drawer.classList.add("open"); showToast("تمت الإضافة للسلة ✓");
  };
  document.getElementById("modal-whatsapp").onclick = () => {
    if (!currentProduct) return;
    const msg = `أهلاً LayerLab 3D، أرغب في طلب:\n- المنتج: ${currentProduct.title}\n- الخامة: ${currentProduct.material}\n- اللون: ${selectedColor}\n- السعر: ${currentProduct.priceNum} ج.م`;
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  // Materials Filter
  document.querySelectorAll("#material-filters .filter-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll("#material-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      document.querySelectorAll(".mat-card").forEach((c) => c.classList.toggle("hidden", !(f === "all" || c.dataset.category === f)));
    };
  });

  // Before/After
  const baSlider = document.getElementById("ba-slider"), baOverlay = document.getElementById("ba-overlay");
  baSlider.oninput = () => { baOverlay.style.width = `${baSlider.value}%`; };

  // Reveal + Counters
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        entry.target.querySelectorAll(".counter").forEach((cnt) => {
          if (cnt.dataset.done) return; cnt.dataset.done = "1";
          const t = +cnt.dataset.target; let c = 0; const s = Math.max(1, Math.ceil(t / 40));
          const tm = setInterval(() => { c += s; if (c >= t) { cnt.textContent = t; clearInterval(tm); } else cnt.textContent = c; }, 25);
        });
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

  // Calculator + Telemetry
  const dimL = document.getElementById("dim-l"), dimW = document.getElementById("dim-w"), dimH = document.getElementById("dim-h");
  const fitBadge = document.getElementById("fit-badge"), typeSelect = document.getElementById("calc-type");
  const sizeSelect = document.getElementById("calc-size"), matSelect = document.getElementById("calc-material");
  const infillSelect = document.getElementById("calc-infill"), qtyInput = document.getElementById("calc-qty");
  const priceEl = document.getElementById("estimated-price"), qtyNote = document.getElementById("qty-note");

  function buildCalc() {
    const [mat, nz, bed, layer, mult] = matSelect.value.split("|");
    document.getElementById("tel-mat").textContent = mat;
    document.getElementById("tel-nozzle").textContent = `${nz}°C`;
    document.getElementById("tel-bed").textContent = `${bed}°C`;
    document.getElementById("tel-layer").textContent = `${layer}mm`;

    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const total = Math.round((+sizeSelect.value * +mult * +infillSelect.value) * qty + +typeSelect.value);
    priceEl.textContent = total.toLocaleString("en-US");
    qtyNote.textContent = qty === 1 ? "لقطعة واحدة • السعر النهائي يُؤكد بعد مراجعة الوزن." : `لعدد ${qty} قطع • السعر النهائي يُؤكد بعد مراجعة الوزن.`;
    const dims = (dimL.value || dimW.value || dimH.value) ? `\n- الأبعاد: ${dimL.value || "-"}×${dimW.value || "-"}×${dimH.value || "-"} mm` : "";
    const msg = `أهلاً LayerLab 3D، طلب طباعة:\n- النوع: ${typeSelect.options[typeSelect.selectedIndex].text}\n- الحجم: ${sizeSelect.options[sizeSelect.selectedIndex].text}${dims}\n- الخامة: ${mat}\n- الحشو: ${infillSelect.options[infillSelect.selectedIndex].text}\n- الكمية: ${qty}\n- السعر التقديري: ${total} ج.م`;
    return { total, mat, msg };
  }

  [dimL, dimW, dimH].forEach((el) => el.addEventListener("input", () => {
    const maxD = Math.max(+dimL.value || 0, +dimW.value || 0, +dimH.value || 0);
    if (!maxD) { fitBadge.textContent = "تلميح: اكتب أبعاد البوردة لتحديد فئة الحجم تلقائياً."; return; }
    sizeSelect.value = maxD <= 50 ? "60" : maxD <= 120 ? "140" : "280";
    fitBadge.textContent = `الأبعاد (${dimL.value || 0}×${dimW.value || 0}×${dimH.value || 0} mm) ← تم ضبط الفئة تلقائياً`;
    buildCalc();
  }));
  [typeSelect, sizeSelect, matSelect, infillSelect].forEach((el) => el.addEventListener("change", buildCalc));
  qtyInput.addEventListener("input", buildCalc);
  buildCalc();

  document.getElementById("calc-add-btn").onclick = () => {
    const { total, mat } = buildCalc();
    cart.push({ title: `طباعة ${mat} مخصصة`, price: total });
    updateCart(); drawer.classList.add("open"); showToast("تمت إضافة الطلب للسلة ✓");
  };
  document.getElementById("whatsapp-order-btn").onclick = () => {
    const { msg } = buildCalc();
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  document.getElementById("copy-spec-btn").onclick = () => {
    const { msg } = buildCalc();
    navigator.clipboard?.writeText(msg).then(() => showToast());
  };
  document.getElementById("checkout-wa-btn").onclick = () => {
    if (!cart.length) return;
    const total = cart.reduce((s, i) => s + i.price, 0);
    const lines = cart.map((i, idx) => `${idx + 1}. ${i.title} — ${i.price} ج.م`).join("\n");
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`أهلاً LayerLab 3D، طلب من السلة:\n${lines}\nالإجمالي: ${total} ج.م`)}`, "_blank");
  };
});
