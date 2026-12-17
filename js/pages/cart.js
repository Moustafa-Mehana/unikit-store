/*
 * Script of cart.html — Cart
 * Owner: Person 5
 *
 * What goes here: everything that makes cart.html work
 * (Items · quantity · discount code · order summary).
 * Uses the shared files in js/shared/ — never another page file.
 */
// js/pages/cart.js — Person 5 (صفحة السلة بس)

const cartBox = document.getElementById('cart-box');

function safeText(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML.replace(/"/g, '&quot;');
}

function money(value) {
  return value.toFixed(2) + ' EGP';
}

function renderCart() {
  const items = getCart();

  if (items.length === 0) {
    cartBox.innerHTML = `
      <div class="card p-4 text-center">
        <p>Your cart is empty.</p>
        <a href="products.html" class="btn btn-primary">Browse products</a>
      </div>`;
    return;
  }

  // data-index: رقم المنتج في السلة
  const rows = items.map((item, index) => `
    <div class="card p-3 mb-3">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 class="h5 mb-1">${safeText(item.name)}</h2>
          <div>${money(item.price)}</div>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-outline-primary btn-sm" data-action="minus" data-index="${index}" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button class="btn btn-outline-primary btn-sm" data-action="plus" data-index="${index}" aria-label="Increase">+</button>
          <button class="btn btn-outline-danger btn-sm" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </div>
    </div>`).join('');

  cartBox.innerHTML = `
    ${rows}
    <div class="card p-3">
      <h2 class="h5">Total: ${money(getCartTotal())}</h2>
      <a href="checkout.html" class="btn btn-primary">Checkout</a>
    </div>`;
}

// مستمع واحد لكل الزراير
cartBox.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const item = getCart()[button.dataset.index];
  const action = button.dataset.action;

  if (action === 'plus') updateQty(item.id, item.qty + 1);
  if (action === 'minus') updateQty(item.id, item.qty - 1);
  if (action === 'remove') removeFromCart(item.id);

  renderCart();
});

renderCart();