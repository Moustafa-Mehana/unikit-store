/*
 * Script of index.html — Home
 * Owner: Person 1
 *
 * Hero + profile picker · Shop by faculty · Your kit
 * Everyday essentials · search · login box in the header.
 *
 * Uses:
 *   data/*.js                  the products
 *   account-service.js         Person 2: user, academic profile, wishlist
 *   cart-service.js            Person 5: cart
 */

import { essentials } from '../../data/essentials.js';
import { engineering } from '../../data/engineering.js';
import { pharmacy } from '../../data/pharmacy.js';
import { computerScience } from '../../data/computer-science.js';
import { mis } from '../../data/mis.js';
import { appliedArts } from '../../data/applied-arts.js';
import { fineArts } from '../../data/fine-arts.js';
// import { law } from '../../data/law.js';                    ← Person 4
import {
  UNIVERSITIES, FACULTIES, getFaculty, currentUser, isLoggedIn, requireLogin, initials,
  getProfile, saveProfile, profileLabel, wishlistCount, isInWishlist, toggleWishlist
} from '../shared/account-service.js';
import { addToCart, getCartCount } from '../shared/cart-service.js';
import { PLACEHOLDER_IMAGE } from '../shared/product-service.js';

const $ = selector => document.querySelector(selector);
// a product without a price shows "Price coming soon" and can not be added to the cart
const hasPrice = p => typeof p.price === 'number';
const money = n => (typeof n === 'number' ? 'EGP ' + n.toLocaleString() : 'Price coming soon');

/* ---------- Data ---------- */
// every faculty's data (from the data/ files).
// A teammate finishes their data file → remove the // from their import line above and from their line here.
const READY = {
  engineering: engineering,
  pharmacy: pharmacy,
  'computer-science': computerScience,
  mis: mis,
  'applied-arts': appliedArts,
  'fine-arts': fineArts
  // law: law                       ← Person 4
};

// card text + picture of every faculty (ids are the same as FACULTIES in account-service.js)
const FACULTY_CARDS = {
  engineering: { desc: 'Lab instruments, power supplies and electrical parts', img: 'asset/faculty.card/5821005649591079604_121.jpg' },
  pharmacy: { desc: 'Lab tools, glassware and practical training supplies', img: 'asset/faculty.card/5821005649591079601_121.jpg' },
  'computer-science': { desc: 'Boards, sensors, displays and robotics kits', img: 'asset/faculty.card/5821005649591079600_121.jpg' },
  'applied-arts': { desc: 'Design tools, fabrics and fabrication tools', img: 'asset/faculty.card/5821005649591079602_121.jpg' },
  'fine-arts': { desc: 'Drawing, painting and sculpture materials', img: 'asset/faculty.card/5821005649591079599_121.jpg' },
  law: { desc: 'Law books, references and document organisers', img: 'asset/faculty.card/factuly of law .jpeg' },
  mis: { desc: 'Laptops, keyboards and accessories for analytics', img: 'asset/faculty.card/5821005649591079605_121.jpg' }
};

// every product on the site in one list (for search)
let ALL_PRODUCTS = essentials.products;
for (const id in READY) {
  ALL_PRODUCTS = ALL_PRODUCTS.concat(READY[id].products);
}

const findProduct = id => ALL_PRODUCTS.find(p => p.id === id);
const facultyUrl = id => 'faculty.html?f=' + id;

/* ---------- The profile used on this page ---------- */
// logged in with a profile → theirs.  Otherwise → what they pick in the form.
let profile = getProfile() || {
  university: UNIVERSITIES[0],
  faculty: 'computer-science',
  department: 'Software Engineering'
};

// the products for a profile: their department first, then the rest of the faculty (4 max)
function kitFor(p) {
  const faculty = READY[p.faculty];
  if (!faculty) return [];
  const mine = faculty.products.filter(x => x.department === p.department && x.stock > 0);
  const rest = faculty.products.filter(x => x.department !== p.department && x.stock > 0);
  return mine.concat(rest).slice(0, 4);
}

/* ---------- Small helpers ---------- */
function toast(msg) {
  $('#toastMsg').textContent = msg;
  bootstrap.Toast.getOrCreateInstance($('#toast'), { delay: 2200 }).show();
}

function options(select, list, selected, label = x => x) {
  select.innerHTML = list.map(x =>
    `<option value="${x}" ${x === selected ? 'selected' : ''}>${label(x)}</option>`).join('');
}

function stockState(stock) {
  if (stock === 0) return 'out';
  if (stock <= 5) return 'low';
  return 'in';
}

/* ---------- Drawing ---------- */
function productCard(p) {
  const faculty = getFaculty(p.faculty);
  const saved = isLoggedIn() && isInWishlist(p.id);
  const stock = stockState(p.stock);
  const stockText = { in: 'In stock', low: 'Low stock', out: 'Out of stock' };

  return `
    <div class="col-6 col-lg-3">
      <article class="uk-card uk-prod">
        <div class="img">
          <button class="uk-heart ${saved ? 'on' : ''}" data-wish="${p.id}" aria-label="Wishlist">${saved ? '♥' : '♡'}</button>
          <img src="${p.photo || PLACEHOLDER_IMAGE}" alt="${p.name}" loading="lazy">
        </div>
        <div class="body">
          <div class="meta">
            <span class="uk-pill">${faculty ? faculty.name : 'All faculties'}</span>
            ${p.rating ? `<span><span class="star">★</span> <b>${p.rating}</b></span>` : ''}
          </div>
          <h3>${p.name}</h3>
          <div class="foot">
            <div>
              <div class="uk-price">${money(p.price)}</div>
              <span class="uk-stock ${stock === 'in' ? '' : stock}">${stockText[stock]}</span>
            </div>
            <button class="uk-add" data-add="${p.id}" aria-label="Add ${p.name} to cart" ${stock === 'out' || !hasPrice(p) ? 'disabled' : ''}>🛒</button>
          </div>
        </div>
      </article>
    </div>`;
}

function showFaculties() {
  $('#facultyGrid').innerHTML = FACULTIES.map(f => {
    const card = FACULTY_CARDS[f.id];
    return `
      <div class="col-6 col-lg-3">
        <article class="uk-card uk-fac">
          <div class="art"><img src="${card.img}" alt="${f.name}" loading="lazy"></div>
          <span class="uk-pill">${f.departments.length} departments</span>
          <h3>${f.name}</h3>
          <p>${card.desc}</p>
          <a class="btn" href="${facultyUrl(f.id)}">Browse</a>
        </article>
      </div>`;
  }).join('') + `
    <div class="col-6 col-lg-3">
      <div class="uk-soon">
        <h3>More faculties soon</h3>
        <p>We’re expanding to more faculties and universities.</p>
        <button class="btn uk-btn-navy" data-msg="Thanks! We’ll tell you when your faculty is added.">Request your faculty</button>
      </div>
    </div>`;

  $('#footFac').innerHTML = FACULTIES
    .map(f => `<li><a href="${facultyUrl(f.id)}">${f.name}</a></li>`).join('');
}

function showKit() {
  const faculty = getFaculty(profile.faculty);
  const kit = kitFor(profile);

  $('#kitSub').textContent = `${faculty.name} · ${profile.department} · ${profile.university}`;
  $('#addKit').classList.toggle('d-none', kit.length === 0);
  $('#kitGrid').innerHTML = kit.map(productCard).join('');
  connectButtons($('#kitGrid'));

  $('#previewText').textContent = `${kit.length} items · ${faculty.short} · ${profile.department}`;
  $('#previewImg').innerHTML = kit.length > 0 ? `<img src="${kit[0].photo || PLACEHOLDER_IMAGE}" alt="${kit[0].name}">` : '';
}

function showEssentials() {
  $('#essGrid').innerHTML = essentials.products.map(productCard).join('');
  connectButtons($('#essGrid'));
}

function showForm() {
  options($('#selUni'), UNIVERSITIES, profile.university);
  options($('#selFac'), FACULTIES.map(f => f.id), profile.faculty, id => getFaculty(id).name);
  showDepartments();
}

function showDepartments() {
  const departments = getFaculty($('#selFac').value).departments;
  const selected = departments.includes(profile.department) ? profile.department : departments[0];
  options($('#selDept'), departments, selected);
}

// cart number, wishlist number, log in / the student
function showHeader() {
  const cart = getCartCount();
  $('#cartCount').textContent = cart;
  $('#cartCount').classList.toggle('d-none', cart === 0);

  const loggedIn = isLoggedIn();
  const wish = loggedIn ? wishlistCount() : 0;
  $('#wishCount').textContent = wish;
  $('#wishCount').classList.toggle('d-none', wish === 0);

  $('#loginLink').classList.toggle('d-none', loggedIn);
  $('#profileBox').classList.toggle('d-none', !loggedIn);
  if (loggedIn) {
    const saved = getProfile();
    $('#avatar').textContent = initials();
    $('#navUni').textContent = saved ? saved.university : currentUser().name;
    $('#navProfile').textContent = profileLabel();
  }
}

function showAll() {
  showKit();
  showEssentials();
  showHeader();
}

/* ---------- Actions ---------- */
function addProduct(id, quiet) {
  const product = findProduct(id);
  if (!addToCart(product, 1)) {
    toast(hasPrice(product) ? 'This item is out of stock' : 'The price of this item is not set yet');
    return;
  }
  showHeader();
  if (!quiet) toast(`${product.name} added to cart`);
}

function heart(id) {
  if (!requireLogin()) return;   // guests go to log in first
  const saved = toggleWishlist(findProduct(id));
  toast(saved ? 'Saved to your wishlist' : 'Removed from your wishlist');
  showAll();
}

// the 🛒 and ♡ buttons inside a box (call it after drawing cards in the box)
function connectButtons(box) {
  box.querySelectorAll('[data-add]').forEach(button => {
    button.addEventListener('click', () => addProduct(button.dataset.add));
  });
  box.querySelectorAll('[data-wish]').forEach(button => {
    button.addEventListener('click', () => heart(button.dataset.wish));
  });
}

// links and buttons that only show a small message
function connectMessages() {
  document.querySelectorAll('[data-msg]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      toast(link.dataset.msg);
    });
  });
}

$('#changeProfile').addEventListener('click', () => {
  $('#home').scrollIntoView();
  $('#selUni').focus();
});

$('#addKit').addEventListener('click', () => {
  kitFor(profile).forEach(p => addProduct(p.id, true));
  toast('Whole kit added to cart');
});

// a click outside the search → hide the results
document.addEventListener('click', e => {
  if (!$('.uk-search').contains(e.target)) {
    $('#searchResults').classList.add('d-none');
  }
});

/* ---------- Profile form ---------- */
$('#selFac').addEventListener('change', showDepartments);

$('#profileForm').addEventListener('submit', e => {
  e.preventDefault();

  profile = {
    university: $('#selUni').value,
    faculty: $('#selFac').value,
    department: $('#selDept').value
  };

  // logged in → save it in the account (the faculty page and My profile use it too)
  if (isLoggedIn()) {
    saveProfile(profile.university, profile.faculty, profile.department);
    toast('Your kit is ready — saved to your profile');
  } else {
    toast('Your kit is ready. Log in to save your profile.');
  }

  showAll();
  $('#kit').scrollIntoView();
});

/* ---------- Search ---------- */
$('#searchInput').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  const box = $('#searchResults');

  if (!q) {
    box.classList.add('d-none');
    return;
  }

  const hits = ALL_PRODUCTS.filter(p => {
    const faculty = getFaculty(p.faculty);
    return (p.name + ' ' + p.department + ' ' + (faculty ? faculty.name : '')).toLowerCase().includes(q);
  }).slice(0, 8);

  box.innerHTML = hits.length
    ? hits.map(p => `
        <div class="r">
          <img src="${p.photo || PLACEHOLDER_IMAGE}" alt="">
          <span>${p.name}<small>${money(p.price)}</small></span>
          <button class="btn btn-sm uk-btn-navy" data-add="${p.id}" ${p.stock === 0 || !hasPrice(p) ? 'disabled' : ''}>Add</button>
        </div>`).join('')
    : '<div class="r">No products found. Try “laptop” or “multimeter”.</div>';

  connectButtons(box);
  box.classList.remove('d-none');
});

/* ---------- Start ---------- */
$('#productTotal').textContent = ALL_PRODUCTS.length;
showFaculties();
showForm();
showAll();
connectMessages();
