/*
 * Script of wishlist.html — Wishlist
 * Owner: Person 2
 *
 * What goes here: everything that makes wishlist.html work
 * (Saved products · "Add all to cart" · empty state).
 * Uses the shared files in js/shared/ — never another page file.
 *
 * Needs from others (the page still works before they are written):
 *   catalog-service.js  →  export function getProduct(id)       Person 4
 *   cart-service.js     →  export function addToCart(id, qty)   Person 5
 */

import {
  requireLogin, logOut, getWishlist, unsave, getProfile, getFaculty
} from '../shared/account-service.js';
import * as catalog from '../shared/catalog-service.js';
import * as cart from '../shared/cart-service.js';

const grid = document.getElementById('wishlist-grid');
const empty = document.getElementById('wishlist-empty');
const sub = document.getElementById('wishlist-sub');
const addAllBtn = document.getElementById('add-all');
const stockAlert = document.getElementById('stock-alert');

/* ---------- Small tools ---------- */
function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatPrice(value) {
  const n = Number(value);
  return isNaN(n) ? 'EGP —' : 'EGP ' + n.toLocaleString('en-US');
}

const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');

// "in" | "low" | "out" — stock can be a number or already a word
function stockState(p) {
  if (typeof p.stock === 'string') return ['in', 'low', 'out'].includes(p.stock) ? p.stock : 'in';
  const n = Number(p.stock);
  if (isNaN(n)) return 'in';
  if (n <= 0) return 'out';
  if (n <= 5) return 'low';
  return 'in';
}

const STOCK_TEXT = { in: 'In stock', low: 'Low stock', out: 'Out of stock' };

let toastTimer;
function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

function addToCart(id) {
  if (typeof cart.addToCart !== 'function') return false;
  cart.addToCart(id, 1);
  return true;
}

/* ---------- Products ---------- */
// live data from the catalog, or the copy saved with the heart
function findProduct(item) {
  const live = typeof catalog.getProduct === 'function' ? catalog.getProduct(item.id) : null;
  if (live) return live;
  if (item.snapshot && item.snapshot.name) return { id: item.id, ...item.snapshot };
  return null;   // the product is gone from the catalog
}

const savedProducts = () => getWishlist().map(findProduct).filter(Boolean);

const ICON_HEART = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
const ICON_CART = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 6H6"/></svg>';

function card(p) {
  const state = stockState(p);
  const link = 'product.html?id=' + encodeURIComponent(p.id);
  const faculty = getFaculty(p.faculty);
  const reviews = Array.isArray(p.reviews) ? p.reviews.length : p.reviews;

  const rating = p.rating
    ? `<span class="acc-pcard__rating"><span class="acc-pcard__star">★</span> <b>${esc(Number(p.rating).toFixed(1))}</b>${reviews ? ` (${esc(reviews)})` : ''}</span>`
    : '';

  const cartBtn = state === 'out'
    ? `<button type="button" class="acc-pcard__cart" disabled aria-label="Out of stock">${ICON_CART}</button>`
    : `<button type="button" class="acc-pcard__cart" data-action="cart" data-id="${esc(p.id)}" aria-label="Add ${esc(p.name)} to cart">${ICON_CART}</button>`;

  return `
    <article class="acc-pcard">
      <div class="acc-pcard__media">
        <button type="button" class="acc-pcard__heart" data-action="unsave" data-id="${esc(p.id)}" aria-label="Remove ${esc(p.name)} from wishlist">${ICON_HEART}</button>
        ${p.photo ? `<a href="${link}"><img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy"></a>` : ''}
      </div>
      <div class="acc-pcard__body">
        <div class="acc-pcard__meta">
          ${faculty ? `<span class="acc-pcard__chip">${esc(faculty.name)}</span>` : '<span></span>'}
          ${rating}
        </div>
        <a class="acc-pcard__name" href="${link}">${esc(p.name)}</a>
        <div class="acc-pcard__foot">
          <div>
            <div class="acc-pcard__price">${esc(formatPrice(p.price))}</div>
            <span class="acc-stock acc-stock--${state}">${STOCK_TEXT[state]}</span>
          </div>
          ${cartBtn}
        </div>
      </div>
    </article>`;
}

/* ---------- Draw ---------- */
function render() {
  const products = savedProducts();
  const inStock = products.filter((p) => stockState(p) !== 'out');
  const outCount = products.length - inStock.length;
  const isEmpty = products.length === 0;

  empty.hidden = !isEmpty;
  grid.hidden = isEmpty;
  sub.hidden = isEmpty;
  addAllBtn.hidden = inStock.length === 0;
  stockAlert.hidden = outCount === 0;

  if (isEmpty) {
    grid.innerHTML = '';
    showKitLink();
    return;
  }

  sub.textContent = plural(products.length, 'saved product') + ' · tap the heart to remove one';
  document.getElementById('add-all-text').textContent = 'Add ' + plural(inStock.length, 'in-stock item') + ' to cart';

  const one = outCount === 1;
  document.getElementById('stock-alert-text').innerHTML =
    `<strong>${outCount} item${one ? ' is' : 's are'} out of stock.</strong> ` +
    `We’ll keep ${one ? 'it' : 'them'} here so you can buy ${one ? 'it' : 'them'} when ${one ? 'it’s' : 'they’re'} back.`;

  grid.innerHTML = products.map(card).join('');
}

function showKitLink() {
  const p = getProfile();
  const link = document.getElementById('kit-link');
  link.hidden = !(p && p.faculty);
  if (!link.hidden) link.href = 'faculty.html?f=' + encodeURIComponent(p.faculty);
}

/* ---------- Actions ---------- */
grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  if (btn.dataset.action === 'unsave') {
    unsave(btn.dataset.id);   // fires unikit:change → render()
    toast('Removed from wishlist');
  } else if (btn.dataset.action === 'cart') {
    toast(addToCart(btn.dataset.id) ? 'Added to cart' : 'The cart isn’t ready yet.');
  }
});

addAllBtn.addEventListener('click', () => {
  const ids = savedProducts().filter((p) => stockState(p) !== 'out').map((p) => p.id);
  const added = ids.filter(addToCart).length;
  toast(added ? 'Added ' + plural(added, 'item') + ' to cart' : 'The cart isn’t ready yet.');
});

document.querySelector('[data-action="logout"]').addEventListener('click', logOut);

// The list changed (here, on another page part, or in another tab) → draw again
document.addEventListener('unikit:change', (e) => {
  if (e.detail.key === 'wishlist') render();
});
window.addEventListener('storage', render);

/* ---------- Start ---------- */
if (requireLogin()) render();
