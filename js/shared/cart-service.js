/*
 * js/shared/cart-service.js
 * Owner: Person 5
 *
 * The cart and orders:
 * - add / remove / change quantity
 * - cart count and totals (subtotal, delivery, discount)
 * - place an order
 * - my orders + order status
 *
 * Other files only call the functions listed for this file in docs/TEAM-PLAN.md section 4.
 */
// js/shared/cart-service.js — Person 5 (السلة)
// أسماء الدوال مؤقتة لحد ما نراجع docs/TEAM-PLAN.md



// بترجع كل المنتجات اللي في السلة
// js/shared/cart-service.js — Person 5 (السلة)
// أسماء الدوال مؤقتة لحد ما نراجع docs/TEAM-PLAN.md


// بترجع كل المنتجات اللي في السلة

// js/shared/cart-service.js — Person 5 (السلة)
// أسماء الدوال مؤقتة لحد ما نراجع docs/TEAM-PLAN.md

const CART_KEY = 'unikit_cart';

// بترجع كل المنتجات اللي في السلة
function getCart() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_KEY));
    // بنشيل أي منتج فاضي اتحفظ قبل كده
    return Array.isArray(items) ? items.filter(item => item.id) : [];
  } catch (error) {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

// product = { id, name, price, image }
function addToCart(product, qty = 1) {
  // لازم المنتج كله، مش رقمه بس
  if (!product || !product.id) return false;

  const items = getCart();
  const found = items.find(item => item.id === product.id);

  if (found) {
    found.qty += qty;
  } else {
    items.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image || '',
      qty: qty
    });
  }
  saveCart(items);
  return true;
}

function updateQty(id, qty) {
  if (qty < 1) return;
  const items = getCart();
  const found = items.find(item => item.id === id);
  if (found) found.qty = qty;
  saveCart(items);
}

function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
}

function clearCart() {
  saveCart([]);
}

// للعداد اللي في الـ header
function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// faculty.js بينادي العداد بالاسم ده
function cartCount() {
  return getCartCount();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

// ---------- الطلبات ----------
const ORDERS_KEY = 'unikit_orders';

function getOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY));
    return Array.isArray(orders) ? orders : [];
  } catch (error) {
    return [];
  }
}

// customer = { name, phone, address }
function placeOrder(customer) {
  const items = getCart();
  if (items.length === 0) return null;

  const order = {
    id: Date.now(),
    date: new Date().toISOString(),
    customer: customer,
    items: items,
    total: getCartTotal(),
    payment: 'Cash on delivery',
    status: 'On the way'
  };

  const orders = getOrders();
  orders.unshift(order); // الأحدث في الأول
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  clearCart();
  return order;
}