/*
 * Script of checkout.html — Checkout
 * Owner: Person 5
 *
 * What goes here: everything that makes checkout.html work
 * (Contact · delivery · payment · place order).
 * Uses the shared files in js/shared/ — never another page file.
 */
// js/pages/checkout.js — Person 5 (صفحة الدفع بس)

const form = document.getElementById('checkout-form');
const summary = document.getElementById('summary');

function safeText(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

function money(value) {
  return value.toFixed(2) + ' EGP';
}

function renderSummary() {
  const items = getCart();

  // لو السلة فاضية ارجع لصفحة السلة
  if (items.length === 0) {
    location.href = 'cart.html';
    return;
  }

  summary.innerHTML = items.map(item => `
    <div class="d-flex justify-content-between">
      <span>${safeText(item.name)} × ${item.qty}</span>
      <span>${money(item.price * item.qty)}</span>
    </div>`).join('') + `
    <hr>
    <strong>Total: ${money(getCartTotal())}</strong>`;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const customer = {
    name: form.elements['name'].value.trim(),
    phone: form.elements['phone'].value.trim(),
    address: form.elements['address'].value.trim()
  };

  // المسافات لوحدها مش بيانات
  if (customer.name.length < 3 || customer.address.length < 5) {
    alert('Please enter your full name and address.');
    return;
  }

  if (placeOrder(customer)) location.href = 'orders.html';
});

renderSummary();