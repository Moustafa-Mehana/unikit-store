/*
 * js/shared/cart-service.js
 * Owner: Person 5
 *
 * The cart and the orders. Saved in the browser (localStorage).
 * Use it in your page file with import, for example:
 *   import { addToCart, getCartCount } from '../shared/cart-service.js';
 *
 *   addToCart(product, qty)   → true if added (send the whole product, not its id)
 *   getCart()                 → [ { id, name, price, photo, faculty, department, stock, qty } ]
 *   updateQty(id, qty)        qty 0 removes it
 *   removeFromCart(id)
 *   clearCart()
 *   getCartCount()            → 3
 *   getCartTotal()            → the subtotal in EGP
 *
 *   applyDiscount(code)       → "" if OK, or the error text   (the code is STUDENT10)
 *   getDiscount()             → the discount in EGP
 *   deliveryFee(method)       → "pickup" = 0, "home" = 50
 *
 *   placeOrder(details)       → the new order
 *   getOrders()               → the orders of the student who is logged in
 *   cancelOrder(id)
 */

import { currentUser } from './account-service.js';

/* ---------- Cart ---------- */
export function getCart() {
  let items;
  try {
    items = JSON.parse(localStorage.getItem('unikit-cart'));
  } catch (error) {
    items = null;                       // damaged data in the browser → an empty cart
  }
  if (!Array.isArray(items)) return [];

  // a line without a real price or quantity is dropped (it could look free)
  return items.filter(item => item && typeof item.price === 'number' && item.qty >= 1);
}

function saveCart(items) {
  localStorage.setItem('unikit-cart', JSON.stringify(items));
  // an empty cart has no discount (it is applied again with the code)
  if (items.length === 0) localStorage.removeItem('unikit-discount');
}

export function addToCart(product, qty = 1) {
  if (!product || product.stock === 0) return false;
  if (typeof product.price !== 'number') return false;   // no price yet → not for sale (never EGP 0)

  const items = getCart();
  const found = items.find(item => item.id === product.id);

  // never more than the store has
  if (found) {
    if (found.qty >= product.stock) return false;
    found.qty = Math.min(found.qty + qty, product.stock);
  } else {
    items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      photo: product.photo,
      faculty: product.faculty,
      department: product.department,
      stock: product.stock,
      qty: Math.min(qty, product.stock)
    });
  }

  saveCart(items);
  return true;
}

export function updateQty(id, qty) {
  if (qty <= 0) {
    removeFromCart(id);
    return;
  }
  const items = getCart();
  const item = items.find(line => line.id === id);
  if (!item) return;
  item.qty = Math.min(Math.floor(qty), item.stock);   // not more than the store has
  saveCart(items);
}

export function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
}

export function clearCart() {
  saveCart([]);
  localStorage.removeItem('unikit-discount');
}

export function getCartCount() {
  let count = 0;
  getCart().forEach(item => { count = count + item.qty; });
  return count;
}

export function getCartTotal() {
  let total = 0;
  getCart().forEach(item => { total = total + item.price * item.qty; });
  return total;
}

/* ---------- Discount + delivery ---------- */
// one code: STUDENT10 = 10% off
export function applyDiscount(code) {
  if (code.trim().toUpperCase() !== 'STUDENT10') return 'This code is not valid.';
  if (localStorage.getItem('unikit-discount') === 'yes') return 'This code is already applied.';   // it is not added twice
  localStorage.setItem('unikit-discount', 'yes');
  return '';
}

export function getDiscount() {
  if (localStorage.getItem('unikit-discount') !== 'yes') return 0;
  return Math.round(getCartTotal() * 10 / 100);
}

export function deliveryFee(method) {
  if (method === 'home') return 50;
  return 0;
}

/* ---------- Orders ---------- */
function getAllOrders() {
  try {
    return JSON.parse(localStorage.getItem('unikit-orders')) || [];
  } catch (error) {
    return [];
  }
}

function saveAllOrders(orders) {
  localStorage.setItem('unikit-orders', JSON.stringify(orders));
}

export function getOrders() {
  const user = currentUser();
  if (!user) return [];
  return getAllOrders().filter(order => order.email === user.email);
}

// details = { name, phone, method, pickupPoint, address, payment }
export function placeOrder(details) {
  const subtotal = getCartTotal();
  const discount = getDiscount();
  const delivery = deliveryFee(details.method);

  const order = {
    id: String(Date.now()).slice(-6),      // a short number like 482913
    email: currentUser().email,
    date: new Date().toISOString(),
    name: details.name,
    phone: details.phone,
    method: details.method,
    pickupPoint: details.pickupPoint,
    address: details.address,
    payment: details.payment,
    items: getCart(),
    subtotal: subtotal,
    discount: discount,
    delivery: delivery,
    total: subtotal - discount + delivery,
    status: 'On the way'                    // On the way · Delivered · Cancelled
  };

  const orders = getAllOrders();
  orders.unshift(order);                    // newest first
  saveAllOrders(orders);
  clearCart();
  return order;
}

export function cancelOrder(id) {
  const orders = getAllOrders();
  orders.find(order => order.id === id).status = 'Cancelled';
  saveAllOrders(orders);
}
