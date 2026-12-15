/*
 * Script of wishlist.html — Wishlist
 * Owner: Person 2
 * Uses: js/shared/account-service.js, js/shared/cart-service.js (Person 5, for addToCart)
 */

const HEART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
const CART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 6H6"/></svg>';

// stock number → "in" / "low" / "out"  (used as a CSS class too)
function stockState(stock) {
  if (stock === 0) return 'out';
  if (stock <= 5) return 'low';
  return 'in';
}

const STOCK_TEXT = { in: 'In stock', low: 'Low stock', out: 'Out of stock' };

/* ---------- One card (same look as the faculty pages) ---------- */
function productCard(p) {
  const stock = stockState(p.stock);
  const link = 'product.html?id=' + p.id;
  const faculty = getFaculty(p.faculty);
  const disabled = stock === 'out' ? 'disabled' : '';

  return `
    <article class="product">
      <a class="product-photo" href="${link}"><img src="${p.photo}" alt="${p.name}"></a>
      <button class="heart" onclick="clickHeart('${p.id}')" aria-label="Remove">${HEART_ICON}</button>

      <div class="product-body">
        <div class="product-meta">
          <span class="tag">${faculty.name}</span>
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

/* ---------- Draw the page ---------- */
function showWishlist() {
  const list = getWishlist();

  document.getElementById('count-text').textContent = list.length + ' saved products';
  document.getElementById('wishlist-grid').innerHTML = list.map(productCard).join('');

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

// addToCart() comes from cart-service.js (Person 5) when it is ready
function clickCart(id) {
  if (typeof addToCart !== 'function') {
    showMessage('The cart is not ready yet.');
    return;
  }
  addToCart(id, 1);
  showMessage('Added to cart');
}

document.getElementById('add-all').addEventListener('click', () => {
  if (typeof addToCart !== 'function') {
    showMessage('The cart is not ready yet.');
    return;
  }

  let added = 0;
  getWishlist().forEach(p => {
    if (p.stock > 0) {
      addToCart(p.id, 1);
      added++;
    }
  });
  showMessage('Added ' + added + ' items to cart');
});

document.getElementById('logout').addEventListener('click', logOut);

/* ---------- Start: not logged in → go to login.html ---------- */
if (requireLogin()) showWishlist();
