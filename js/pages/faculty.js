/*
 * Script of faculty.html — ONE page for every faculty
 * Owner: Person 2
 *
 * The link says which faculty to show:   faculty.html?f=pharmacy
 * The page design never changes, only the data inside it.
 *
 * What it does:
 *   0. finds the faculty from the link and fills the page (name, text, photos, departments)
 *   1. shows who is logged in (top right)
 *   2. department filter
 *   3. draws the product cards (Featured / More for your studies)
 *   4. heart button → wishlist,  cart button → cart
 */

/* ---------- 0. Which faculty? ---------- */
// every faculty that has its data ready (from the data/ files).
// When a teammate finishes their data file, add their faculty here.
import {
  currentUser,
  getProfile,
  initials,
  profileLabel,
  isInWishlist,
  requireLogin,
  toggleWishlist
} from '../shared/account-service.js';
const MIS_FACULTY = {
  ...misData,
  icon: '<path d="M3 3v18h18M8 17V9M13 17V5M18 17v-3"/>',
  heroPhotos: misData.products.slice(0, 3).map(p => p.photo),
  products: misData.products.map((p, i) => ({
    ...p,
    faculty: 'mis',
    reviews: p.reviews || 0,
    featured: i < 4
  }))
};

const ALL_FACULTIES = {
  engineering: engineering,
  pharmacy: pharmacy,
  'computer-science': computerScience,
  mis: MIS_FACULTY
};

const params = new URLSearchParams(window.location.search);
const facultyId = params.get('f') || 'engineering';   // no ?f= in the link → Engineering
const faculty = ALL_FACULTIES[facultyId];

function fillFacultyPage() {
  document.title = faculty.name + ' · UniKit';
  document.getElementById('crumb-name').textContent = faculty.name;

  // hero
  document.getElementById('hero-icon').innerHTML =
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${faculty.icon}</svg>`;
  document.getElementById('hero-title').textContent = faculty.name;
  document.getElementById('hero-tagline').textContent = faculty.tagline;
  document.getElementById('hero-text').textContent = faculty.description;
  document.getElementById('hero-photos').innerHTML = `
    <img class="big" src="${faculty.heroPhotos[0]}" alt="">
    <img class="small one" src="${faculty.heroPhotos[1]}" alt="">
    <img class="small two" src="${faculty.heroPhotos[2]}" alt="">`;

  // the faculty name in the small texts
  document.querySelectorAll('.faculty-name').forEach(span => {
    span.textContent = faculty.name;
  });
  document.querySelectorAll('.view-all').forEach(link => {
    link.href = 'products.html?f=' + faculty.id;
  });

  // one button per department
  faculty.departments.forEach(dep => {
    document.getElementById('dep-list').innerHTML +=
      `<button type="button" data-dep="${dep}" onclick="selectDepartment(this)">${dep}</button>`;
  });

  // yellow color on this faculty in the left menu
  document.querySelector(`.faculty-menu a[data-id="${faculty.id}"]`).classList.add('active');
}

// faculty whose data is not ready yet → a short message instead of the page
function showComingSoon() {
  document.getElementById('crumb-name').textContent = 'Coming soon';
  document.querySelector('.hero').innerHTML =
    '<h1 class="hero-title">Coming soon</h1>';
  document.querySelector('.filters').hidden = true;
  document.getElementById('products').hidden = true;

  const link = document.querySelector(`.faculty-menu a[data-id="${facultyId}"]`);
  if (link) link.classList.add('active');
}

let selectedDepartment = '';   // '' = all departments

/* ---------- 1. Header: who is logged in ---------- */
function showUser() {
  const user = currentUser();
  const box = document.getElementById('user');

  if (!user) {
    box.href = 'login.html';
    box.innerHTML = '<span class="user-name">Log in</span>';
    return;
  }

  const profile = getProfile();
  box.href = 'profile.html';
  box.innerHTML = `
    <span class="user-circle">${initials()}</span>
    <span class="user-text">
      <span class="user-name d-block">${profile ? profile.university : user.name}</span>
      <span class="user-sub">${profileLabel()}</span>
    </span>`;
}

// cartCount() comes from cart-service.js (Person 5) when it is ready
function showCartCount() {
  if (typeof cartCount !== 'function') return;

  const count = document.getElementById('cart-count');
  count.textContent = cartCount();
  count.hidden = cartCount() === 0;
}

/* ---------- 2. Filters ---------- */
// <button data-dep="Civil" onclick="selectDepartment(this)">
function selectDepartment(button) {
  document.querySelectorAll('#dep-list button').forEach(b => b.classList.remove('active'));
  button.classList.add('active');

  selectedDepartment = button.dataset.dep;
  showProducts();
}

// "My kit" button: show the student's own department
function showMyKit() {
  if (!requireLogin()) return;

  const profile = getProfile();
  if (!profile || profile.faculty !== faculty.id) {
    window.location.href = 'profile.html';
    return;
  }

  const button = document.querySelector(`#dep-list button[data-dep="${profile.department}"]`);
  selectDepartment(button);
  document.getElementById('products').scrollIntoView();
}

/* ---------- 3. Product cards ---------- */
const HEART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
const CART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 6H6"/></svg>';

// stock number → "in" / "low" / "out"  (used as a CSS class too)
function stockState(stock) {
  if (stock === 0) return 'out';
  if (stock <= 5) return 'low';
  return 'in';
}

const STOCK_TEXT = { in: 'In stock', low: 'Low stock', out: 'Out of stock' };

function productCard(p) {
  const stock = stockState(p.stock);
  const link = 'product.html?id=' + p.id;
  const saved = isInWishlist(p.id) ? 'saved' : '';
  const disabled = stock === 'out' ? 'disabled' : '';

  return `
    <article class="product">
      <a class="product-photo" href="${link}">
        <img src="${p.photo}" alt="${p.name}">
      </a>
      <button class="heart ${saved}" onclick="clickHeart('${p.id}', this)" aria-label="Save">${HEART_ICON}</button>

      <div class="product-body">
        <div class="product-meta">
          <span class="tag">${p.department}</span>
          <span class="rating"><span class="star">★</span> <b>${p.rating}</b> (${p.reviews})</span>
        </div>
        <a class="product-name" href="${link}">${p.name}</a>
        <div class="product-foot">
          <div>
            <div class="price">EGP ${p.price.toLocaleString()}</div>
            <span class="stock ${stock}">${STOCK_TEXT[stock]}</span>
          </div>
          <button class="cart-btn" onclick="clickCart('${p.id}')" aria-label="Add to cart" ${disabled}>${CART_ICON}</button>
        </div>
      </div>
    </article>`;
}

function fillGrid(gridId, products) {
  const grid = document.getElementById(gridId);

  if (products.length === 0) {
    grid.innerHTML = '<p class="no-products">No products match this filter.</p>';
  } else {
    grid.innerHTML = products.map(productCard).join('');
  }
}

function showProducts() {
  const products = faculty.products.filter(p => {
    return selectedDepartment === '' || p.department === selectedDepartment;
  });

  fillGrid('featured-grid', products.filter(p => p.featured));
  fillGrid('more-grid', products.filter(p => !p.featured));
}

/* ---------- 4. Heart and cart buttons ---------- */
function showMessage(text) {
  const box = document.getElementById('popup-msg');
  box.textContent = text;
  box.hidden = false;
  setTimeout(() => { box.hidden = true; }, 2500);
}

function clickHeart(id, button) {
  if (!requireLogin()) return;   // guests go to log in first

  const product = faculty.products.find(p => p.id === id);
  const saved = toggleWishlist(product);

  if (saved) {
    button.classList.add('saved');
    showMessage('Saved to your wishlist');
  } else {
    button.classList.remove('saved');
    showMessage('Removed from your wishlist');
  }
}

// addToCart() comes from cart-service.js (Person 5) when it is ready
function clickCart(id) {
  if (typeof addToCart !== 'function') {
    showMessage('The cart is not ready yet.');
    return;
  }
  addToCart(id, 1);
  showCartCount();
  showMessage('Added to cart');
}

/* ---------- Start ---------- */
showUser();
showCartCount();

if (faculty) {
  fillFacultyPage();
  showProducts();
} else {
  showComingSoon();
}
