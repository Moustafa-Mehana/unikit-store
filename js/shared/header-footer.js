/*
 * js/shared/header-footer.js
 * Owner: Person 1
 *
 * Draws the header (logo, links, search, wishlist, cart count, the student)
 * and the footer on every page that has these two empty boxes:
 *
 *   <div id="site-header"></div>   …page…   <div id="site-footer"></div>
 *
 * Import it in your page file. It draws them by itself:
 *   import { showCartCount } from '../shared/header-footer.js';
 * Styles: css/layout.css
 *
 *   showCartCount()   → call it after you change the cart, to update the number
 */

import { currentUser, getProfile, initials, profileLabel } from './account-service.js';
import { getCartCount } from './cart-service.js';

const HF_ICONS = {
  logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>',
  cart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 6H6"/></svg>'
};

const HF_LINKS = [
  { text: 'Home', href: 'index.html' },
  { text: 'Faculties', href: 'faculty.html' },
  { text: 'All products', href: 'products.html' },
  { text: 'Orders', href: 'orders.html' }
];

const HF_FACULTIES = [
  ['engineering', 'Engineering'],
  ['pharmacy', 'Pharmacy'],
  ['computer-science', 'Computer Science'],
  ['applied-arts', 'Applied Arts'],
  ['fine-arts', 'Fine Arts'],
  ['law', 'Law'],
  ['mis', 'MIS']
];

// "cart.html" from the link of this page
function hfThisPage() {
  return window.location.pathname.split('/').pop() || 'index.html';
}

function hfUserBox() {
  const user = currentUser();
  if (!user) {
    return '<a href="login.html" class="user"><span class="user-name">Log in</span></a>';
  }

  const profile = getProfile();
  return `
    <a href="profile.html" class="user">
      <span class="user-circle">${initials()}</span>
      <span class="user-text">
        <span class="user-name d-block">${profile ? profile.university : user.name}</span>
        <span class="user-sub">${profileLabel()}</span>
      </span>
    </a>`;
}

function drawHeader() {
  const box = document.getElementById('site-header');
  if (!box) return;

  const page = hfThisPage();
  const links = HF_LINKS.map(link => {
    const active = link.href === page ? 'active' : '';
    return `<a href="${link.href}" class="${active}">${link.text}</a>`;
  }).join('');

  box.innerHTML = `
    <header class="header">
      <div class="container-page">
        <a href="index.html" class="logo"><span class="logo-icon">${HF_ICONS.logo}</span>UniKit</a>
        <nav class="top-links">${links}</nav>
        <form class="search" action="products.html">
          ${HF_ICONS.search}
          <input type="search" name="q" placeholder="Search tools — lab coat, Arduino, drafting set">
        </form>
        <a href="wishlist.html" class="icon-link" aria-label="Wishlist">${HF_ICONS.heart}</a>
        <a href="cart.html" class="icon-link" aria-label="Cart">
          ${HF_ICONS.cart}
          <span class="cart-count" id="cart-count" hidden></span>
        </a>
        ${hfUserBox()}
      </div>
    </header>`;

  showCartCount();
}

function drawFooter() {
  const box = document.getElementById('site-footer');
  if (!box) return;

  const faculties = HF_FACULTIES
    .map(([id, name]) => `<a href="faculty.html?f=${id}">${name}</a>`)
    .join('');

  box.innerHTML = `
    <footer class="footer">
      <div class="container-page">
        <div class="footer-cols">
          <div>
            <a href="index.html" class="logo"><span class="logo-icon">${HF_ICONS.logo}</span>UniKit</a>
            <p>Every tool your degree asks for — sorted by<br>university, faculty and department.</p>
          </div>
          <div><h4>Faculties</h4>${faculties}</div>
          <div>
            <h4>Help</h4>
            <a href="orders.html">Track an order</a>
            <a href="#">Delivery to campus</a>
            <a href="#">Returns</a>
            <a href="#">Contact us</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Sell with us</a>
            <a href="#">Student ambassadors</a>
            <a href="#">Terms &amp; privacy</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 UniKit</span>
          <span>Made for university students</span>
        </div>
      </div>
    </footer>`;
}

// the yellow number on the cart icon
export function showCartCount() {
  const count = document.getElementById('cart-count');
  if (!count) return;

  const n = getCartCount();
  count.textContent = n;
  count.hidden = n === 0;
}

drawHeader();
drawFooter();
