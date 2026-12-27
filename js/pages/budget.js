/*
 * Script of budget.html — Kit budget
 *
 * The student picks products, sets a maximum budget, and sees the total, the part of the
 * budget that is used and what is left. The products come from js/shared/catalog-service.js.
 * The picked products and the budget are saved in the browser, so they are still there next time.
 *
 *   1. the filters (faculty, department) and the list of products
 *   2. the summary: total, bar, remaining, message
 *   3. buttons: Select my kit · Add selected to cart · Clear selection
 */

import {
  getFaculties, findFaculty, getCatalogProducts, getKitProducts,
  catalogEscape, catalogPrice, catalogHasPrice
} from '../shared/catalog-service.js';
import { getProfile } from '../shared/account-service.js';
import { addToCart } from '../shared/cart-service.js';
import { showCartCount } from '../shared/header-footer.js';
import { PLACEHOLDER_IMAGE } from '../shared/product-service.js';

const SAVE_KEY = 'unikit-budget';

const faculties = getFaculties();
const products = getCatalogProducts();
const byId = id => products.find(p => p.id === id);

// a product can be picked only when it has a price and is in stock
const canPick = p => catalogHasPrice(p) && p.stock > 0;

const state = { faculty: '', department: '', budget: '', picked: [] };

const $ = id => document.getElementById(id);

/* ---------- Saved in the browser ---------- */
function load() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  } catch (error) {
    saved = null;
  }
  if (!saved) return;

  state.budget = Number(saved.budget) > 0 ? Number(saved.budget) : '';
  // a product that is gone (or can not be bought now) is dropped
  state.picked = (Array.isArray(saved.picked) ? saved.picked : [])
    .filter((id, i, all) => all.indexOf(id) === i && byId(id) && canPick(byId(id)));
}

function save() {
  localStorage.setItem(SAVE_KEY, JSON.stringify({ budget: state.budget, picked: state.picked }));
}

function showMessage(text) {
  const box = $('popup-msg');
  box.textContent = text;
  box.hidden = false;
  setTimeout(() => { box.hidden = true; }, 2500);
}

/* ---------- 1. Filters + list ---------- */
function drawFilters() {
  $('b-faculty').innerHTML = '<option value="">All faculties</option>' + faculties.map(f =>
    `<option value="${f.id}" ${f.id === state.faculty ? 'selected' : ''}>${catalogEscape(f.name)}</option>`).join('');

  const faculty = findFaculty(state.faculty);
  const departments = faculty ? faculty.departments : [];
  $('b-department').disabled = departments.length === 0;
  $('b-department').innerHTML = '<option value="">All departments</option>' + departments.map(name =>
    `<option value="${catalogEscape(name)}" ${name === state.department ? 'selected' : ''}>${catalogEscape(name)}</option>`).join('');
}

function visibleProducts() {
  return products.filter(p =>
    (!state.faculty || p.faculty === state.faculty) &&
    (!state.department || p.department === state.department));
}

function drawList() {
  const list = visibleProducts();
  $('b-empty').hidden = list.length > 0;

  $('b-list').innerHTML = list.map(p => {
    const picked = state.picked.includes(p.id);
    const note = !catalogHasPrice(p) ? 'Price coming soon' : p.stock === 0 ? 'Out of stock' : catalogPrice(p.price);
    return `
      <li class="${picked ? 'is-picked' : ''}">
        <label>
          <input type="checkbox" value="${catalogEscape(p.id)}" ${picked ? 'checked' : ''} ${canPick(p) ? '' : 'disabled'}>
          <img src="${catalogEscape(p.photo || PLACEHOLDER_IMAGE)}" alt="">
          <span class="budget-name">${catalogEscape(p.name)}<small>${catalogEscape(p.department)}</small></span>
          <span class="budget-price">${note}</span>
        </label>
      </li>`;
  }).join('');
}

/* ---------- 2. Summary ---------- */
function pickedProducts() {
  return state.picked.map(byId).filter(Boolean);
}

function total() {
  return pickedProducts().reduce((sum, p) => sum + p.price, 0);
}

function drawSummary() {
  const chosen = pickedProducts();
  const sum = total();
  const hasBudget = state.budget !== '';
  const left = hasBudget ? state.budget - sum : 0;
  const percent = hasBudget ? Math.round(sum / state.budget * 100) : 0;

  $('b-total').textContent = catalogPrice(sum);
  $('b-used').textContent = hasBudget ? percent + '%' : '—';
  $('b-left-label').textContent = left < 0 ? 'Over budget by' : 'Remaining';
  $('b-left').textContent = hasBudget ? catalogPrice(Math.abs(left)) : '—';
  $('b-count').textContent = chosen.length;

  const bar = $('b-bar');
  bar.classList.toggle('is-over', hasBudget && left < 0);
  bar.setAttribute('aria-valuenow', Math.min(percent, 100));
  $('b-bar-fill').style.width = Math.min(percent, 100) + '%';

  $('b-message').className = 'budget-message' + (hasBudget && left < 0 ? ' is-over' : hasBudget && chosen.length ? ' is-ok' : '');
  $('b-message').textContent = messageFor(hasBudget, left, chosen);

  $('b-chosen').innerHTML = chosen.length
    ? chosen.map(p => `
        <li>
          <span>${catalogEscape(p.name)}</span>
          <b>${catalogPrice(p.price)}</b>
          <button type="button" class="budget-remove" data-remove="${catalogEscape(p.id)}" aria-label="Remove ${catalogEscape(p.name)}">×</button>
        </li>`).join('')
    : '<li class="budget-none">Nothing picked yet.</li>';

  $('b-add-cart').disabled = chosen.length === 0;
  $('b-clear').disabled = chosen.length === 0;
}

// what to tell the student
function messageFor(hasBudget, left, chosen) {
  if (!hasBudget) return 'Enter your maximum budget to see how much is left.';
  if (chosen.length === 0) return 'Pick the products you need and we will count them.';
  if (left >= 0) return 'You are inside your budget. ' + catalogPrice(left) + ' is left.';

  const over = -left;
  // the cheapest single product that, once removed, brings the total back inside the budget
  const fixers = chosen.filter(p => p.price >= over).sort((a, b) => a.price - b.price);
  const text = 'You are over your budget by ' + catalogPrice(over) + '. ';
  return fixers.length
    ? text + 'Removing “' + fixers[0].name + '” (' + catalogPrice(fixers[0].price) + ') brings you back inside it.'
    : text + 'Remove two or more products to get back inside it.';
}

/* ---------- 3. Clicks ---------- */
$('b-faculty').addEventListener('change', () => {
  state.faculty = $('b-faculty').value;
  state.department = '';
  drawFilters();
  drawList();
});

$('b-department').addEventListener('change', () => {
  state.department = $('b-department').value;
  drawList();
});

$('b-list').addEventListener('change', event => {
  const id = event.target.value;
  if (event.target.checked && !state.picked.includes(id)) state.picked.push(id);
  if (!event.target.checked) state.picked = state.picked.filter(x => x !== id);
  save();
  drawList();
  drawSummary();
});

$('b-chosen').addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  state.picked = state.picked.filter(id => id !== button.dataset.remove);
  save();
  drawList();
  drawSummary();
});

$('b-budget').addEventListener('input', () => {
  const value = Number($('b-budget').value);
  state.budget = value > 0 ? value : '';
  save();
  drawSummary();
});

// the kit of the student's department (when the profile is saved)
$('b-my-kit').addEventListener('click', () => {
  const profile = getProfile();
  const note = $('b-my-kit-note');
  note.hidden = false;

  if (!profile) {
    note.textContent = 'Log in and save your academic profile to pick your kit with one click.';
    return;
  }

  const kit = getKitProducts(profile).filter(canPick);
  kit.forEach(p => { if (!state.picked.includes(p.id)) state.picked.push(p.id); });
  state.faculty = profile.faculty;
  state.department = profile.department;
  save();

  note.textContent = kit.length
    ? kit.length + ' products of your kit (' + profile.department + ') are picked.'
    : 'No products of your kit can be bought yet.';
  drawFilters();
  drawList();
  drawSummary();
});

$('b-clear').addEventListener('click', () => {
  state.picked = [];
  save();
  drawList();
  drawSummary();
});

$('b-add-cart').addEventListener('click', () => {
  let added = 0;
  pickedProducts().forEach(p => { if (addToCart(p, 1)) added++; });
  showCartCount();
  showMessage(added + (added === 1 ? ' product was' : ' products were') + ' added to your cart');
});

/* ---------- Start ---------- */
load();
$('b-budget').value = state.budget;

// start with the student's own faculty and department (if the profile is saved)
const profile = getProfile();
if (profile && findFaculty(profile.faculty)) {
  state.faculty = profile.faculty;
  state.department = profile.department;
}

drawFilters();
drawList();
drawSummary();
