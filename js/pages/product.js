// js/pages/product.js  (Person 3) — Product details page: product.html?id=aa-01
import { showCartCount } from '../shared/header-footer.js';
import { addToCart } from '../shared/cart-service.js';
import { isLoggedIn, toggleWishlist, isInWishlist } from '../shared/account-service.js';
import {
  PLACEHOLDER_IMAGE, COMPARE_MAX, loadProducts, findProduct, getFacultyName,
  formatPrice, escapeHtml as esc, starString, getStockStatus,
  getRating, getRatingBreakdown, getProductReviews, validateReview, addProductReview, hasUserReviewed,
  getProductQuestions, addProductQuestion, addProductAnswer,
  getCompare, isCompared, addToCompareDetailed, removeFromCompare, onCompareChange
} from '../shared/product-service.js';

const root = document.getElementById('product-root');
let allProducts = [];
let product = null;
let selectedImage = 0;
let activeTab = 'specs';

// ------------------------------------------------------------------ start

init();

async function init() {
  const id = (new URLSearchParams(location.search).get('id') || '').trim();
  allProducts = await loadProducts();
  product = id ? findProduct(id) : null;

  if (!product) {
    renderNotFound(id);
    return;
  }
  document.title = `${product.name} — UniKit`;
  renderPage();
  bindEvents();
  onCompareChange(renderCompareButton);
  showCartCount();
}

// ------------------------------------------------------------------ helpers

function images() {
  const list = Array.isArray(product.photos) && product.photos.length ? product.photos : [product.photo];
  const clean = list.filter((src) => typeof src === 'string' && src.trim());
  return clean.length ? clean : [PLACEHOLDER_IMAGE]; // add more paths later via product.photos
}

function formatDate(iso) {
  const d = new Date(iso);
  return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function hasPrice() { return typeof product.price === 'number' && Number.isFinite(product.price); }

function stars(average) {
  return `<span class="pd-stars" role="img" aria-label="${average ? `${average} out of 5 stars` : 'No ratings yet'}">${starString(average)}</span>`;
}

function say(message, type = 'success', html = false) {
  const box = document.getElementById('pd-feedback');
  if (!box) return;
  box.className = `pd-feedback pd-feedback--${type}`;
  if (html) box.innerHTML = message; else box.textContent = message;
}

function loginLink(text) { return `<a href="login.html">${text}</a>`; }

// ------------------------------------------------------------------ rendering

function renderNotFound(id) {
  document.title = 'Product not found — UniKit';
  root.innerHTML = `
    <section class="pd-empty" aria-labelledby="nf-title">
      <h1 id="nf-title">Product not found</h1>
      <p>${id ? `We couldn't find a product with the ID “${esc(id)}”.` : 'No product was selected.'}
         It may have been removed or the link may be incorrect.</p>
      <a class="pd-btn pd-btn--primary" href="products.html">Browse all products</a>
    </section>`;
}

function renderPage() {
  const faculty = getFacultyName(product);
  const stock = getStockStatus(product.stock);

  root.innerHTML = `
    <nav class="pd-crumbs" aria-label="Breadcrumb">
      <a href="index.html">Home</a><span aria-hidden="true">/</span>
      <a href="faculty.html?id=${esc(product.faculty)}">${esc(faculty)}</a><span aria-hidden="true">/</span>
      <span aria-current="page">${esc(product.name)}</span>
    </nav>

    <section class="pd-main" aria-label="Product overview">
      <div class="pd-gallery" id="pd-gallery"></div>

      <div class="pd-info">
        <div class="pd-badges">
          <span class="pd-badge">${esc(faculty)}</span>
          ${product.department ? `<span class="pd-badge">${esc(product.department)}</span>` : ''}
          ${product.year ? `<span class="pd-badge pd-badge--yellow">Year ${esc(product.year)}</span>` : ''}
          <span class="pd-badge pd-badge--${stock.level}" id="pd-stock-badge">${esc(stockText(stock))}</span>
        </div>
        <h1 class="pd-title">${esc(product.name)}</h1>
        <div class="pd-rating" id="pd-rating-line"></div>
        <h2 class="pd-price">${esc(formatPrice(product.price))}</h2>
        <p class="pd-desc">${esc(product.description || 'No description available yet.')}</p>
        ${usedInHtml()}

        <div class="pd-buy">
          <div class="pd-qty" role="group" aria-label="Quantity">
            <button type="button" class="pd-qty__btn" data-qty="dec" aria-label="Decrease quantity">−</button>
            <input id="pd-qty" class="pd-qty__input" type="number" inputmode="numeric" min="1"
                   max="${Math.max(1, stock.available)}" value="1" aria-label="Quantity">
            <button type="button" class="pd-qty__btn" data-qty="inc" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="pd-btn pd-btn--primary pd-btn--grow" data-action="add-cart"
                  ${stock.level === 'out' || !hasPrice() ? 'disabled' : ''}>Add to cart</button>
        </div>
        <div class="pd-secondary">
          <button type="button" class="pd-btn pd-btn--outline" data-action="wishlist" id="pd-wish-btn"></button>
          <button type="button" class="pd-btn pd-btn--outline" data-action="compare" id="pd-compare-btn"></button>
        </div>
        <p class="pd-note" id="pd-buy-note">${buyNote(stock)}</p>
        <div id="pd-feedback" class="pd-feedback" role="status" aria-live="polite"></div>

        <ul class="pd-policies">
          <li>Delivery to your faculty · 1–2 days</li>
          <li>Return unopened items within 14 days</li>
        </ul>
      </div>
    </section>

    <section class="pd-card pd-tabs-card" aria-label="Product details">
      <div class="pd-tabs" role="tablist" aria-label="Product information">
        <button type="button" role="tab" id="tab-specs" aria-controls="panel-specs" data-tab="specs">Specifications</button>
        <button type="button" role="tab" id="tab-reviews" aria-controls="panel-reviews" data-tab="reviews">Reviews</button>
        <button type="button" role="tab" id="tab-questions" aria-controls="panel-questions" data-tab="questions">Questions</button>
      </div>
      <div class="pd-panel" role="tabpanel" id="panel-specs" aria-labelledby="tab-specs"></div>
      <div class="pd-panel" role="tabpanel" id="panel-reviews" aria-labelledby="tab-reviews"></div>
      <div class="pd-panel" role="tabpanel" id="panel-questions" aria-labelledby="tab-questions"></div>
    </section>

    <section class="pd-related" id="pd-related"></section>`;

  renderGallery();
  renderRatingLine();
  renderWishlistButton();
  renderCompareButton();
  renderSpecs();
  renderReviews();
  renderQuestions();
  renderRelated();
  showTab(activeTab);
}

function stockText(stock) {
  if (stock.level === 'low') return `Low stock — only ${stock.available} left`;
  return stock.label;
}

function buyNote(stock) {
  if (stock.level === 'out') return 'This product is currently out of stock.';
  if (!hasPrice()) return 'The price for this product has not been set yet, so it cannot be added to the cart.';
  return `${stock.available} available`;
}

function usedInHtml() {
  const list = Array.isArray(product.usedIn) ? product.usedIn.filter(Boolean) : [];
  if (!list.length) return '';
  return `<div class="pd-usedin"><span class="pd-usedin__label">Used in:</span>
    ${list.map((c) => `<span class="pd-chip">${esc(c)}</span>`).join('')}</div>
    <p class="pd-usedin__hint">Listed by your department for ${product.year ? `Year ${esc(product.year)}` : 'your course'}.</p>`;
}

function renderGallery() {
  const list = images();
  if (selectedImage >= list.length) selectedImage = 0;
  const thumbs = list.length > 1 ? `
    <div class="pd-thumbs" role="group" aria-label="Product photos">
      ${list.map((src, i) => `
        <button type="button" class="pd-thumb${i === selectedImage ? ' is-active' : ''}" data-thumb="${i}"
                aria-label="Show photo ${i + 1} of ${list.length}" aria-pressed="${i === selectedImage}">
          <img src="${esc(src)}" alt="" loading="lazy">
        </button>`).join('')}
    </div>` : '';
  document.getElementById('pd-gallery').innerHTML = `
    <div class="pd-stage"><img id="pd-main-img" src="${esc(list[selectedImage])}"
      alt="${esc(product.name)}${list.length > 1 ? ` — photo ${selectedImage + 1} of ${list.length}` : ''}"></div>${thumbs}`;
}

function renderRatingLine() {
  const r = getRating(product.id, product);
  document.getElementById('pd-rating-line').innerHTML = r.count
    ? `${stars(r.average)} <strong>${r.average.toFixed(1)}</strong>
       <a href="#panel-reviews" data-tab-link="reviews">(${r.count} review${r.count === 1 ? '' : 's'})</a>`
    : `${stars(0)} <a href="#panel-reviews" data-tab-link="reviews">No reviews yet</a>`;
}

function renderWishlistButton() {
  const saved = safe(() => isInWishlist(product.id));
  const btn = document.getElementById('pd-wish-btn');
  btn.textContent = saved ? '♥ Saved' : '♡ Save';
  btn.setAttribute('aria-pressed', String(!!saved));
}

function renderCompareButton() {
  const btn = document.getElementById('pd-compare-btn');
  if (!btn) return;
  const on = isCompared(product.id);
  btn.textContent = on ? `✓ In compare (${getCompare().length}/${COMPARE_MAX})` : 'Compare';
  btn.setAttribute('aria-pressed', String(on));
}

function safe(fn) { try { return fn(); } catch (e) { return false; } }

function renderSpecs() {
  const specs = product.specs && typeof product.specs === 'object' ? Object.entries(product.specs) : [];
  document.getElementById('panel-specs').innerHTML = specs.length
    ? `<dl class="pd-specs">${specs.map(([k, v]) => `<div class="pd-specs__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`
    : '<p class="pd-muted">No specifications have been added for this product yet.</p>';
}

function renderReviews() {
  const r = getRating(product.id, product);
  const dist = getRatingBreakdown(product.id);
  const reviews = getProductReviews(product.id);

  const bars = [5, 4, 3, 2, 1].map((n) => {
    const pct = dist.total ? Math.round((dist[n] / dist.total) * 100) : 0;
    return `<div class="pd-bar"><span>${n} ★</span>
      <div class="pd-bar__track" aria-hidden="true"><div class="pd-bar__fill" style="width:${pct}%"></div></div>
      <span>${pct}%</span></div>`;
  }).join('');

  document.getElementById('panel-reviews').innerHTML = `
    <div class="pd-reviews-grid">
      <div class="pd-summary">
        <p class="pd-summary__score">${r.count ? r.average.toFixed(1) : '–'}<small> / 5</small></p>
        ${stars(r.average)}
        <p class="pd-muted">${r.count} review${r.count === 1 ? '' : 's'}</p>
        <div class="pd-bars" aria-label="Rating distribution of reviews written on UniKit">${bars}</div>
        <p class="pd-muted pd-small">${dist.total
          ? `Bars show the ${dist.total} review${dist.total === 1 ? '' : 's'} written on UniKit.`
          : 'Bars appear once students write reviews on UniKit.'}</p>
      </div>
      <div>
        ${reviewFormHtml()}
        <h3 class="pd-h3">Student reviews</h3>
        ${reviews.length
          ? `<ul class="pd-list">${reviews.map(reviewCard).join('')}</ul>`
          : '<p class="pd-muted">No written reviews yet. Be the first to review this product.</p>'}
      </div>
    </div>`;
}

function reviewCard(rv) {
  return `<li class="pd-item">
    <div class="pd-item__head"><strong>${esc(rv.userName)}</strong> <time datetime="${esc(rv.date)}">${esc(formatDate(rv.date))}</time></div>
    ${stars(rv.rating)}
    <p>${esc(rv.text)}</p></li>`;
}

function reviewFormHtml() {
  if (!isLoggedIn()) return `<p class="pd-gate">${loginLink('Log in')} to write a review.</p>`;
  if (hasUserReviewed(product.id)) return '<p class="pd-gate">Thanks — you have already reviewed this product.</p>';
  return `<form class="pd-form" id="pd-review-form" novalidate>
    <h3 class="pd-h3">Write a review</h3>
    <fieldset class="pd-rate">
      <legend>Your rating</legend>
      <div class="pd-rate__stars">
        ${[5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="rate-${n}" value="${n}">
          <label for="rate-${n}" title="${n} star${n > 1 ? 's' : ''}"><span class="sr-only">${n} star${n > 1 ? 's' : ''}</span>★</label>`).join('')}
      </div>
    </fieldset>
    <p class="pd-error" data-error="rating" role="alert"></p>
    <label class="pd-label" for="review-text">Your review</label>
    <textarea id="review-text" name="text" rows="4" maxlength="1000" placeholder="What did you use it for? How did it work?"></textarea>
    <p class="pd-error" data-error="text" role="alert"></p>
    <button type="submit" class="pd-btn pd-btn--primary">Submit review</button>
    <p class="pd-form__msg" data-msg role="status"></p>
  </form>`;
}

function renderQuestions() {
  const questions = getProductQuestions(product.id);
  document.getElementById('panel-questions').innerHTML = `
    ${isLoggedIn()
      ? `<form class="pd-form" id="pd-question-form" novalidate>
          <h3 class="pd-h3">Ask a question</h3>
          <label class="pd-label" for="question-text">Your question</label>
          <textarea id="question-text" name="text" rows="3" maxlength="500" placeholder="e.g. Is this on the Year 2 course list?"></textarea>
          <p class="pd-error" data-error="text" role="alert"></p>
          <button type="submit" class="pd-btn pd-btn--primary">Post question</button>
          <p class="pd-form__msg" data-msg role="status"></p>
        </form>`
      : `<p class="pd-gate">${loginLink('Log in')} to ask a question.</p>`}
    <h3 class="pd-h3">Questions and answers</h3>
    ${questions.length ? `<ul class="pd-list">${questions.map(questionCard).join('')}</ul>`
      : '<p class="pd-muted">No questions yet. Ask the first one.</p>'}`;
}

function questionCard(q) {
  const answers = q.answers.length
    ? q.answers.map((a) => `<div class="pd-answer"><span class="pd-tag pd-tag--a">Answer</span>
        <p>${esc(a.text)}</p><small>${esc(a.userName)} · ${esc(formatDate(a.date))}</small></div>`).join('')
    : '<p class="pd-pending">Waiting for an answer.</p>';
  const form = isLoggedIn()
    ? `<form class="pd-answer-form" data-qid="${esc(q.id)}" novalidate>
        <label class="sr-only" for="ans-${esc(q.id)}">Your answer</label>
        <input id="ans-${esc(q.id)}" name="text" type="text" maxlength="500" placeholder="Write an answer">
        <button type="submit" class="pd-btn pd-btn--outline pd-btn--sm">Answer</button>
        <p class="pd-error" data-error="text" role="alert"></p>
      </form>`
    : '';
  return `<li class="pd-item"><div class="pd-item__head"><span class="pd-tag pd-tag--q">Question</span>
    <strong>${esc(q.userName)}</strong> <time datetime="${esc(q.date)}">${esc(formatDate(q.date))}</time></div>
    <p>${esc(q.text)}</p>${answers}${form}</li>`;
}

function relatedProducts() {
  const sameFaculty = allProducts.filter((p) => p.id !== product.id && p.faculty === product.faculty);
  if (product.year) {
    const sameYear = sameFaculty.filter((p) => String(p.year) === String(product.year));
    if (sameYear.length) return { title: `Others in Year ${product.year} also bought`, items: sameYear.slice(0, 4) };
  }
  const sameDept = sameFaculty.filter((p) => p.department === product.department);
  if (sameDept.length) return { title: `More from ${product.department}`, items: sameDept.slice(0, 4) };
  return null;
}

function renderRelated() {
  const box = document.getElementById('pd-related');
  const found = relatedProducts();
  if (!found) { box.hidden = true; return; }
  box.innerHTML = `<h2 class="pd-h2">${esc(found.title)}</h2>
    <div class="pd-related__grid">${found.items.map((p) => {
      const stock = getStockStatus(p.stock);
      const r = getRating(p.id, p);
      const img = (p.photo && p.photo.trim()) || PLACEHOLDER_IMAGE;
      return `<a class="pd-rcard" href="product.html?id=${encodeURIComponent(p.id)}">
        <span class="pd-rcard__img"><img src="${esc(img)}" alt="" loading="lazy"></span>
        <span class="pd-rcard__name">${esc(p.name)}</span>
        <span class="pd-rcard__meta">${r.count ? `${starString(r.average)} ${r.average.toFixed(1)}` : 'No reviews yet'}</span>
        <span class="pd-rcard__price">${esc(formatPrice(p.price))}</span>
        <span class="pd-badge pd-badge--${stock.level}">${esc(stock.label)}</span></a>`;
    }).join('')}</div>`;
}

// ------------------------------------------------------------------ tabs

function showTab(name) {
  activeTab = name;
  root.querySelectorAll('[data-tab]').forEach((tab) => {
    const on = tab.dataset.tab === name;
    tab.classList.toggle('is-active', on);
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
  });
  ['specs', 'reviews', 'questions'].forEach((n) => { document.getElementById(`panel-${n}`).hidden = n !== name; });
}

// ------------------------------------------------------------------ events

function bindEvents() {
  root.addEventListener('click', onClick);
  root.addEventListener('input', (e) => { if (e.target.id === 'pd-qty') clampQty(); });
  root.addEventListener('submit', onSubmit);
  root.addEventListener('keydown', onTabKeys);
  // <img> error events do not bubble, so listen in the capture phase.
  root.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG' && !e.target.dataset.fallback) {
      e.target.dataset.fallback = '1';
      e.target.src = PLACEHOLDER_IMAGE;
    }
  }, true);
}

function onClick(e) {
  const tab = e.target.closest('[data-tab]');
  if (tab) { showTab(tab.dataset.tab); return; }

  const tabLink = e.target.closest('[data-tab-link]');
  if (tabLink) { e.preventDefault(); showTab(tabLink.dataset.tabLink); document.getElementById('panel-' + tabLink.dataset.tabLink).scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }

  const thumb = e.target.closest('[data-thumb]');
  if (thumb) { selectedImage = Number(thumb.dataset.thumb); renderGallery(); return; }

  const qtyBtn = e.target.closest('[data-qty]');
  if (qtyBtn) { setQty(currentQty() + (qtyBtn.dataset.qty === 'inc' ? 1 : -1)); return; }

  const action = e.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'add-cart') handleAddToCart();
  if (action.dataset.action === 'wishlist') handleWishlist();
  if (action.dataset.action === 'compare') handleCompare();
}

function onTabKeys(e) {
  const tab = e.target.closest('[role="tab"]');
  if (!tab || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const names = ['specs', 'reviews', 'questions'];
  const next = names[(names.indexOf(tab.dataset.tab) + (e.key === 'ArrowRight' ? 1 : names.length - 1)) % names.length];
  showTab(next);
  document.getElementById(`tab-${next}`).focus();
}

// quantity ------------------------------------------------------------

function maxQty() { return Math.max(1, getStockStatus(product.stock).available); }
function currentQty() { const n = parseInt(document.getElementById('pd-qty').value, 10); return Number.isFinite(n) ? n : 1; }
function setQty(n) { document.getElementById('pd-qty').value = Math.min(maxQty(), Math.max(1, n)); }
function clampQty() {
  const input = document.getElementById('pd-qty');
  if (input.value === '') return; // let the person finish typing
  setQty(currentQty());
}

// actions ----------------------------------------------------------------

function handleAddToCart() {
  const stock = getStockStatus(product.stock);
  const qty = currentQty();
  if (stock.level === 'out') return say('This product is out of stock.', 'error');
  if (!hasPrice()) return say('This product has no price yet, so it cannot be added.', 'error');
  if (!Number.isInteger(qty) || qty < 1) { setQty(1); return say('Quantity must be at least 1.', 'error'); }
  if (qty > stock.available) { setQty(stock.available); return say(`Only ${stock.available} available.`, 'error'); }

  // The cart service needs the COMPLETE product object, not just the id.
  const added = addToCart(product, qty);
  if (added) {
    showCartCount();
    say(`Added ${qty} × ${product.name} to your cart. <a href="cart.html">View cart</a>`, 'success', true);
  } else {
    say('Could not add this product to the cart. It may be out of stock.', 'error');
  }
}

function handleWishlist() {
  if (!isLoggedIn()) return say(`${loginLink('Log in')} to save products to your wishlist.`, 'error', true);
  safe(() => toggleWishlist(product));
  renderWishlistButton();
  say(safe(() => isInWishlist(product.id)) ? 'Saved to your wishlist.' : 'Removed from your wishlist.');
}

function handleCompare() {
  if (isCompared(product.id)) {
    removeFromCompare(product.id);
    return say('Removed from compare.');
  }
  const result = addToCompareDetailed(product.id);
  if (result.ok) return say('Added to compare. <a href="compare.html">View comparison</a>', 'success', true);
  if (result.reason === 'limit') return say(`You can compare up to ${COMPARE_MAX} products. <a href="compare.html">Remove one</a> first.`, 'error', true);
  say('Could not add this product to compare.', 'error');
}

// forms ------------------------------------------------------------------

function showErrors(form, errors) {
  form.querySelectorAll('[data-error]').forEach((el) => { el.textContent = errors[el.dataset.error] || ''; });
}

function onSubmit(e) {
  const form = e.target;
  e.preventDefault();

  if (form.id === 'pd-review-form') {
    const rating = form.querySelector('input[name="rating"]:checked');
    const data = { rating: rating ? Number(rating.value) : 0, text: form.elements.text.value };
    const check = validateReview(data);
    showErrors(form, check.errors);
    if (!check.valid) return;
    const result = addProductReview(product.id, data);
    if (!result.ok) { form.querySelector('[data-msg]').textContent = result.error; return; }
    renderRatingLine();
    renderReviews();
    return;
  }

  if (form.id === 'pd-question-form') {
    const result = addProductQuestion(product.id, form.elements.text.value);
    if (!result.ok) { showErrors(form, { text: result.error }); return; }
    renderQuestions();
    return;
  }

  if (form.classList.contains('pd-answer-form')) {
    const result = addProductAnswer(product.id, form.dataset.qid, form.elements.text.value);
    if (!result.ok) { showErrors(form, { text: result.error }); return; }
    renderQuestions();
  }
}