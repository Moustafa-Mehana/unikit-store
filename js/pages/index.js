/*
 * Script of index.html – Home
 * Owner: Person 1
 *
 * Hero + profile picker · Shop by faculty · Your kit
 * Everyday essentials · How it works.
 *
 * Uses shared files in js/shared/
 */

import {
  UNIVERSITIES,
  isLoggedIn,
  currentUser,
  initials,
  getProfile,
  logOut
} from '../shared/account-service.js';

/* UniKit – front-end logic */
const $ = (s, r = document) => r.querySelector(s);
const EGP = n => 'EGP ' + n.toLocaleString('en-US');

/* Image fallback */
const tile = (icon, bg = '#e9edf6') =>
  'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="${bg}"/><text x="150" y="190" font-size="130" text-anchor="middle">${icon}</text></svg>`
  );

const UNIS = UNIVERSITIES;

const FACULTIES = [
  { id: 'eng', name: 'Engineering', icon: '👷', desc: 'Engineering & electronics tools, measuring and technical drawing', depts: ['Electrical', 'Mechanical', 'Civil'] },
  { id: 'pha', name: 'Pharmacy', icon: '💊', desc: 'Lab tools, glassware and practical training supplies', depts: ['Pharmaceutics', 'Clinical Pharmacy'] },
  { id: 'cs', name: 'Computer Science', icon: '💻', desc: 'Computer parts, networking tools, programming and robotics', depts: ['Software Engineering', 'Information Systems', 'AI'] },
  { id: 'art', name: 'Applied Arts', icon: '📐', desc: 'Design tools, fabrics, raw materials and fabrication tools', depts: ['Graphic Design', 'Interior Design'] },
  { id: 'fin', name: 'Fine Arts', icon: '🎨', desc: 'Drawing, painting and sculpture tools, art materials', depts: ['Painting', 'Sculpture'] },
  { id: 'law', name: 'Law', icon: '⚖️', desc: 'Law books, references and document organisers', depts: ['Public Law', 'Private Law'] },
  { id: 'mis', name: 'MIS', icon: '📊', desc: 'Management, data-analysis, tech and accounting tools', depts: ['Business Information Systems', 'Accounting'] }
];

const YEARS = [1, 2, 3, 4];

/* name, price, icon, rating, stock */
const KITS = {
  cs: [
    ['Raspberry Pi single-board computer', 3200, '🖥️', 4.8, 'in'],
    ['ESP32 development board', 450, '📟', 4.7, 'in'],
    ['Sensor starter kit', 380, '📡', 0, 'low'],
    ['2.8-inch TFT display', 290, '📺', 0, 'in']
  ],
  eng: [
    ['Digital multimeter', 520, '🔌', 4.6, 'in'],
    ['Technical drawing set', 310, '📐', 4.5, 'in'],
    ['Soldering iron kit', 420, '🔧', 0, 'low'],
    ['Scientific calculator', 480, '🧮', 4.9, 'in']
  ],
  pha: [
    ['Lab coat', 350, '🥼', 4.6, 'in'],
    ['Glassware set', 640, '🧪', 4.4, 'in'],
    ['Digital scale', 560, '⚖️', 0, 'low'],
    ['Safety goggles', 120, '🥽', 0, 'in']
  ],
  art: [
    ['Drafting table set', 890, '📏', 4.5, 'in'],
    ['Cutting mat A2', 260, '✂️', 0, 'in'],
    ['Marker set (60)', 740, '🖍️', 4.7, 'low'],
    ['Fabric sample pack', 330, '🧵', 0, 'in']
  ],
  fin: [
    ['Acrylic paint set', 410, '🎨', 4.7, 'in'],
    ['Sketchbook A3', 150, '📓', 4.5, 'in'],
    ['Charcoal & pencil set', 190, '✏️', 0, 'in'],
    ['Portable easel', 620, '🖼️', 0, 'low']
  ],
  law: [
    ['Civil law reference', 520, '📘', 4.6, 'in'],
    ['Legal dictionary', 380, '📖', 4.4, 'in'],
    ['Document organiser', 140, '🗂️', 0, 'in'],
    ['Case-notes binder', 110, '📒', 0, 'low']
  ],
  mis: [
    ['Financial calculator', 690, '🧮', 4.7, 'in'],
    ['Statistics textbook', 450, '📗', 4.5, 'in'],
    ['USB flash drive 64GB', 220, '💾', 0, 'in'],
    ['Wireless mouse', 260, '🖱️', 0, 'low']
  ]
};

const ESS = [
  ['Laptop backpack', 650, '🎒', 'in'],
  ['A4 spiral notebooks (pack)', 180, '📚', 'in'],
  ['Highlighter & marker set', 95, '🖍️', 'in'],
  ['Ballpoint pen', 25, '🖊️', 'in']
];

/* ---- IMAGES ---- */
const IMG = {
  'cs-0': 'asset/Faculty.product/CS/Kits - SparkFun Electronics/imgi_114_23551-Raspberry-Pi-5-8G-feature_2.jpg',
  'cs-1': 'asset/Faculty.product/CS/Bluetooth - IoT & Wireless - SparkFun Electronics/imgi_145_DEV-23484-Pro-Micro-ESP32-C3-Feature.jpg',
  'cs-2': 'asset/Faculty.product/CS/Environmental Sensors - Sensors - SparkFun Electronics/imgi_124_30715-agxrp-pump-sensor-expansion-diy-feature.jpg',
  'cs-3': 'asset/Faculty.product/CS/Displays - SparkFun Electronics/imgi_125_28380-display-ili9341-touch-32-feature_1.jpg',
  'ess-0': 'asset/Faculty.product/HOME Page/bag - Google Search/imgi_179_25940NavyBlue01.webp',
  'ess-1': 'asset/Faculty.product/HOME Page/notebooks - Google Search/imgi_238_Stacked_Notes_Books_12_Colours_2025_Lifestyle_Web_Betsy_Benn_2398bbb8-e3d6-4d8e-b29e-bb2479df2f56.jpg',
  'ess-2': 'asset/Faculty.product/HOME Page/pen - Google Search/imgi_193_mala-felt-tip-pen-mixed-colours__1464899_pe994842_s5.jpg',
  'ess-3': 'asset/Faculty.product/HOME Page/pen - Google Search/imgi_197_0_1_1f531c04-a9e1-4bfe-9d21-19fedb7e09ab.jpg'
};

const FAC_IMG = {
  eng: 'asset/faculty.card/5821005649591079604_121.jpg',
  pha: 'asset/faculty.card/5821005649591079601_121.jpg',
  cs: 'asset/faculty.card/5821005649591079600_121.jpg',
  art: 'asset/faculty.card/5821005649591079602_121.jpg',
  fin: 'asset/faculty.card/5821005649591079599_121.jpg',
  law: 'asset/faculty.card/factuly of law .jpeg',
  mis: 'asset/faculty.card/5821005649591079605_121.jpg'
};

const facImg = f => FAC_IMG[f.id]
  ? `<img src="${FAC_IMG[f.id]}" alt="${f.name}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${f.icon}'))">`
  : f.icon;

/* Build one flat product list */
const PRODUCTS = [];

Object.entries(KITS).forEach(([fac, list]) => {
  list.forEach((p, i) => {
    const id = `${fac}-${i}`;

    PRODUCTS.push({
      id,
      fac,
      name: p[0],
      price: p[1],
      icon: p[2],
      rating: p[3],
      stock: p[4],
      img: IMG[id] || ''
    });
  });
});

ESS.forEach((p, i) => {
  const id = `ess-${i}`;

  PRODUCTS.push({
    id,
    fac: 'all',
    name: p[0],
    price: p[1],
    icon: p[2],
    rating: 0,
    stock: p[3],
    img: IMG[id] || ''
  });
});

const byId = id => PRODUCTS.find(p => p.id === id);
const img = p => p.img || tile(p.icon);

/* State */
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};

const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

let profile = {
  uni: UNIS[0],
  fac: 'cs',
  dept: 'Software Engineering',
  year: 2
};

let cart = load('uk-cart', {});
let wish = load('uk-wish', []);

const fac = id => FACULTIES.find(f => f.id === id);

/* Saved academic profile */
const FAC_MAP = {
  'computer-science': 'cs',
  engineering: 'eng',
  pharmacy: 'pha',
  'applied-arts': 'art',
  'fine-arts': 'fin',
  law: 'law',
  mis: 'mis'
};

const savedProfile = getProfile();

if (savedProfile && FAC_MAP[savedProfile.faculty]) {
  const fid = FAC_MAP[savedProfile.faculty];
  const depts = fac(fid).depts;

  profile = {
    uni: savedProfile.university || profile.uni,
    fac: fid,
    dept: depts.includes(savedProfile.department)
      ? savedProfile.department
      : depts[0],
    year: profile.year
  };
}

const short = f => f.id === 'cs' ? 'CS' : f.name;

const opts = (el, arr, sel, label = x => x) => {
  el.innerHTML = arr.map(x =>
    `<option value="${x}" ${x == sel ? 'selected' : ''}>${label(x)}</option>`
  ).join('');
};

/* Faculty page links */
const FACULTY_PAGE_LINKS = {
  eng: 'engineering',
  pha: 'pharmacy',
  cs: 'computer-science',
  art: 'applied-arts',
  fin: 'fine-arts',
  law: 'law',
  mis: 'mis'
};

const facultyPageUrl = id =>
  `faculty.html?f=${FACULTY_PAGE_LINKS[id] || id}`;

/* Toast */
function toast(msg) {
  $('#toastMsg').textContent = msg;
  bootstrap.Toast.getOrCreateInstance(
    $('#toast'),
    { delay: 2200 }
  ).show();
}

/* ---------- rendering ---------- */

function productCard(p, yearLabel) {
  const f = fac(p.fac);

  const rating = p.rating
    ? `<span><span class="star">★</span> <b>${p.rating}</b></span>`
    : '';

  return `
    <div class="col-6 col-lg-3">
      <article class="uk-card uk-prod">

        <div class="img">
          ${yearLabel ? `<span class="uk-yr">${yearLabel}</span>` : ''}

          <button
            class="uk-heart ${wish.includes(p.id) ? 'on' : ''}"
            data-wish="${p.id}"
            aria-label="Wishlist"
          >
            ${wish.includes(p.id) ? '♥' : '♡'}
          </button>

          <img
            src="${img(p)}"
            alt="${p.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${tile(p.icon)}'"
          >
        </div>

        <div class="body">
          <div class="meta">
            <span class="uk-pill">${f ? f.name : 'All faculties'}</span>
            ${rating}
          </div>

          <h3>${p.name}</h3>

          <div class="foot">
            <div>
              <div class="uk-price">${EGP(p.price)}</div>
              <span class="uk-stock ${p.stock === 'low' ? 'low' : ''}">
                ${p.stock === 'low' ? 'Low stock' : 'In stock'}
              </span>
            </div>

            <button
              class="uk-add"
              data-add="${p.id}"
              aria-label="Add ${p.name} to cart"
            >🛒</button>
          </div>
        </div>

      </article>
    </div>
  `;
}

function renderFaculties() {
  $('#facultyGrid').innerHTML =
    FACULTIES.map(f => `
      <div class="col-6 col-lg-3">
        <article class="uk-card uk-fac">
          <div class="art">${facImg(f)}</div>

          <span class="uk-pill">90 products</span>

          <h3>${f.name}</h3>
          <p>${f.desc}</p>

          <a class="btn" href="${facultyPageUrl(f.id)}">
            Browse
          </a>
        </article>
      </div>
    `).join('') +

    `
      <div class="col-6 col-lg-3">
        <div class="uk-soon">
          <h3>More faculties soon</h3>
          <p>We’re expanding to more faculties and universities.</p>
          <button class="btn uk-btn-navy" id="reqFac">
            Request your faculty
          </button>
        </div>
      </div>
    `;

  $('#footFac').innerHTML = FACULTIES.map(f => `
    <li>
      <a href="${facultyPageUrl(f.id)}">${f.name}</a>
    </li>
  `).join('');
}

function renderKit() {
  const f = fac(profile.fac);
  const list = PRODUCTS.filter(p => p.fac === f.id);

  $('#kitTitle').textContent = `Your Year ${profile.year} kit`;
  $('#kitSub').textContent =
    `${f.name} · ${profile.dept} · ${profile.uni}`;

  $('#kitGrid').innerHTML =
    list.map(p => productCard(p, 'Year ' + profile.year)).join('');

  $('#previewYear').textContent =
    `Your Year ${profile.year} kit`;

  $('#previewText').textContent =
    `${list.length} items · ${short(f)} · ${profile.dept.replace('Engineering', 'Eng.')}`;

  $('#previewImg').innerHTML =
    `<img src="${img(list[0])}" alt="${list[0].name}">`;

  const u = currentUser();

  $('#navUni').textContent = u
    ? u.name
    : profile.uni;

  $('#navProfile').textContent =
    `${f.id === 'cs' ? 'CS' : f.name} · Year ${profile.year}`;

  $('#avatar').textContent = u
    ? initials()
    : String(profile.uni)
        .split(' ')
        .filter(w => /^[A-Z]/.test(w))
        .map(w => w[0])
        .join('')
        .slice(0, 2);
}

function renderEss() {
  $('#essGrid').innerHTML =
    PRODUCTS
      .filter(p => p.fac === 'all')
      .map(p => productCard(p))
      .join('');
}

function renderForm() {
  opts($('#selUni'), UNIS, profile.uni);

  opts(
    $('#selFac'),
    FACULTIES.map(f => f.id),
    profile.fac,
    id => fac(id).name
  );

  fillDepts();

  opts(
    $('#selYear'),
    YEARS,
    profile.year,
    y => 'Year ' + y
  );
}

function fillDepts(sel) {
  const d = fac($('#selFac').value).depts;

  opts(
    $('#selDept'),
    d,
    sel || (d.includes(profile.dept) ? profile.dept : d[0])
  );
}

function renderCart() {
  const ids = Object.keys(cart).filter(id => byId(id));

  const count = ids.reduce((s, id) => s + cart[id], 0);

  const total = ids.reduce(
    (s, id) => s + cart[id] * byId(id).price,
    0
  );

  $('#cartCount').textContent = count;

  $('#cartBody').innerHTML = ids.length
    ? ids.map(id => {
        const p = byId(id);

        return `
          <div class="cart-line">
            <img src="${img(p)}" alt="">

            <div class="t">
              ${p.name}
              <small class="d-block">${EGP(p.price)}</small>
            </div>

            <div class="qty d-flex align-items-center gap-2">
              <button data-dec="${id}">−</button>
              <b>${cart[id]}</b>
              <button data-add="${id}" data-quiet="1">+</button>
            </div>
          </div>
        `;
      }).join('') +

      `
        <div class="mt-auto pt-3">
          <div class="d-flex justify-content-between fw-bold mb-2">
            <span>Total</span>
            <span>${EGP(total)}</span>
          </div>

          <button class="btn uk-btn-gold w-100" id="checkout">
            Checkout
          </button>
        </div>
      `

    : `
      <p class="uk-muted">
        Your cart is empty. Add tools from your kit to get started.
      </p>
    `;
}

function renderWish() {
  const validWish = wish.filter(id => byId(id));

  $('#wishCount').textContent = validWish.length;
  $('#wishCount').classList.toggle('d-none', !validWish.length);

  $('#wishBody').innerHTML = validWish.length
    ? validWish.map(id => {
        const p = byId(id);

        return `
          <div class="cart-line">
            <img src="${img(p)}" alt="">

            <div class="t">
              ${p.name}
              <small class="d-block">${EGP(p.price)}</small>
            </div>

            <button class="btn btn-sm uk-btn-navy" data-add="${id}">
              Add
            </button>
          </div>
        `;
      }).join('')

    : `
      <p class="uk-muted">
        Tap the heart on any product to save it here.
      </p>
    `;
}

const renderAll = () => {
  renderKit();
  renderEss();
  renderCart();
  renderWish();
};

/* ---------- actions ---------- */

function addToCart(id, quiet) {
  const product = byId(id);
  if (!product) return;

  cart[id] = (cart[id] || 0) + 1;

  save('uk-cart', cart);
  renderCart();

  if (!quiet) {
    toast(`${product.name} added to cart`);
  }
}

function toggleWish(id) {
  if (!byId(id)) return;

  wish = wish.includes(id)
    ? wish.filter(x => x !== id)
    : [...wish, id];

  save('uk-wish', wish);
  renderAll();
}

const goKit = () => $('#kit').scrollIntoView();

/* ---------- click events ---------- */

document.addEventListener('click', e => {
  const t = e.target.closest(
    '[data-add],[data-dec],[data-wish],[data-msg],#checkout,#reqFac,#allFaculties,#shopEss,#changeProfile,#addKit'
  );

  if (!t) {
    if (!e.target.closest('.uk-search')) {
      $('#searchResults').classList.add('d-none');
    }
    return;
  }

  if (t.dataset.msg) {
    e.preventDefault();
    toast(t.dataset.msg);
  }

  else if (t.dataset.add) {
    addToCart(t.dataset.add, t.dataset.quiet);
  }

  else if (t.dataset.dec) {
    const id = t.dataset.dec;

    if (cart[id]) {
      cart[id]--;

      if (cart[id] <= 0) {
        delete cart[id];
      }
    }

    save('uk-cart', cart);
    renderCart();
  }

  else if (t.dataset.wish) {
    toggleWish(t.dataset.wish);
  }

  else if (t.id === 'checkout') {
    toast('Order placed (demo) — backend needed for real checkout');

    cart = {};
    save('uk-cart', cart);
    renderCart();
  }

  else if (t.id === 'reqFac') {
    toast('Thanks! We’ll notify you when your faculty is added.');
  }

  else if (t.id === 'allFaculties') {
    $('#faculties').scrollIntoView();
  }

  else if (t.id === 'shopEss') {
    $('#essentials').scrollIntoView();
  }

  else if (t.id === 'changeProfile') {
    $('#home').scrollIntoView();
    $('#selUni').focus();
  }

  else if (t.id === 'addKit') {
    PRODUCTS
      .filter(p => p.fac === profile.fac)
      .forEach(p => addToCart(p.id, true));

    toast('Whole kit added to cart');
  }
});

/* ---------- profile events ---------- */

$('#selFac').addEventListener('change', () => {
  fillDepts();
});

$('#profileForm').addEventListener('submit', e => {
  e.preventDefault();

  profile = {
    uni: $('#selUni').value,
    fac: $('#selFac').value,
    dept: $('#selDept').value,
    year: +$('#selYear').value
  };

  save('uk-profile', profile);

  renderKit();
  goKit();

  toast('Your kit is ready');
});

/* ---------- search ---------- */

$('#searchInput').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  const box = $('#searchResults');

  if (!q) {
    box.classList.add('d-none');
    return;
  }

  const hits = PRODUCTS
    .filter(p =>
      (p.name + ' ' + (fac(p.fac)?.name || ''))
        .toLowerCase()
        .includes(q)
    )
    .slice(0, 8);

  box.innerHTML = hits.length
    ? hits.map(p => `
        <div class="r">
          <img src="${img(p)}" alt="">

          <span>
            ${p.name}
            <small>${EGP(p.price)}</small>
          </span>

          <button class="btn btn-sm uk-btn-navy" data-add="${p.id}">
            Add
          </button>
        </div>
      `).join('')

    : `
      <div class="r">
        No products found. Try “Arduino” or “lab”.
      </div>
    `;

  box.classList.remove('d-none');
});

/* ---------- login state ---------- */

const REQUIRE_LOGIN = false;

function updateLoginState() {
  const loggedIn = isLoggedIn();
  const user = currentUser();

  const loginLink = $('#loginLink');
  const profileBox = $('#profileBox');

  if (loginLink) {
    loginLink.classList.toggle('d-none', loggedIn);
  }

  if (profileBox) {
    profileBox.classList.toggle('d-none', !loggedIn);
  }

  if (loggedIn && user) {
    $('#navUni').textContent = user.name;
    $('#avatar').textContent = initials();
  }

  if (profileBox) {
    profileBox.onclick = function (e) {
      e.preventDefault();

      if (confirm('Are you sure you want to log out?')) {
        logOut();
      }
    };
  }
}

if (REQUIRE_LOGIN && !isLoggedIn()) {
  window.location.href = 'login.html';
}

/* ---------- initialize ---------- */

renderFaculties();
renderForm();
renderAll();
updateLoginState();