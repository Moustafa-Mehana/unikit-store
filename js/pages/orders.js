/*
 * Script of orders.html — My orders
 * Owner: Person 5
 *
 * What goes here: everything that makes orders.html work
 * (Current order + tracker · orders table).
 * Uses the shared files in js/shared/ — never another page file.
 */
// js/pages/orders.js — Person 5 (صفحة طلباتي بس)

const ordersBox = document.getElementById('orders-box');

function safeText(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

function money(value) {
  return value.toFixed(2) + ' EGP';
}

function renderOrders() {
  const orders = getOrders();

  if (orders.length === 0) {
    ordersBox.innerHTML = `
      <div class="card p-4 text-center">
        <p>No orders yet.</p>
        <a href="products.html" class="btn btn-primary">Browse products</a>
      </div>`;
    return;
  }

  ordersBox.innerHTML = orders.map(order => `
    <div class="card p-3 mb-3">
      <div class="d-flex flex-wrap justify-content-between gap-2">
        <h2 class="h5">Order #${order.id}</h2>
        <span>${safeText(order.status)}</span>
      </div>
      <p>${new Date(order.date).toLocaleDateString('en-GB')}</p>
      <ul>
        ${order.items.map(item => `<li>${safeText(item.name)} × ${item.qty}</li>`).join('')}
      </ul>
      <strong>Total: ${money(order.total)}</strong>
    </div>`).join('');
}

renderOrders();