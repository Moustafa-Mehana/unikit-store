/*
 * Script of compare.html — Compare products
 * Owner: Person 3
 *
 * Shows the products picked with the Compare buttons (up to 4) side by side.
 * The picked products are kept in product-service.js. A link can pick them too:  compare.html?ids=aa-01,fa-01
 */

import { showCartCount } from '../shared/header-footer.js';
import { addToCart } from '../shared/cart-service.js';
import {
  PLACEHOLDER_IMAGE, COMPARE_MAX, loadProducts, findProduct, getFacultyName,
  formatPrice, escapeHtml as esc, starString, getStockStatus, getRating,
  getCompare, addToCompareDetailed, removeFromCompare, clearCompare, onCompareChange
} from '../shared/product-service.js';

const root = document.getElementById('compare-root');
let notices = [];          // messages about the URL (unknown ids, limit reached)
let highlightDiffs = true;
let feedback = null;       // { text, type } shown above the table

init();

async function init() {
  const products = await loadProducts();
  syncFromUrl(products.length > 0);
  render();
  onCompareChange(render);
  bindEvents();
  showCartCount();
}

/* ---------- URL + saved list ---------- */
/**
 * Saved list and ?ids= are merged into ONE list (no duplicates, max 4).
 * Afterwards the URL is rewritten to match the list, so removing a product and refreshing
 * never brings it back.
 */
function syncFromUrl(dataLoaded) {
  const raw = new URLSearchParams(location.search).get('ids') || '';
  const urlIds = [...new Set(raw.split(',').map((s) => s.trim()).filter(Boolean))];
  const unknown = [];
  const overflow = [];

  urlIds.forEach((id) => {
    if (!findProduct(id)) { unknown.push(id); return; }
    const result = addToCompareDetailed(id);
    if (result.reason === 'limit') overflow.push(id);
  });

  // Drop saved ids that no longer exist in the data (only if the data actually loaded).
  if (dataLoaded) getCompare().forEach((id) => { if (!findProduct(id)) removeFromCompare(id); });

  if (unknown.length) notices.push(`Skipped unknown product ${unknown.length > 1 ? 'IDs' : 'ID'}: ${unknown.join(', ')}.`);
  if (overflow.length) notices.push(`You can compare up to ${COMPARE_MAX} products, so ${overflow.join(', ')} ${overflow.length > 1 ? 'were' : 'was'} not added.`);
}

function updateUrl(ids) {
  const url = location.pathname + (ids.length ? `?ids=${ids.map(encodeURIComponent).join(',')}` : '');
  history.replaceState(null, '', url);
}

/* ---------- rendering ---------- */
function render() {
  const ids = getCompare().filter((id) => findProduct(id));
  const products = ids.map((id) => findProduct(id));
  updateUrl(ids);
  document.title = products.length ? `Compare (${products.length}) — UniKit` : 'Compare products — UniKit';

  root.innerHTML = `
    <header class="cmp-head">
      <div>
        <h1 class="cmp-title">Compare products</h1>
        <p class="cmp-count" id="cmp-count">${products.length} of ${COMPARE_MAX} selected</p>
      </div>
      ${products.length ? `<div class="cmp-tools">
        <label class="cmp-check"><input type="checkbox" id="cmp-diff" ${highlightDiffs ? 'checked' : ''}> Highlight differences</label>
        ${products.length < COMPARE_MAX ? '<a class="cmp-btn cmp-btn--outline" href="products.html">Add more</a>' : ''}
        <button type="button" class="cmp-btn cmp-btn--outline" data-action="clear">Clear all</button>
      </div>` : ''}
    </header>
    ${notices.map((n) => `<p class="cmp-notice" role="status">${esc(n)}</p>`).join('')}
    ${feedback ? `<p class="cmp-notice cmp-notice--${feedback.type}" role="status">${feedback.html || esc(feedback.text)}</p>` : ''}
    ${products.length > 1 ? summaryHtml(products) : ''}
    ${products.length ? tableHtml(products) : emptyHtml()}`;
}

function emptyHtml() {
  return `<section class="cmp-empty" aria-labelledby="cmp-empty-title">
    <h2 id="cmp-empty-title">Nothing to compare yet</h2>
    <p>Pick up to ${COMPARE_MAX} products and see their price, rating, stock and specifications side by side.</p>
    <ol class="cmp-steps">
      <li>Open <strong>All products</strong> or any product page.</li>
      <li>Press <strong>Compare</strong> on the products you like.</li>
      <li>Come back here to see the differences.</li>
    </ol>
    <a class="cmp-btn cmp-btn--primary" href="products.html">Browse products</a>
  </section>`;
}

function image(p) { return (p.photo && p.photo.trim()) || PLACEHOLDER_IMAGE; }
function hasPrice(p) { return typeof p.price === 'number' && Number.isFinite(p.price); }

// The cheapest price and the best average rating. Each one is null when it can not be told
// apart (fewer than 2 products have the value, or all the values are the same).
function winners(products) {
  const prices = products.map((p) => (hasPrice(p) ? p.price : null));
  const averages = products.map((p) => { const r = getRating(p.id, p); return r.count ? r.average : null; });
  const pick = (values, best) => {
    const numbers = values.filter((v) => v !== null);
    if (numbers.length < 2 || Math.min(...numbers) === Math.max(...numbers)) return null;
    return best(...numbers);
  };
  return { prices, averages, lowest: pick(prices, Math.min), top: pick(averages, Math.max) };
}

// one line above the table: who is the cheapest and who is the best rated
function summaryHtml(products) {
  const w = winners(products);
  const names = (values, target) => products.filter((p, i) => values[i] === target).map((p) => esc(p.name)).join(' and ');
  const parts = [];
  if (w.lowest !== null) parts.push(`Lowest price: <strong>${names(w.prices, w.lowest)}</strong> (${esc(formatPrice(w.lowest))})`);
  if (w.top !== null) parts.push(`Top rated: <strong>${names(w.averages, w.top)}</strong> (${w.top.toFixed(1)} out of 5)`);
  return parts.length ? `<p class="cmp-summary">${parts.join(' · ')}</p>` : '';
}

function tableHtml(products) {
  const ratings = products.map((p) => getRating(p.id, p));
  const stocks = products.map((p) => getStockStatus(p.stock));

  const { prices, lowest, top } = winners(products);

  // Every row: label + one cell (html) per product + raw values used to detect differences.
  const rows = [];
  const row = (label, cells, values) => rows.push({ label, cells, values: values || cells });

  row('Faculty', products.map((p) => esc(getFacultyName(p))), products.map(getFacultyName));
  row('Department', products.map((p) => esc(p.department || '—')), products.map((p) => p.department || ''));
  row('Price', products.map((p, i) => `<strong>${esc(formatPrice(p.price))}</strong>${prices[i] !== null && prices[i] === lowest ? ' <span class="cmp-tag">Lowest</span>' : ''}`), prices);
  row('Rating', ratings.map((r) => (r.count ? `<span class="cmp-stars" aria-hidden="true">${starString(r.average)}</span> ${r.average.toFixed(1)}<span class="cmp-sr"> out of 5</span>${r.average === top ? ' <span class="cmp-tag">Top rated</span>' : ''}` : 'No ratings yet')), ratings.map((r) => r.average));
  row('Reviews', ratings.map((r) => String(r.count)), ratings.map((r) => r.count));
  row('Stock', stocks.map((s, i) => `<span class="cmp-stock cmp-stock--${s.level}">${esc(s.level === 'low' ? `Low stock (${s.available} left)` : s.label)}</span>`), stocks.map((s) => s.level));
  row('Description', products.map((p) => esc(p.description || '—')), products.map((p) => p.description || ''));

  const specKeys = [];
  products.forEach((p) => Object.keys(p.specs || {}).forEach((k) => { if (!specKeys.includes(k)) specKeys.push(k); }));

  const usedIn = products.map((p) => (Array.isArray(p.usedIn) ? p.usedIn.filter(Boolean) : []));

  const bodyRows = rows.map(rowHtml).join('') +
    (specKeys.length ? `<tr class="cmp-section"><th scope="colgroup" colspan="${products.length + 1}">Specifications</th></tr>` +
      specKeys.map((key) => {
        const values = products.map((p) => (p.specs && p.specs[key] != null ? String(p.specs[key]) : ''));
        return rowHtml({ label: key, cells: values.map((v) => (v ? esc(v) : '<span class="cmp-missing">—</span>')), values });
      }).join('') : '') +
    (usedIn.some((u) => u.length) ? rowHtml({
      label: 'Used in',
      cells: usedIn.map((u) => (u.length ? `<ul class="cmp-list">${u.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : '—')),
      values: usedIn.map((u) => u.join('|'))
    }) : '');

  return `<div class="cmp-scroll" role="region" aria-label="Product comparison table" tabindex="0">
    <table class="cmp-table${highlightDiffs ? ' cmp-table--diff' : ''}" id="cmp-table">
      <caption class="cmp-sr">Comparison of ${products.length} product${products.length > 1 ? 's' : ''}</caption>
      <thead><tr><th scope="col" class="cmp-corner">Product</th>
        ${products.map((p) => `<th scope="col" class="cmp-prod">
          <button type="button" class="cmp-remove" data-remove="${esc(p.id)}" aria-label="Remove ${esc(p.name)} from comparison">✕</button>
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="cmp-prod__img"><img src="${esc(image(p))}" alt="${esc(p.name)}" loading="lazy"></a>
          <a class="cmp-prod__name" href="product.html?id=${encodeURIComponent(p.id)}">${esc(p.name)}</a>
        </th>`).join('')}</tr></thead>
      <tbody>${bodyRows}
        <tr class="cmp-actions"><th scope="row">Buy</th>
          ${products.map((p, i) => {
            const off = stocks[i].level === 'out' || !hasPrice(p);
            return `<td><button type="button" class="cmp-btn cmp-btn--primary" data-add="${esc(p.id)}" ${off ? 'disabled' : ''}>${stocks[i].level === 'out' ? 'Out of stock' : (!hasPrice(p) ? 'No price yet' : 'Add to cart')}</button>
              <a class="cmp-link" href="product.html?id=${encodeURIComponent(p.id)}">View details</a></td>`;
          }).join('')}
        </tr>
      </tbody></table></div>`;
}

function rowHtml(r) {
  const differs = new Set(r.values.map((v) => String(v))).size > 1;
  return `<tr class="${differs ? 'is-diff' : ''}"><th scope="row">${esc(r.label)}</th>${r.cells.map((c) => `<td>${c}</td>`).join('')}</tr>`;
}

/* ---------- events ---------- */
function bindEvents() {
  root.addEventListener('click', (e) => {
    const remove = e.target.closest('[data-remove]');
    if (remove) {
      feedback = null;
      notices = [];
      removeFromCompare(remove.dataset.remove);
      render(); // also runs via onCompareChange; harmless if storage failed
      return;
    }
    const add = e.target.closest('[data-add]');
    if (add) { handleAddToCart(add.dataset.add); return; }
    if (e.target.closest('[data-action="clear"]')) { notices = []; feedback = null; clearCompare(); render(); }
  });

  root.addEventListener('change', (e) => {
    if (e.target.id === 'cmp-diff') {
      highlightDiffs = e.target.checked;
      document.getElementById('cmp-table').classList.toggle('cmp-table--diff', highlightDiffs);
    }
  });

  root.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG' && !e.target.dataset.fallback) {
      e.target.dataset.fallback = '1';
      e.target.src = PLACEHOLDER_IMAGE;
    }
  }, true);
}

function handleAddToCart(id) {
  const product = findProduct(id);
  if (!product) return;
  // The cart service needs the COMPLETE product object, not just the id.
  const added = addToCart(product, 1);
  if (added) {
    showCartCount();
    feedback = { type: 'success', html: `Added ${esc(product.name)} to your cart. <a href="cart.html">View cart</a>` };
  } else {
    feedback = { type: 'error', text: `${product.name} could not be added (out of stock or invalid).` };
  }
  render();
}