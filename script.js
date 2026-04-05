const products = [
  {
    id: 1,
    name: "كنافة",
    cat: "sharqi",
    img: "logo.jpg",
    desc: "كنافة ناعمة بالقشطة والمكسرات والعسل الأصلي",
    price: 120,
    unit: "كيلو",
    badge: "الأكتر طلباً",
  },
  {
    id: 2,
    name: "بقلاوة",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1598110750624-2c4e2767a4c6?w=500&q=80",
    desc: "بقلاوة بالفستق والعجينة الرقيقة وشربات العسل",
    price: 180,
    unit: "كيلو",
    badge: null,
  },
  {
    id: 3,
    name: "أم علي",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=80",
    desc: "أم علي فاخرة بالمكسرات المشكلة والكريمة الطازجة",
    price: 85,
    unit: "طبق",
    badge: "مميز",
  },
  {
    id: 4,
    name: "قطايف",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80",
    desc: "قطايف محشوة بالقشطة أو المكسرات — مقلية أو بالفرن",
    price: 90,
    unit: "كيلو",
    badge: null,
  },
  {
    id: 5,
    name: "بسبوسة",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=500&q=80",
    desc: "بسبوسة بالنارجيل والشربات على أصلها",
    price: 70,
    unit: "كيلو",
    badge: null,
  },
  {
    id: 6,
    name: "مهلبية",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&q=80",
    desc: "مهلبية بمذاق الورد والفستق الحلبي الطازج",
    price: 45,
    unit: "طبق",
    badge: null,
  },
  {
    id: 7,
    name: "لقيمات",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80",
    desc: "لقيمات ذهبية بالعسل والسمسم — مقرمشة من الخارج",
    price: 60,
    unit: "طبق",
    badge: null,
  },
  {
    id: 8,
    name: "عيش السرايا",
    cat: "sharqi",
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80",
    desc: "عيش السرايا بالقشطة والعسل والمكسرات — تحفة شامية",
    price: 95,
    unit: "طبق",
    badge: null,
  },
  {
    id: 9,
    name: "تورتة شوكولاتة",
    cat: "gharbi",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80",
    desc: "تورتة شوكولاتة بلجيكية ببسكويت البان ديسبار الفاخر",
    price: 350,
    unit: "تورتة",
    badge: "بريميوم",
  },
  {
    id: 10,
    name: "تيراميسو",
    cat: "gharbi",
    img: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=500&q=80",
    desc: "تيراميسو إيطالي بكريمة المسكاربوني والقهوة الأصيلة",
    price: 120,
    unit: "طبق",
    badge: null,
  },
  {
    id: 11,
    name: "كريم بروليه",
    cat: "gharbi",
    img: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=500&q=80",
    desc: "كريم بروليه فرنسي بكراميل محرق ومذاق الفانيليا",
    price: 65,
    unit: "طبق",
    badge: null,
  },
  {
    id: 12,
    name: "كب كيك",
    cat: "gharbi",
    img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&q=80",
    desc: "كب كيك بالكريمة والفراولة — تشكيلة متنوعة",
    price: 180,
    unit: "درزن",
    badge: null,
  },
  {
    id: 13,
    name: "مكرون",
    cat: "gharbi",
    img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=500&q=80",
    desc: "مكرون فرنسي أصيل بألوان وطعوم متنوعة",
    price: 250,
    unit: "علبة 12 قطعة",
    badge: "فاخر",
  },
  {
    id: 14,
    name: "تشيز كيك",
    cat: "gharbi",
    img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80",
    desc: "تشيز كيك نيويورك بالتوت الطازج على بيسكويت البتر",
    price: 280,
    unit: "تورتة",
    badge: null,
  },
  {
    id: 15,
    name: "كوكيز",
    cat: "moathal",
    img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80",
    desc: "كوكيز شوكولاتة وعين الجمل طازجة وهشة من الجوه",
    price: 140,
    unit: "كيلو",
    badge: null,
  },
  {
    id: 16,
    name: "بيتي فور",
    cat: "moathal",
    img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=500&q=80",
    desc: "بيتي فور مزين بألوان البسكويت والشوكولاتة والمكسرات",
    price: 160,
    unit: "كيلو",
    badge: "هدايا",
  },
  {
    id: 17,
    name: "برانيز",
    cat: "moathal",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80",
    desc: "برانيز فاخر بالشوكولاتة الداكنة والكراميل والجوز",
    price: 190,
    unit: "صينية",
    badge: null,
  },
  {
    id: 18,
    name: "مينيون",
    cat: "moathal",
    img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=500&q=80",
    desc: "مينيون بالجوز والبلح والشوكولاتة — بدون سكر أبيض",
    price: 200,
    unit: "كيلو",
    badge: "صحي",
  },
  {
    id: 19,
    name: "طبق مشكل فاخر",
    cat: "special",
    img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500&q=80",
    desc: "تشكيلة مميزة من أفضل الحلويات الشرقية والغربية",
    price: 450,
    unit: "طبق",
    badge: "⭐ موصى به",
  },
  {
    id: 20,
    name: "طبق هدية",
    cat: "special",
    img: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=500&q=80",
    desc: "طبق هدية جاهز التغليف الأنيق مناسب لكل المناسبات",
    price: 380,
    unit: "طبق",
    badge: "هدية",
  },
];

let cart = [],
  currentUnit = {};

function unitOpts(u) {
  return (
    {
      كيلو: ["كيلو", "نصف كيلو", "ربع كيلو"],
      طبق: ["طبق", "نصف طبق"],
      درزن: ["درزن", "نصف درزن", "6 قطع"],
      تورتة: ["تورتة كاملة", "نصف تورتة"],
      صينية: ["صينية كاملة", "نصف صينية"],
      "علبة 12 قطعة": ["علبة 12 قطعة", "6 قطع", "3 قطع"],
    }[u] || [u]
  );
}

function renderProducts(cat = "all") {
  const g = document.getElementById("productsGrid");
  g.innerHTML = "";
  const list = cat === "all" ? products : products.filter((p) => p.cat === cat);
  list.forEach((p, idx) => {
    const units = unitOpts(p.unit);
    const uBtns = units
      .map(
        (u, i) =>
          `<button class="qty-tb ${i === 0 ? "active" : ""}" onclick="setUnit(${p.id},'${u}',this)">${u}</button>`,
      )
      .join("");
    const card = document.createElement("div");
    card.className = "product-card visible";
    card.style.animationDelay = idx * 0.06 + "s";
    card.innerHTML = `
      <div class="pimg-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&q=80'">
        <div class="pimg-overlay"></div>
        <div class="pbadge-wrap">${p.badge ? `<span class="p-badge">${p.badge}</span>` : ""}</div>
      </div>
      <div class="pbody">
        <div class="p-name">${p.name}</div>
        <div class="p-desc">${p.desc}</div>
        <div class="p-price">${p.price} جنيه <span>/ ${p.unit}</span></div>
        <div class="qty-sec">
          <div class="qty-lbl">اختار الوحدة:</div>
          <div class="qty-types" id="ut${p.id}">${uBtns}</div>
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="chQty(${p.id},-1)">−</button>
            <span class="qty-num" id="qn${p.id}">1</span>
            <button class="qty-btn" onclick="chQty(${p.id},1)">+</button>
            <span class="qty-ulbl" id="ul${p.id}">${units[0]}</span>
          </div>
        </div>
        <button class="add-btn" id="ab${p.id}" onclick="addCart(${p.id})">🛒 أضف للطلب</button>
      </div>`;
    g.appendChild(card);
    currentUnit[p.id] = units[0];
  });
}

function setUnit(id, u, btn) {
  currentUnit[id] = u;
  document.getElementById("ul" + id).textContent = u;
  btn.parentElement
    .querySelectorAll(".qty-tb")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}
function chQty(id, d) {
  const el = document.getElementById("qn" + id);
  let v = parseInt(el.textContent) + d;
  if (v < 1) v = 1;
  el.textContent = v;
}

function addCart(id) {
  const p = products.find((x) => x.id === id);
  const qty = parseInt(document.getElementById("qn" + id).textContent);
  const unit = currentUnit[id] || p.unit;
  const ex = cart.find((c) => c.id === id && c.unit === unit);
  if (ex) ex.qty += qty;
  else cart.push({ id, name: p.name, img: p.img, price: p.price, qty, unit });
  updateCart();
  notify("✓ تم إضافة " + p.name + " للسلة 🎉");
  const btn = document.getElementById("ab" + id);
  btn.classList.add("added");
  btn.textContent = "✓ تمت الإضافة";
  setTimeout(() => {
    btn.classList.remove("added");
    btn.innerHTML = "🛒 أضف للطلب";
  }, 1800);
}

function rmCart(i) {
  cart.splice(i, 1);
  updateCart();
}

function updateCart() {
  const dot = document.getElementById("cartDot");
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  dot.textContent = cart.length;
  dot.style.display = cart.length > 0 ? "flex" : "none";
  document.getElementById("cartTotal").textContent = total + " جنيه";
  const body = document.getElementById("cartBody");
  if (!cart.length) {
    body.innerHTML =
      '<div class="cart-empty"><div class="ei">🛒</div><p>السلة فاضية</p><p style="font-size:.8rem;margin-top:.4rem">أضف حلوياتك المفضلة!</p></div>';
    document.getElementById("custForm").style.display = "none";
  } else {
    body.innerHTML = cart
      .map(
        (c, i) =>
          `<div class="ci"><img class="ci-img" src="${c.img}" alt="${c.name}" onerror="this.style.display='none'"><div class="ci-info"><div class="ci-name">${c.name}</div><div class="ci-detail">${c.qty} ${c.unit} × ${c.price} جنيه</div></div><div class="ci-price">${c.price * c.qty} جنيه</div><button class="ci-rm" onclick="rmCart(${i})">✕</button></div>`,
      )
      .join("");
    document.getElementById("custForm").style.display = "block";
  }
}

function filterCat(cat, btn) {
  document
    .querySelectorAll(".cat-tab")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts(cat);
}
function openCart() {
  document.getElementById("cartSidebar").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartSidebar").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function sendWA() {
  if (!cart.length) {
    alert("السلة فاضية!");
    return;
  }
  const name = document.getElementById("custName").value.trim();
  const addr = document.getElementById("custAddr").value.trim();
  const note = document.getElementById("custNote").value.trim();
  if (!name || !addr) {
    alert("من فضلك أدخل اسمك وعنوانك");
    return;
  }
  let msg =
    "🌸 *طلب جديد من شهرزاد للحلويات*\n\n👤 *الاسم:* " +
    name +
    "\n📍 *العنوان:* " +
    addr +
    "\n";
  if (note) msg += "📝 *ملاحظات:* " + note + "\n";
  msg += "\n🛒 *الطلب:*\n";
  cart.forEach(
    (c) =>
      (msg += `• ${c.name} — ${c.qty} ${c.unit} × ${c.price} = ${c.price * c.qty} جنيه\n`),
  );
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  msg += "\n💰 *الإجمالي: " + total + " جنيه*\n\n✨ شكراً لاختيارك شهرزاد!";
  window.open(
    "https://wa.me/201150782006?text=" + encodeURIComponent(msg),
    "_blank",
  );
}

function notify(txt) {
  const n = document.getElementById("notif");
  n.textContent = txt;
  n.classList.add("show");
  setTimeout(() => n.classList.remove("show"), 2600);
}

// SCROLL REVEAL
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

renderProducts();
