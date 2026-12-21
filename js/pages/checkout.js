/*
 * Script of checkout.html — Checkout
 * Owner: Person 5
 *
 * 1. fills the name, phone and email from the account
 * 2. pickup / home delivery, card / cash → shows the right fields
 * 3. "Your order" box with the totals
 * 4. checks the form, places the order, goes to My orders
 *
 */

import { requireLogin, currentUser } from '../shared/account-service.js';
import { getCart, getCartTotal, getDiscount, deliveryFee, placeOrder } from '../shared/cart-service.js';
import { PLACEHOLDER_IMAGE } from '../shared/product-service.js';

// not logged in → log in first.  Empty cart → back to the cart.
requireLogin();
if (getCart().length === 0) {
  window.location.href = 'cart.html';
}

function money(value) {
  return 'EGP ' + value.toLocaleString();
}

// the text inside an input
function value(id) {
  return document.getElementById(id).value.trim();
}

// the radio button that is chosen: "pickup" / "home", "card" / "cash"
function chosen(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

/* ---------- 1. Fill from the account ---------- */
const user = currentUser();
if (user) {
  document.getElementById('c-name').value = user.name;
  document.getElementById('c-phone').value = user.phone;
  document.getElementById('c-email').value = user.email;
}
document.getElementById('home-fee').textContent = '2–3 days · ' + money(deliveryFee('home'));

/* ---------- 2. Show the right fields ---------- */
function showFields() {
  const home = chosen('method') === 'home';
  document.getElementById('pickup-field').hidden = home;
  document.getElementById('address-field').hidden = !home;
  document.getElementById('card-fields').hidden = chosen('payment') === 'cash';
  showSummary();
}

document.querySelectorAll('input[type="radio"]').forEach(radio => {
  radio.addEventListener('change', showFields);
});

/* ---------- 3. Your order ---------- */
function showSummary() {
  const subtotal = getCartTotal();
  const delivery = deliveryFee(chosen('method'));
  const discount = getDiscount();

  document.getElementById('mini-list').innerHTML = getCart().map(item => `
    <div class="mini-line">
      <span class="cart-photo"><img src="${item.photo || PLACEHOLDER_IMAGE}" alt=""></span>
      <div>${item.name}<small>Qty ${item.qty}</small></div>
      <b>${money(item.price * item.qty)}</b>
    </div>`).join('');

  document.getElementById('subtotal').textContent = money(subtotal);
  document.getElementById('delivery').textContent = delivery === 0 ? 'Free · campus pickup' : money(delivery);
  document.getElementById('discount').textContent = '− ' + money(discount);
  document.getElementById('total').textContent = money(subtotal - discount + delivery);
}

/* ---------- 4. Check + place the order ---------- */
// returns the error text, or "" when everything is OK
function checkForm() {
  if (value('c-name') === '') return 'Enter your full name.';
  if (value('c-phone').length < 11) return 'Enter your phone number (11 numbers).';
  if (!value('c-email').includes('@')) return 'Enter your university email.';
  if (chosen('method') === 'home' && value('address') === '') return 'Enter your home address.';

  if (chosen('payment') === 'card') {
    if (value('card-number').length < 16) return 'Enter the 16 numbers of your card.';
    if (value('card-expiry') === '') return 'Enter the expiry date of your card.';
    if (value('card-cvv').length < 3) return 'Enter the CVV (3 numbers on the back of the card).';
  }
  return '';
}

document.getElementById('checkout-form').addEventListener('submit', event => {
  event.preventDefault();

  const msg = document.getElementById('form-msg');
  const error = checkForm();
  if (error !== '') {
    msg.textContent = error;
    msg.hidden = false;
    return;
  }

  const order = placeOrder({
    name: value('c-name'),
    phone: value('c-phone'),
    method: chosen('method'),
    pickupPoint: value('pickup-point'),
    address: value('address'),
    payment: chosen('payment') === 'card' ? 'Card' : 'Cash on delivery'   // the card number is never saved
  });

  window.location.href = 'orders.html?placed=' + order.id;
});

/* ---------- Start ---------- */
showFields();
