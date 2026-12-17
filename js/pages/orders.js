/*
 * Script of orders.html — My orders
 * Owner: Person 5
 *
 * 1. the newest order that is on its way, with the 4 steps
 * 2. tabs: All · On the way · Delivered · Cancelled
 * 3. the orders table, "Details" shows the products of one order
 *
 */

import { requireLogin, logOut } from '../shared/account-service.js';
import { getOrders, cancelOrder } from '../shared/cart-service.js';
import '../shared/header-footer.js';

requireLogin();

let filter = 'All';   // which tab is chosen
let openId = '';      // the order whose details are open

function money(value) {
  return 'EGP ' + value.toLocaleString();
}

// "17 Dec 2026"
function dateText(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// "On the way" → <span class="badge-status on-the-way">
function statusBadge(status) {
  const css = status.toLowerCase().replaceAll(' ', '-');
  return `<span class="badge-status ${css}">${status}</span>`;
}

/* ---------- 1. The order on its way ---------- */
function showCurrent() {
  const box = document.getElementById('current');
  const order = getOrders().find(o => o.status === 'On the way');

  if (!order) {
    box.hidden = true;
    return;
  }

  const place = order.method === 'pickup' ? order.pickupPoint : 'your home';

  box.hidden = false;
  box.innerHTML = `
    <div class="current-head">
      <div>
        <h2 class="box-title">Order #${order.id} · ${order.items.length} items</h2>
        <p class="small-note mb-0">Arriving at ${place}</p>
      </div>
      ${statusBadge(order.status)}
    </div>
    <div class="tracker">
      <div class="done">Order placed<small>${dateText(order.date)}</small></div>
      <div class="done">Packed<small>Ready</small></div>
      <div class="now">On the way<small>1–2 days</small></div>
      <div>${order.method === 'pickup' ? 'Ready for pickup' : 'Delivered'}<small>${place}</small></div>
    </div>`;
}

/* ---------- 2. Tabs ---------- */
document.querySelectorAll('#tabs button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('#tabs .active').classList.remove('active');
    button.classList.add('active');
    filter = button.dataset.filter;
    showTable();
  });
});

/* ---------- 3. Table ---------- */
function orderRow(order) {
  const open = openId === order.id;

  let row = `
    <tr>
      <td><b>#${order.id}</b><small>${dateText(order.date)}</small></td>
      <td>${order.items.length} items</td>
      <td><b>${money(order.total)}</b></td>
      <td>${statusBadge(order.status)}</td>
      <td><button type="button" class="button" data-details="${order.id}">${open ? 'Close' : 'Details'}</button></td>
    </tr>`;

  // the details row under it
  if (open) {
    const products = order.items.map(item =>
      `<li><span>${item.name} × ${item.qty}</span><span>${money(item.price * item.qty)}</span></li>`).join('');
    const cancel = order.status === 'On the way'
      ? `<button type="button" class="remove mt-2" data-cancel="${order.id}">Cancel this order</button>`
      : '';

    row += `
      <tr class="details-row">
        <td colspan="5">
          <ul>${products}</ul>
          <div class="small-note">Delivery ${money(order.delivery)} · Discount ${money(order.discount)} · Paid by ${order.payment}</div>
          ${cancel}
        </td>
      </tr>`;
  }
  return row;
}

function showTable() {
  const orders = getOrders().filter(o => filter === 'All' || o.status === filter);
  const body = document.getElementById('orders-body');

  if (orders.length === 0) {
    body.innerHTML = '<tr><td colspan="5" class="no-orders">No orders here.</td></tr>';
  } else {
    body.innerHTML = orders.map(orderRow).join('');
  }

  // the buttons of the rows: Details / Close and Cancel this order
  document.querySelectorAll('[data-details]').forEach(button => {
    button.addEventListener('click', () => toggleDetails(button.dataset.details));
  });
  document.querySelectorAll('[data-cancel]').forEach(button => {
    button.addEventListener('click', () => cancel(button.dataset.cancel));
  });
}

function toggleDetails(id) {
  if (openId === id) {
    openId = '';
  } else {
    openId = id;
  }
  showTable();
}

function cancel(id) {
  if (!confirm('Cancel order #' + id + '?')) return;
  cancelOrder(id);
  showCurrent();
  showTable();
}

/* ---------- Start ---------- */
// coming from checkout → "Thank you" message
const placed = new URLSearchParams(window.location.search).get('placed');
if (placed) {
  const msg = document.getElementById('placed-msg');
  msg.textContent = 'Thank you! Order #' + placed + ' is placed.';
  msg.hidden = false;
}

document.getElementById('logout').addEventListener('click', logOut);
showCurrent();
showTable();
