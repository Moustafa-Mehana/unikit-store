/*
 * Script of products.html — All products + search results
 * Owner: Person 4
 *
 * The data and the filter logic come from js/shared/catalog-service.js.
 * This file only: reads the link, draws the page, and reacts to clicks.
 *
 * What it does:
 *   1. header: who is logged in + cart count
 *   2. reads the link   (?q=  ?f=  ?dep=  ?year=  ?sort=  ?min=  ?max=)
 *   3. filters: faculty · department · price · stock · rating · year · search · sort
 *   4. the kit message for the logged-in student
 *   5. product cards + "Show more"
 *   6. heart → wishlist, cart button → cart, Compare → compare bar
 */

(function () {
  'use strict';

  const PAGE_SIZE = 12;               // cards shown at first, and on every "Show more"
  const SORTS = ['recommended', 'price-asc', 'price-desc', 'name', 'rating'];

  // false = draw cards with renderCatalogCard() (catalog-service.js)
  // true  = use Person 1's renderProductCard() once product-card.js is ready
  const USE_SHARED_CARD = false;

  const state = {
    text: '',
    year: '',
    faculties: [],
    departments: [],
    minPrice: '',
    maxPrice: '',
    inStockOnly: false,
    minRating: 0,
    sort: 'recommended',
    shown: PAGE_SIZE
  };

  const faculties = getFaculties();
  const allProducts = getCatalogProducts();
  const hasYears = allProducts.some(p => p.year);

  const $ = id => document.getElementById(id);

  /* ---------- 1. Header ---------- */
  function showUser() {
    if (typeof currentUser !== 'function') return;
    const user = currentUser();
    const box = $('user');

    if (!user) {
      box.href = 'login.html';
      box.innerHTML = '<span class="user-name">Log in</span>';
      return;
    }

    const profile = getProfile();
    box.href = 'profile.html';
    box.innerHTML = `
      <span class="user-circle">${catalogEscape(initials())}</span>
      <span class="user-text">
        <span class="user-name d-block">${catalogEscape(profile ? profile.university : user.name)}</span>
        <span class="user-sub">${catalogEscape(profileLabel())}</span>
      </span>`;
  }

  // cartCount() comes from cart-service.js (Person 5) when it is ready
  function showCartCount() {
    if (typeof cartCount !== 'function') return;
    const count = $('cart-count');
    count.textContent = cartCount();
    count.hidden = cartCount() === 0;
  }

  function showMessage(text) {
    const box = $('popup-msg');
    box.textContent = text;
    box.hidden = false;
    setTimeout(() => { box.hidden = true; }, 2500);
  }

  /* ---------- 2. The link ---------- */
  function readLink() {
    const params = new URLSearchParams(window.location.search);

    state.text = (params.get('q') || '').trim();
    state.faculties = (params.get('f') || params.get('faculty') || '').split(',')
      .filter(id => faculties.some(f => f.id === id));
    state.departments = (params.get('dep') || '').split(',').filter(Boolean);

    const year = parseInt(params.get('year'), 10);
    state.year = hasYears && year >= 1 && year <= 4 ? year : '';

    if (SORTS.includes(params.get('sort'))) state.sort = params.get('sort');
    state.minPrice = params.get('min') || '';
    state.maxPrice = params.get('max') || '';
  }

  // keeps the link in sync, so a filtered page can be shared or refreshed
  function writeLink() {
    const params = new URLSearchParams();
    if (state.text) params.set('q', state.text);
    if (state.faculties.length) params.set('f', state.faculties.join(','));
    if (state.departments.length) params.set('dep', state.departments.join(','));
    if (state.year) params.set('year', state.year);
    if (state.sort !== 'recommended') params.set('sort', state.sort);
    if (state.minPrice !== '') params.set('min', state.minPrice);
    if (state.maxPrice !== '') params.set('max', state.maxPrice);

    const query = params.toString();
    try {
      window.history.replaceState(null, '', query ? '?' + query : window.location.pathname);
    } catch (error) {
      // some browsers do not allow this when the page is opened as a file
    }
  }

  /* ---------- 3. Drawing the filters ---------- */
  function drawFacultyFilters() {
    $('faculty-chips').innerHTML =
      '<button type="button" data-faculty="">All faculties</button>' +
      faculties.map(f =>
        `<button type="button" data-faculty="${f.id}">${catalogEscape(f.name)}</button>`).join('');

    $('filter-faculty').innerHTML = faculties.map(f => `
      <label class="check-row">
        <input type="checkbox" value="${f.id}">
        <span>${catalogEscape(f.name)}</span>
        <small>${f.productCount}</small>
      </label>`).join('');
  }

  // departments of the faculties that are ticked
  function availableDepartments() {
    let list = [];
    state.faculties.forEach(id => {
      const faculty = faculties.find(f => f.id === id);
      if (faculty) list = list.concat(faculty.departments);
    });
    return list;
  }

  function drawDepartments() {
    const list = availableDepartments();
    $('dep-group').hidden = list.length === 0;
    $('filter-dep').innerHTML = list.map(name => `
      <label class="check-row">
        <input type="checkbox" value="${catalogEscape(name)}" ${state.departments.includes(name) ? 'checked' : ''}>
        <span>${catalogEscape(name)}</span>
      </label>`).join('');
  }

  // puts the state into the controls (ticks, active buttons)
  function syncControls() {
    $('faculty-chips').querySelectorAll('button').forEach(button => {
      const id = button.dataset.faculty;
      const active = id === '' ? state.faculties.length === 0 : state.faculties.length === 1 && state.faculties[0] === id;
      button.classList.toggle('active', active);
    });

    $('filter-faculty').querySelectorAll('input').forEach(box => {
      box.checked = state.faculties.includes(box.value);
    });

    $('year-tabs').querySelectorAll('button').forEach(button => {
      button.classList.toggle('active', button.dataset.year === String(state.year));
    });

    $('in-stock').checked = state.inStockOnly;
    $('sort').value = state.sort;
    document.querySelectorAll('input[name="rating"]').forEach(radio => {
      radio.checked = Number(radio.value) === state.minRating;
    });
  }

  // used on start and on Reset (typing in the boxes must not be overwritten)
  function fillInputs() {
    $('search-input').value = state.text;
    $('min-price').value = state.minPrice;
    $('max-price').value = state.maxPrice;
    const headerSearch = document.querySelector('.header .search input');
    if (headerSearch) headerSearch.value = state.text;
  }

  /* ---------- 4. Kit message ---------- */
  function currentKit() {
    if (typeof getProfile !== 'function') return [];
    return getKitProducts(getProfile());
  }

  function showKit() {
    const profile = typeof getProfile === 'function' ? getProfile() : null;
    const kit = currentKit();
    const bar = $('kit-bar');

    if (!profile || kit.length === 0) {
      bar.hidden = true;
      return;
    }

    const faculty = findFaculty(profile.faculty);
    $('kit-text').textContent = 'Your kit: ' + kit.length + ' items for ' +
      (faculty ? faculty.name : profile.faculty) + ' · ' + profile.department + ' are ready.';
    bar.hidden = false;
  }

  /* ---------- 5. Results ---------- */
  function getResults() {
    const found = filterProducts({
      text: state.text,
      faculty: state.faculties,
      department: state.departments,
      year: state.year,
      minPrice: state.minPrice,
      maxPrice: state.maxPrice,
      inStockOnly: state.inStockOnly,
      minRating: state.minRating
    });
    return sortProducts(found, state.sort, { kitIds: currentKit().map(p => p.id) });
  }

  function drawCard(product) {
    if (USE_SHARED_CARD && typeof renderProductCard === 'function') {
      return renderProductCard(product);
    }
    return renderCatalogCard(product, {
      saved: typeof isInWishlist === 'function' && isInWishlist(product.id),
      comparing: compare.ids().includes(product.id)
    });
  }

  function emptyMessage() {
    const notReady = state.faculties.length > 0 &&
      state.faculties.every(id => !faculties.find(f => f.id === id).ready);

    if (allProducts.length === 0 || notReady) {
      return ['No products yet', 'The products of this faculty are coming soon.'];
    }
    if (state.text) {
      return ['No results for “' + state.text + '”', 'Check the spelling, try fewer words, or clear the filters.'];
    }
    return ['No products match your filters', 'Try a different price range or remove some filters.'];
  }

  function render() {
    // a department only stays selected while its faculty is selected
    state.departments = state.departments.filter(name => availableDepartments().includes(name));

    const results = getResults();
    const visible = results.slice(0, state.shown);
    const grid = $('product-grid');

    grid.setAttribute('aria-busy', 'false');
    grid.innerHTML = visible.map(drawCard).join('');
    grid.hidden = results.length === 0;

    $('empty-state').hidden = results.length > 0;
    if (results.length === 0) {
      const message = emptyMessage();
      $('empty-title').textContent = message[0];
      $('empty-text').textContent = message[1];
    }

    const left = results.length - visible.length;
    $('load-more-box').hidden = left <= 0;
    $('load-more').textContent = 'Show more (' + left + ' left)';

    const names = state.faculties.map(id => faculties.find(f => f.id === id).name);
    $('results-count').textContent = 'Showing ' + visible.length + ' of ' + results.length + ' products · ' +
      (names.length ? names.join(', ') : 'all faculties') +
      (state.text ? ' · “' + state.text + '”' : '');

    drawDepartments();
    syncControls();
    writeLink();
  }

  // every change of a filter starts again from the first page
  function changed() {
    state.shown = PAGE_SIZE;
    render();
  }

  function resetFilters() {
    state.text = '';
    state.year = '';
    state.faculties = [];
    state.departments = [];
    state.minPrice = '';
    state.maxPrice = '';
    state.inStockOnly = false;
    state.minRating = 0;
    state.sort = 'recommended';
    fillInputs();
    changed();
  }

  /* ---------- 6. Compare ---------- */
  // Uses Person 3's functions when product-service.js has them.
  // Until then the picked ids are saved in the browser under the same key the plan uses.
  const compare = {
    key: 'unikit.compare',
    max: 4,

    ids() {
      if (typeof getCompare === 'function') {
        return getCompare().map(item => (typeof item === 'object' ? item.id : item));
      }
      try {
        return JSON.parse(localStorage.getItem(this.key)) || [];
      } catch (error) {
        return [];
      }
    },

    add(id) {
      if (this.ids().length >= this.max) {
        showMessage('You can compare up to ' + this.max + ' products');
        return;
      }
      if (typeof addToCompare === 'function') {
        addToCompare(id);
      } else {
        localStorage.setItem(this.key, JSON.stringify(this.ids().concat(id)));
      }
    },

    remove(id) {
      if (typeof removeFromCompare === 'function') {
        removeFromCompare(id);
      } else {
        localStorage.setItem(this.key, JSON.stringify(this.ids().filter(x => x !== id)));
      }
    },

    clear() {
      this.ids().forEach(id => this.remove(id));
    }
  };

  function refreshCompare() {
    const ids = compare.ids();

    document.querySelectorAll('.compare-btn').forEach(button => {
      const on = ids.includes(button.dataset.id);
      button.classList.toggle('on', on);
      button.setAttribute('aria-pressed', on);
      button.textContent = on ? '✓ Comparing' : '+ Compare';
    });

    $('compare-bar').hidden = ids.length === 0;
    $('compare-count').textContent = 'Compare (' + ids.length + '/' + compare.max + ')';

    $('compare-items').innerHTML = ids.map(id => {
      const product = allProducts.find(p => p.id === id);
      return `<span class="compare-chip">${catalogEscape(product ? product.name : id)}
        <button type="button" data-remove="${catalogEscape(id)}" aria-label="Remove">×</button></span>`;
    }).join('');

    const go = $('compare-go');
    go.href = 'compare.html?ids=' + ids.map(encodeURIComponent).join(',');
    go.classList.toggle('disabled', ids.length < 2);
  }

  /* ---------- Clicks on the cards ---------- */
  function clickHeart(product, button) {
    if (typeof toggleWishlist !== 'function') {
      showMessage('The wishlist is not ready yet.');
      return;
    }
    if (!requireLogin()) return;      // guests go to log in first

    const saved = toggleWishlist(product);
    button.classList.toggle('saved', saved);
    showMessage(saved ? 'Saved to your wishlist' : 'Removed from your wishlist');
  }

  // addToCart() comes from cart-service.js (Person 5) when it is ready
  function clickCart(product) {
    if (typeof addToCart !== 'function') {
      showMessage('The cart is not ready yet.');
      return;
    }
    addToCart(product.id, 1);
    showCartCount();
    showMessage('Added to cart');
  }

  function clickCompare(product) {
    if (compare.ids().includes(product.id)) compare.remove(product.id);
    else compare.add(product.id);
    refreshCompare();
  }

  $('product-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const product = allProducts.find(p => p.id === button.dataset.id);
    if (!product) return;

    if (button.dataset.action === 'wish') clickHeart(product, button);
    if (button.dataset.action === 'cart') clickCart(product);
    if (button.dataset.action === 'compare') clickCompare(product);
  });

  // a photo that does not load (file not added yet) becomes a grey box
  $('product-grid').addEventListener('error', event => {
    if (event.target.tagName !== 'IMG') return;
    const box = document.createElement('span');
    box.className = 'photo-placeholder';
    box.textContent = 'Photo';
    event.target.replaceWith(box);
  }, true);

  /* ---------- Clicks on the filters ---------- */
  $('faculty-chips').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    state.faculties = button.dataset.faculty ? [button.dataset.faculty] : [];
    changed();
  });

  $('filter-faculty').addEventListener('change', () => {
    state.faculties = Array.from($('filter-faculty').querySelectorAll('input:checked')).map(box => box.value);
    changed();
  });

  $('filter-dep').addEventListener('change', () => {
    state.departments = Array.from($('filter-dep').querySelectorAll('input:checked')).map(box => box.value);
    changed();
  });

  $('year-tabs').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    state.year = button.dataset.year ? Number(button.dataset.year) : '';
    changed();
  });

  $('min-price').addEventListener('input', () => { state.minPrice = $('min-price').value; changed(); });
  $('max-price').addEventListener('input', () => { state.maxPrice = $('max-price').value; changed(); });
  $('in-stock').addEventListener('change', () => { state.inStockOnly = $('in-stock').checked; changed(); });
  $('sort').addEventListener('change', () => { state.sort = $('sort').value; changed(); });

  document.querySelectorAll('input[name="rating"]').forEach(radio => {
    radio.addEventListener('change', () => { state.minRating = Number(radio.value); changed(); });
  });

  $('search-input').addEventListener('input', () => { state.text = $('search-input').value.trim(); changed(); });
  $('search-form').addEventListener('submit', event => event.preventDefault());

  $('reset-filters').addEventListener('click', resetFilters);
  $('empty-reset').addEventListener('click', resetFilters);

  $('load-more').addEventListener('click', () => {
    state.shown += PAGE_SIZE;
    render();
  });

  /* ---------- Kit buttons ---------- */
  $('kit-show').addEventListener('click', () => {
    const profile = getProfile();
    state.faculties = [profile.faculty];
    state.departments = profile.department ? [profile.department] : [];
    changed();
  });

  $('kit-add').addEventListener('click', () => {
    if (typeof addToCart !== 'function') {
      showMessage('The cart is not ready yet.');
      return;
    }
    currentKit().forEach(product => { if (product.stock > 0) addToCart(product.id, 1); });
    showCartCount();
    showMessage('Your kit was added to the cart');
  });

  /* ---------- Compare bar buttons ---------- */
  $('compare-items').addEventListener('click', event => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    compare.remove(button.dataset.remove);
    refreshCompare();
  });

  $('compare-clear').addEventListener('click', () => {
    compare.clear();
    refreshCompare();
  });

  if (typeof onCompareChange === 'function') onCompareChange(refreshCompare);

  /* ---------- Start ---------- */
  const readyCount = faculties.filter(f => f.ready).length;
  $('page-note').textContent = allProducts.length + ' products across ' + readyCount +
    ' faculties — filter by faculty, price and rating.';
  $('year-tabs').hidden = !hasYears;

  showUser();
  showCartCount();
  readLink();
  drawFacultyFilters();
  fillInputs();
  showKit();
  render();
  refreshCompare();
})();