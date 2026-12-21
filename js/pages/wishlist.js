/*
 * Script of wishlist.html — Wishlist
 * Owner: Person 2
 */

import { getFaculty, getWishlist, removeFromWishlist, requireLogin, logOut } from '../shared/account-service.js';
import { addToCart } from '../shared/cart-service.js';
import { showCartCount } from '../shared/header-footer.js';
import { PLACEHOLDER_IMAGE } from '../shared/product-service.js';

const HEART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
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

/* ---------- One card (same look as the faculty pages) ---------- */
function productCard(p) {
  const stock = stockState(p.stock);
  const link = 'product.html?id=' + p.id;
  const faculty = getFaculty(p.faculty) || { name: '' };
  const disabled = stock === 'out' || !hasPrice(p) ? 'disabled' : '';

  return `
    <article class="product">
      <a class="product-photo" href="${link}"><img src="${p.photo || PLACEHOLDER_IMAGE}" alt="${p.name}"></a>
      <button class="heart" data-heart="${p.id}" aria-label="Remove">${HEART_ICON}</button>

      <div class="product-body">
        <div class="product-meta">
          <span class="tag">${faculty.name}</span>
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

/* ---------- Draw the page ---------- */
function showWishlist() {
  const list = getWishlist();

  document.getElementById('count-text').textContent = list.length + (list.length === 1 ? ' saved product' : ' saved products');
  document.getElementById('wishlist-grid').innerHTML = list.map(productCard).join('');

  // the buttons of the cards
  document.querySelectorAll('#wishlist-grid .heart').forEach(button => {
    button.addEventListener('click', () => clickHeart(button.dataset.heart));
  });
  document.querySelectorAll('#wishlist-grid .cart-btn').forEach(button => {
    button.addEventListener('click', () => clickCart(button.dataset.cart));
  });

  // empty → show the "Nothing saved yet" box and hide the "Add all" button
  document.getElementById('empty').hidden = list.length > 0;
  document.getElementById('add-all').hidden = list.length === 0;
}

function showMessage(text) {
  const box = document.getElementById('popup-msg');
  box.textContent = text;
  box.hidden = false;
  setTimeout(() => { box.hidden = true; }, 2500);
}

/* ---------- Buttons ---------- */
function clickHeart(id) {
  removeFromWishlist(id);
  showWishlist();
  showMessage('Removed from wishlist');
}

// addToCart() is in cart-service.js (Person 5): it needs the whole product
function clickCart(id) {
  const product = getWishlist().find(p => p.id === id);
  if (addToCart(product, 1)) {
    showCartCount();   // the number in the header
    showMessage('Added to cart');
  } else {
    showMessage('This item is out of stock.');
  }
}

document.getElementById('add-all').addEventListener('click', () => {
  let added = 0;
  getWishlist().forEach(p => {
    if (addToCart(p, 1)) added++;
  });
  showCartCount();

  if (added === 0) {
    showMessage('Nothing to add — every item is out of stock.');
  } else {
    showMessage(`Added ${added} ${added === 1 ? 'item' : 'items'} to cart`);
  }
});

document.getElementById('logout').addEventListener('click', logOut);

/* ---------- Start: not logged in → go to login.html ---------- */
if (requireLogin()) showWishlist();
