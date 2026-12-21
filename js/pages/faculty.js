/*
 * Script of faculty.html — ONE page for every faculty
 * Owner: Person 2
 *
 * The link says which faculty to show:   faculty.html?f=pharmacy
 * The page design never changes, only the data inside it.
 *
 * What it does:
 *   0. finds the faculty from the link and fills the page (name, text, photos, departments)
 *   1. (the header and footer are drawn by js/shared/header-footer.js)
 *   2. department filter
 *   3. draws the product cards (Featured / More for your studies)
 *   4. heart button → wishlist,  cart button → cart
 */

import { engineering } from '../../data/engineering.js';
import { pharmacy } from '../../data/pharmacy.js';
import { computerScience } from '../../data/computer-science.js';
import { mis } from '../../data/mis.js';
import { appliedArts } from '../../data/applied-arts.js';
import { fineArts } from '../../data/fine-arts.js';
import { law } from '../../data/law.js';
import { requireLogin, getProfile, isInWishlist, toggleWishlist } from '../shared/account-service.js';
import { addToCart } from '../shared/cart-service.js';
import { showCartCount } from '../shared/header-footer.js';
import { PLACEHOLDER_IMAGE } from '../shared/product-service.js';

/* ---------- 0. Which faculty? ---------- */
// every faculty's data (from the data/ files).
// Finished your data file? Remove the // from your import line above and from your line here.
const ALL_FACULTIES = {
  engineering: engineering,
  pharmacy: pharmacy,
  'computer-science': computerScience,
  mis: mis,
  law: law,
  'applied-arts': appliedArts,
  'fine-arts': fineArts
};

const params = new URLSearchParams(window.location.search);
const facultyId = params.get('f');
// no ?f= in the link, or a faculty that is not in the list yet → Engineering
const faculty = ALL_FACULTIES[facultyId] || ALL_FACULTIES.engineering;

function fillFacultyPage() {
  document.title = faculty.name + ' · UniKit';
  document.getElementById('crumb-name').textContent = faculty.name;

  // hero
  document.getElementById('hero-icon').innerHTML =
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${faculty.icon}</svg>`;
  document.getElementById('hero-title').textContent = faculty.name;
  document.getElementById('hero-tagline').textContent = faculty.tagline;
  document.getElementById('hero-text').textContent = faculty.description;
  // the 3 hero photos (hidden until the data file has them)
  const photos = faculty.heroPhotos.filter(Boolean);
  const photoBox = document.getElementById('hero-photos');
  photoBox.hidden = photos.length < 3;
  if (photos.length >= 3) {
    photoBox.innerHTML = `
      <img class="big" src="${photos[0]}" alt="">
      <img class="small one" src="${photos[1]}" alt="">
      <img class="small two" src="${photos[2]}" alt="">`;
  }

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
      `<button type="button" data-dep="${dep}">${dep}</button>`;
  });

  // a click on a department button → filter
  document.querySelectorAll('#dep-list button').forEach(button => {
    button.addEventListener('click', () => selectDepartment(button));
  });

  // yellow color on this faculty in the left menu
  document.querySelector(`.faculty-menu a[data-id="${faculty.id}"]`).classList.add('active');
}

let selectedDepartment = '';   // '' = all departments

/* ---------- 2. Filters ---------- */
// <button data-dep="Civil">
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
  if (!button) return;   // no products for this department yet
  selectDepartment(button);
  document.getElementById('products').scrollIntoView();
}

document.getElementById('my-kit').addEventListener('click', showMyKit);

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

// no price yet → "Price coming soon" (and the cart button stays off)
function hasPrice(p) {
  return typeof p.price === 'number';
}

function productCard(p) {
  const stock = stockState(p.stock);
  const link = 'product.html?id=' + p.id;
  const saved = isInWishlist(p.id) ? 'saved' : '';
  const disabled = stock === 'out' || !hasPrice(p) ? 'disabled' : '';

  return `
    <article class="product">
      <a class="product-photo" href="${link}">
        <img src="${p.photo || PLACEHOLDER_IMAGE}" alt="${p.name}">
      </a>
      <button class="heart ${saved}" data-heart="${p.id}" aria-label="Save">${HEART_ICON}</button>

      <div class="product-body">
        <div class="product-meta">
          <span class="tag">${p.department}</span>
          <span class="rating"><span class="star">★</span> <b>${p.rating}</b> (${p.reviews})</span>
        </div>
        <a class="product-name" href="${link}">${p.name}</a>
        <div class="product-foot">
          <div>
            <div class="price">${hasPrice(p) ? 'EGP ' + p.price.toLocaleString() : 'Price coming soon'}</div>
            <span class="stock ${stock}">${STOCK_TEXT[stock]}</span>
          </div>
          <button class="cart-btn" data-cart="${p.id}" aria-label="Add to cart" ${disabled}>${CART_ICON}</button>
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

  // the buttons of the new cards
  document.querySelectorAll('#products .heart').forEach(button => {
    button.addEventListener('click', () => clickHeart(button.dataset.heart, button));
  });
  document.querySelectorAll('#products .cart-btn').forEach(button => {
    button.addEventListener('click', () => clickCart(button.dataset.cart));
  });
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

// addToCart() is in cart-service.js (Person 5): it needs the whole product
function clickCart(id) {
  const product = faculty.products.find(p => p.id === id);
  if (addToCart(product, 1)) {
    showCartCount();   // the number in the header
    showMessage('Added to cart');
  } else if (!hasPrice(product)) {
    showMessage('The price of this item is not set yet.');
  } else {
    showMessage('This item is out of stock.');
  }
}

/* ---------- Start ---------- */
// a photo path that does not load becomes the grey "Image coming soon" picture
document.addEventListener('error', event => {
  const img = event.target;
  if (img.tagName === 'IMG' && img.closest('.product-photo') && img.src !== PLACEHOLDER_IMAGE) {
    img.src = PLACEHOLDER_IMAGE;
  }
}, true);

fillFacultyPage();
showProducts();