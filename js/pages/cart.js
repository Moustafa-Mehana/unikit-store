/*
 * Script of cart.html — Cart
 * Owner: Person 5
 *
 * 1. "Your kit" bar: how many products of your department are in the cart
 * 2. one line per product: − / + quantity, remove
 * 3. order summary: subtotal, delivery, discount code, total
 *
 */

import { engineering } from '../../data/engineering.js';
import { pharmacy } from '../../data/pharmacy.js';
import { computerScience } from '../../data/computer-science.js';
import { mis } from '../../data/mis.js';
import { law } from '../../data/law.js';
import { appliedArts } from '../../data/applied-arts.js';
import { fineArts } from '../../data/fine-arts.js';
import { getProfile, getFaculty, getDelivery } from '../shared/account-service.js';
import {
  getCart, addToCart, updateQty, removeFromCart,
  getCartCount, getCartTotal, applyDiscount, getDiscount, deliveryFee
} from '../shared/cart-service.js';
import { showCartCount } from '../shared/header-footer.js';
import { PLACEHOLDER_IMAGE } from '../shared/product-service.js';

// the faculties' data (from the data/ files)
const CART_FACULTIES = {
  engineering: engineering,
  pharmacy: pharmacy,
  'computer-science': computerScience,
  mis: mis,
  law: law,
  'applied-arts': appliedArts,
  'fine-arts': fineArts
};

function money(value) {
  return 'EGP ' + value.toLocaleString();
}

function showMessage(text) {
  const box = document.getElementById('popup-msg');
  box.textContent = text;
  box.hidden = false;
  setTimeout(() => { box.hidden = true; }, 2500);
}

/* ---------- 1. Your kit ---------- */
// the products of the student's department
function myKit() {
  const profile = getProfile();
  if (!profile || !CART_FACULTIES[profile.faculty]) return [];

  return CART_FACULTIES[profile.faculty].products.filter(p => {
    return p.department === profile.department && p.stock > 0 && typeof p.price === 'number';
  });
}

function showKit() {
  const box = document.getElementById('kit-box');
  const kit = myKit();
  const cartIds = getCart().map(item => item.id);
  const missing = kit.filter(p => !cartIds.includes(p.id));
  const have = kit.length - missing.length;

  // no kit, or the whole kit is already in the cart → hide the bar
  if (kit.length === 0 || missing.length === 0) {
    box.hidden = true;
    return;
  }

  box.hidden = false;
  box.innerHTML = `
    <div>
      <b>Your kit · ${getProfile().department}</b> — ${have} of ${kit.length} items are in the cart.
      <div class="kit-bar-line"><span style="width: ${have / kit.length * 100}%"></span></div>
    </div>
    <button type="button" class="button" id="add-missing">Add the missing items</button>`;

  document.getElementById('add-missing').addEventListener('click', addMissing);
}

function addMissing() {
  const cartIds = getCart().map(item => item.id);
  myKit().forEach(p => {
    if (!cartIds.includes(p.id)) addToCart(p, 1);
  });
  showMessage('Your whole kit is in the cart');
  showCart();
}

/* ---------- 2. Products ---------- */
function cartLine(item) {
  const faculty = getFaculty(item.faculty);
  const tag = faculty ? `<span class="tag">${faculty.name}</span>` : '';
  const stockText = item.stock <= 5 ? 'Low stock' : 'In stock';
  const stockClass = item.stock <= 5 ? 'low' : 'in';
  // can't take more than the store has
  const noMore = item.qty >= item.stock ? 'disabled' : '';

  return `
    <div class="cart-line">
      <span class="cart-photo"><img src="${item.photo || PLACEHOLDER_IMAGE}" alt="${item.name}"></span>
      <div class="cart-info">
        ${tag}
        <span class="cart-name">${item.name}</span>
        <span class="small-note">${item.department}</span>
        <div><span class="stock ${stockClass}">${stockText}</span></div>
      </div>
      <div class="qty">
        <button type="button" data-id="${item.id}" data-qty="${item.qty - 1}">−</button>
        <b>${item.qty}</b>
        <button type="button" data-id="${item.id}" data-qty="${item.qty + 1}" ${noMore}>+</button>
      </div>
      <div class="cart-price">
        <b>${money(item.price * item.qty)}</b>
        <button type="button" class="remove" data-remove="${item.id}">Remove</button>
      </div>
    </div>`;
}

function changeQty(id, qty) {
  updateQty(id, qty);
  showCart();
}

function removeItem(id) {
  removeFromCart(id);
  showMessage('Removed from cart');
  showCart();
}


/* ---------- 3. Summary ---------- */
function showSummary() {
  const subtotal = getCartTotal();
  const delivery = deliveryFee(getDelivery().method);   // the choice saved in My profile
  const discount = getDiscount();

  document.getElementById('sub-label').textContent = 'Subtotal (' + getCartCount() + ' items)';
  document.getElementById('subtotal').textContent = money(subtotal);
  document.getElementById('delivery').textContent = delivery === 0 ? 'Free · campus pickup' : money(delivery);
  document.getElementById('discount').textContent = '− ' + money(discount);
  document.getElementById('total').textContent = money(subtotal - discount + delivery);
}

document.getElementById('code-form').addEventListener('submit', event => {
  event.preventDefault();
  const msg = document.getElementById('code-msg');
  const error = applyDiscount(document.getElementById('code').value);

  msg.hidden = false;
  if (error === '') {
    msg.className = 'msg green';
    msg.textContent = 'Discount applied.';
  } else {
    msg.className = 'msg red';
    msg.textContent = error;
  }
  showSummary();
});

/* ---------- Draw the page ---------- */
function showCart() {
  const items = getCart();

  // empty cart → show the "Your cart is empty" box only
  document.getElementById('cart-page').hidden = items.length === 0;
  document.getElementById('cart-empty').hidden = items.length > 0;

  document.getElementById('item-count').textContent = getCartCount() + ' items';
  document.getElementById('cart-list').innerHTML = items.map(cartLine).join('');

  // the buttons of the lines: − / + and Remove
  document.querySelectorAll('#cart-list .qty button').forEach(button => {
    button.addEventListener('click', () => changeQty(button.dataset.id, Number(button.dataset.qty)));
  });
  document.querySelectorAll('#cart-list .remove').forEach(button => {
    button.addEventListener('click', () => removeItem(button.dataset.remove));
  });
  showKit();
  showSummary();
  showCartCount();   // the number in the header
}

showCart();
