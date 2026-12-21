/*
 * js/shared/catalog-service.js
 * Owner: Person 4
 *
 * Catalog logic only (no product data here). It reads the faculty data files (data/*.js)
 * and gives the pages (products.js, and any page that needs the catalog):
 *
 *   getFaculties()                      → the 7 faculties (name, departments, icon, photos, product count…)
 *   findFaculty(id)                     → one faculty, or null   (account-service.js already has getFaculty)
 *   getCatalogProducts()                → every product of every faculty whose data file is ready
 *   getProductsByFaculty(id)            → the products of one faculty
 *   getProductsByDepartment(id, name)   → the products of one department of a faculty
 *   searchProducts(text)                → products matching the words typed
 *   filterProducts(criteria)            → see below
 *   sortProducts(list, how, options)    → "recommended" | "price-asc" | "price-desc" | "name" | "rating"
 *   getKitProducts(profile)             → products of the student's faculty + department
 *   renderCatalogCard(product, options) → product card HTML (until product-card.js is ready)
 *
 * filterProducts({ text, faculty, department, year, minPrice, maxPrice, inStockOnly, minRating })
 *   faculty and department can be one value or a list. Every filter that is given must match.
 *   "year" only works when the products have a year field.
 *
 * Import it:   import { getFaculties, filterProducts } from '../shared/catalog-service.js';
 */

// "import * as" is used because the data file of a faculty that is not finished yet
// (applied-arts, fine-arts) has no export: a normal import would stop the whole page.
import * as engineeringData from '../../data/engineering.js';
import * as pharmacyData from '../../data/pharmacy.js';
import * as computerScienceData from '../../data/computer-science.js';
import * as appliedArtsData from '../../data/applied-arts.js';
import * as fineArtsData from '../../data/fine-arts.js';
import * as lawData from '../../data/law.js';
import * as misData from '../../data/mis.js';

// the data of every faculty (undefined while its data file has no export)
const CATALOG_DATA = {
  'engineering': engineeringData.engineering,
  'pharmacy': pharmacyData.pharmacy,
  'computer-science': computerScienceData.computerScience,
  'applied-arts': appliedArtsData.appliedArts,
  'fine-arts': fineArtsData.fineArts,
  'law': lawData.law,
  'mis': misData.mis
};

/* ---------- The 7 faculties ---------- */
const CATALOG_FACULTIES = [
  { id: 'engineering',      name: 'Engineering' },
  { id: 'pharmacy',         name: 'Pharmacy' },
  { id: 'computer-science', name: 'Computer Science' },
  { id: 'applied-arts',     name: 'Applied Arts' },
  { id: 'fine-arts',        name: 'Fine Arts' },
  { id: 'law',              name: 'Law' },
  { id: 'mis',              name: 'MIS' }
];

export const CATALOG_STOCK_TEXT = { in: 'In stock', low: 'Low stock', out: 'Out of stock' };

const CATALOG_HEART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
const CATALOG_CART_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 6H6"/></svg>';

/* ---------- Where the data comes from ---------- */
function catalogFacultyData(id) {
  return CATALOG_DATA[id] || null;
}

/* ---------- Small helpers ---------- */
export function catalogEscape(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text == null ? '' : text).replace(/[&<>"']/g, c => map[c]);
}

// a product without a price yet shows "Price coming soon" (never EGP 0)
export function catalogHasPrice(product) {
  return typeof product.price === 'number';
}

export function catalogPrice(number) {
  if (typeof number !== 'number') return 'Price coming soon';
  return 'EGP ' + number.toLocaleString('en-US');
}

// stock is a number: 0 = out, 1 to 5 = low, more = in stock
export function catalogStockState(stock) {
  if (stock === 0) return 'out';
  if (stock <= 5) return 'low';
  return 'in';
}

function catalogHasNumber(value) {
  return value !== '' && value !== null && value !== undefined && !isNaN(value);
}

/* ---------- Faculties ---------- */
export function getFaculties() {
  return CATALOG_FACULTIES.map(item => {
    const data = catalogFacultyData(item.id);
    const products = data && data.products ? data.products : [];
    return {
      id: item.id,
      name: (data && data.name) || item.name,
      tagline: (data && data.tagline) || '',
      description: (data && data.description) || '',
      departments: (data && data.departments) || [],
      icon: (data && data.icon) || '',
      heroPhotos: (data && data.heroPhotos) || [],
      productCount: products.length,
      ready: products.length > 0          // false = the data file is still empty
    };
  });
}

export function findFaculty(id) {
  return getFaculties().find(f => f.id === id) || null;
}

/* ---------- Products ---------- */
export function getCatalogProducts() {
  let all = [];
  CATALOG_FACULTIES.forEach(item => {
    const data = catalogFacultyData(item.id);
    if (!data || !data.products) return;
    // make sure every product knows its faculty
    all = all.concat(data.products.map(p => Object.assign({ faculty: item.id }, p)));
  });
  return all;
}

export function getProductsByFaculty(id) {
  return getCatalogProducts().filter(p => p.faculty === id);
}

export function getProductsByDepartment(id, department) {
  return getProductsByFaculty(id).filter(p => p.department === department);
}

// every word typed must appear in the name, department, faculty or description
export function searchProducts(text) {
  const words = String(text || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const all = getCatalogProducts();
  if (words.length === 0) return all;

  return all.filter(p => {
    const faculty = findFaculty(p.faculty);
    const haystack = [p.name, p.department, faculty ? faculty.name : '', p.description]
      .join(' ').toLowerCase();
    return words.every(word => haystack.includes(word));
  });
}

export function filterProducts(criteria) {
  const c = criteria || {};
  const faculties = [].concat(c.faculty || []);
  const departments = [].concat(c.department || []);

  return searchProducts(c.text).filter(p => {
    if (faculties.length && !faculties.includes(p.faculty)) return false;
    if (departments.length && !departments.includes(p.department)) return false;
    if (c.year && Number(p.year) !== Number(c.year)) return false;
    if (catalogHasNumber(c.minPrice) || catalogHasNumber(c.maxPrice)) {
      if (!catalogHasPrice(p)) return false;      // no price → can not be inside a price range
    }
    if (catalogHasNumber(c.minPrice) && p.price < Number(c.minPrice)) return false;
    if (catalogHasNumber(c.maxPrice) && p.price > Number(c.maxPrice)) return false;
    if (c.inStockOnly && p.stock === 0) return false;
    if (c.minRating && (p.rating || 0) < c.minRating) return false;
    return true;
  });
}

// options.kitIds: ids to show first when sorting by "recommended"
export function sortProducts(list, how, options) {
  const items = list.slice();
  const kit = (options && options.kitIds) || [];

  // products without a price always go last
  const low = p => (catalogHasPrice(p) ? p.price : Infinity);
  const high = p => (catalogHasPrice(p) ? p.price : -Infinity);

  if (how === 'price-asc') {
    items.sort((a, b) => (low(a) === low(b) ? 0 : low(a) < low(b) ? -1 : 1));
  } else if (how === 'price-desc') {
    items.sort((a, b) => (high(a) === high(b) ? 0 : high(a) > high(b) ? -1 : 1));
  } else if (how === 'name') {
    items.sort((a, b) => a.name.localeCompare(b.name));
  } else if (how === 'rating') {
    items.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.reviews || 0) - (a.reviews || 0));
  } else {
    items.sort((a, b) =>
      (kit.includes(b.id) ? 1 : 0) - (kit.includes(a.id) ? 1 : 0) ||
      (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
      (b.rating || 0) - (a.rating || 0));
  }
  return items;
}

// profile = { university, faculty, department } from getProfile() (account-service.js)
export function getKitProducts(profile) {
  if (!profile || !profile.faculty) return [];
  return getCatalogProducts().filter(p =>
    p.faculty === profile.faculty &&
    (!profile.department || p.department === profile.department) &&
    (!profile.year || !p.year || p.year === profile.year));
}

/* ---------- Card (used until product-card.js is ready) ---------- */
// options: { saved: true/false, comparing: true/false }
export function renderCatalogCard(p, options) {
  const opt = options || {};
  const stock = catalogStockState(p.stock);
  const link = 'product.html?id=' + encodeURIComponent(p.id);
  const faculty = findFaculty(p.faculty);
  const photo = p.photo
    ? '<img src="' + catalogEscape(p.photo) + '" alt="' + catalogEscape(p.name) + '" loading="lazy">'
    : '<span class="photo-placeholder">Photo</span>';

  return `
    <article class="product">
      <a class="product-photo" href="${link}">${photo}</a>
      <button type="button" class="heart ${opt.saved ? 'saved' : ''}" data-action="wish" data-id="${catalogEscape(p.id)}" aria-label="Save to wishlist">${CATALOG_HEART_ICON}</button>
      <div class="product-body">
        <div class="product-meta">
          <span class="tag">${catalogEscape(faculty ? faculty.name : p.faculty)}</span>
          <span class="rating"><span class="star">★</span> <b>${p.rating || '–'}</b> (${p.reviews || 0})</span>
        </div>
        <a class="product-name" href="${link}">${catalogEscape(p.name)}</a>
        <span class="product-sub">${catalogEscape(p.department || '')}</span>
        <div class="product-foot">
          <div>
            <div class="price">${catalogPrice(p.price)}</div>
            <span class="stock ${stock}">${CATALOG_STOCK_TEXT[stock]}</span>
          </div>
          <button type="button" class="cart-btn" data-action="cart" data-id="${catalogEscape(p.id)}" aria-label="Add to cart" ${stock === 'out' || !catalogHasPrice(p) ? 'disabled' : ''}>${CATALOG_CART_ICON}</button>
        </div>
        <button type="button" class="compare-btn ${opt.comparing ? 'on' : ''}" data-action="compare" data-id="${catalogEscape(p.id)}" aria-pressed="${opt.comparing ? 'true' : 'false'}">${opt.comparing ? '✓ Comparing' : '+ Compare'}</button>
      </div>
    </article>`;
}