// js/shared/product-service.js  (Person 3)
// Everything about ONE product: lookup, ratings, reviews, questions/answers and the compare list.
// No page HTML lives here. Pages import what they need:
//   import { getCompare, addToCompare } from '../shared/product-service.js';
//
// LocalStorage keys (nothing else is ever touched):
//   unikit.reviews   -> { "<productId>": [ review, ... ] }
//   unikit.questions -> { "<productId>": [ question, ... ] }
//   unikit.compare   -> [ "<productId>", ... ]            (max 4, no duplicates)
//
// review   = { id, productId, userId, userName, rating (1-5), text, date (ISO) }
// question = { id, productId, userId, userName, text, date (ISO), answers: [ answer, ... ] }
// answer   = { id, userId, userName, text, date (ISO) }
// A question with answers.length === 0 is "pending".

import { isLoggedIn, currentUser } from './account-service.js';

export const KEYS = {
  reviews: 'unikit.reviews',
  questions: 'unikit.questions',
  compare: 'unikit.compare'
};
export const COMPARE_MAX = 4;

export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#E9EDF5"/>' +
    '<g fill="none" stroke="#5B6475" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="140" y="95" width="120" height="90" rx="8"/><circle cx="175" cy="125" r="10"/>' +
    '<path d="M145 180l35-30 25 20 20-15 30 25"/></g>' +
    '<text x="200" y="225" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#5B6475">Image coming soon</text>' +
    '</svg>'
  );

// ---------------------------------------------------------------- small helpers

/** "EGP 1,250", or "Price coming soon" when the price is not a number yet. */
export function formatPrice(n) {
  if (typeof n !== 'number' || !Number.isFinite(n)) return 'Price coming soon';
  return 'EGP ' + n.toLocaleString('en-US');
}

/** Escapes text before it is placed inside innerHTML. */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** 3.6 -> "★★★★☆" (rounded to the nearest whole star). */
export function starString(average) {
  const full = Math.max(0, Math.min(5, Math.round(Number(average) || 0)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

/**
 * Project convention: 0 = out, 1-5 = low, more than 5 = in stock.
 * Returns { level: 'out' | 'low' | 'in', label, available }.
 */
export function getStockStatus(stock) {
  const n = Number(stock);
  if (!Number.isFinite(n) || n <= 0) return { level: 'out', label: 'Out of stock', available: 0 };
  if (n <= 5) return { level: 'low', label: 'Low stock', available: Math.floor(n) };
  return { level: 'in', label: 'In stock', available: Math.floor(n) };
}

function readStore(key, kind) {
  const empty = () => (kind === 'array' ? [] : {});
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return empty();
    const data = JSON.parse(raw);
    const isArray = Array.isArray(data);
    const isObject = data !== null && typeof data === 'object' && !isArray;
    if (kind === 'array' ? isArray : isObject) return data;
  } catch (e) { /* corrupted JSON -> fall through to empty */ }
  return empty();
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function cleanId(id) {
  return typeof id === 'string' || typeof id === 'number' ? String(id).trim() : '';
}

/** The logged-in student as { id, name }, or null. */
function getAuthor() {
  let user = null;
  try {
    if (!isLoggedIn()) return null;
    user = currentUser();
  } catch (e) { return null; }
  if (!user) return null;
  if (typeof user === 'string') return { id: user, name: user };
  const name = user.name || user.fullName || user.username ||
    (user.email ? String(user.email).split('@')[0] : '') || 'Student';
  return { id: String(user.id || user.email || user.username || name), name: String(name) };
}

// ---------------------------------------------------------------- product lookup

// Faculty files that may hold products. A missing/empty file is skipped, not fatal.
const FACULTY_FILES = ['computer-science', 'engineering', 'pharmacy', 'applied-arts',
  'fine-arts', 'law', 'mis', 'essentials'];

let loadPromise = null;
let productCache = [];
const facultyNames = {};

/** Loads every faculty data module once. Resolves to the list of all products. */
export function loadProducts() {
  if (!loadPromise) {
    loadPromise = Promise.all(FACULTY_FILES.map(async (file) => {
      try { return await import(`../../data/${file}.js`); }
      catch (e) { console.warn(`[product-service] could not load data/${file}.js`, e); return null; }
    })).then((modules) => {
      const seen = new Set();
      const list = [];
      modules.filter(Boolean).forEach((mod) => {
        Object.values(mod).forEach((value) => {
          const items = Array.isArray(value) ? value
            : (value && Array.isArray(value.products) ? value.products : null);
          if (!items) return;
          if (value && !Array.isArray(value) && value.id && value.name) facultyNames[value.id] = value.name;
          items.forEach((p) => {
            if (p && typeof p === 'object' && p.id && !seen.has(p.id)) { seen.add(p.id); list.push(p); }
          });
        });
      });
      productCache = list;
      return list;
    });
  }
  return loadPromise;
}

export async function getAllProducts() { return loadProducts(); }

export async function getProductById(id) {
  await loadProducts();
  return findProduct(id);
}

/** Synchronous lookup — only valid after loadProducts() has resolved. */
export function findProduct(id) {
  const key = cleanId(id);
  return key ? (productCache.find((p) => p.id === key) || null) : null;
}

export function getFacultyName(product) {
  if (!product) return '';
  const id = product.faculty || '';
  return facultyNames[id] || id.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// ---------------------------------------------------------------- reviews & ratings

/** Newest first. Always an array. */
export function getProductReviews(productId) {
  const id = cleanId(productId);
  const list = readStore(KEYS.reviews, 'object')[id];
  if (!Array.isArray(list)) return [];
  return list.filter((r) => r && Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

/** { valid, errors: { rating?, text? } } — rating 1-5 whole number, text 5-1000 characters. */
export function validateReview(review) {
  const errors = {};
  const rating = Number(review && review.rating);
  const text = String((review && review.text) || '').trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = 'Choose a rating from 1 to 5 stars.';
  if (text.length < 5) errors.text = 'Write at least 5 characters.';
  else if (text.length > 1000) errors.text = 'Keep your review under 1000 characters.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function hasUserReviewed(productId) {
  const author = getAuthor();
  return !!author && getProductReviews(productId).some((r) => r.userId === author.id);
}

/**
 * Saves a review for the logged-in student (one review per student per product).
 * Returns { ok: true, review, rating } or { ok: false, code, error, errors? }.
 * code: 'login' | 'invalid' | 'duplicate' | 'storage'
 */
export function addProductReview(productId, review) {
  const id = cleanId(productId);
  if (!id) return { ok: false, code: 'invalid', error: 'Missing product.' };
  const author = getAuthor();
  if (!author) return { ok: false, code: 'login', error: 'Please log in to write a review.' };
  const check = validateReview(review);
  if (!check.valid) return { ok: false, code: 'invalid', error: 'Please fix the highlighted fields.', errors: check.errors };
  if (hasUserReviewed(id)) return { ok: false, code: 'duplicate', error: 'You have already reviewed this product.' };

  const store = readStore(KEYS.reviews, 'object');
  const list = Array.isArray(store[id]) ? store[id] : [];
  const saved = {
    id: newId(), productId: id, userId: author.id, userName: author.name,
    rating: Number(review.rating), text: String(review.text).trim(), date: new Date().toISOString()
  };
  list.push(saved);
  store[id] = list;
  if (!writeStore(KEYS.reviews, store)) return { ok: false, code: 'storage', error: 'Could not save your review (browser storage is unavailable).' };
  return { ok: true, review: saved, rating: getRating(id) };
}

/**
 * Effective rating = the product's own data rating (weighted by its review count)
 * combined with reviews submitted on UniKit. Original data is never modified.
 * `product` is optional; without it the product is looked up in the loaded data.
 * Returns { average (1 decimal), count }.
 */
export function getRating(id, product) {
  const base = product || findProduct(id);
  const baseAverage = Number(base && base.rating) || 0;
  const baseCount = Math.max(0, Math.floor(Number(base && base.reviews) || 0));
  const mine = getProductReviews(id);
  const mineSum = mine.reduce((sum, r) => sum + r.rating, 0);
  const count = baseCount + mine.length;
  if (count === 0) return { average: 0, count: 0 };
  const average = (baseAverage * baseCount + mineSum) / count;
  return { average: Math.round(average * 10) / 10, count };
}

/** Star distribution of reviews submitted on UniKit: { 1: n, ..., 5: n, total }. */
export function getRatingBreakdown(id) {
  const out = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, total: 0 };
  getProductReviews(id).forEach((r) => { out[r.rating] += 1; out.total += 1; });
  return out;
}

// ---------------------------------------------------------------- questions & answers

/** Oldest first. Each question always has an `answers` array. */
export function getProductQuestions(productId) {
  const id = cleanId(productId);
  const list = readStore(KEYS.questions, 'object')[id];
  if (!Array.isArray(list)) return [];
  return list.filter((q) => q && q.text).map((q) => ({ ...q, answers: Array.isArray(q.answers) ? q.answers : [] }))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

function validateText(value, min, max, what) {
  const text = String(value || '').trim();
  if (text.length < min) return { error: `${what} must be at least ${min} characters.` };
  if (text.length > max) return { error: `${what} must be under ${max} characters.` };
  return { text };
}

/** Returns { ok: true, question } or { ok: false, code: 'login'|'invalid'|'storage', error }. */
export function addProductQuestion(productId, text) {
  const id = cleanId(productId);
  if (!id) return { ok: false, code: 'invalid', error: 'Missing product.' };
  const author = getAuthor();
  if (!author) return { ok: false, code: 'login', error: 'Please log in to ask a question.' };
  const check = validateText(text, 5, 500, 'Your question');
  if (check.error) return { ok: false, code: 'invalid', error: check.error };

  const store = readStore(KEYS.questions, 'object');
  const list = Array.isArray(store[id]) ? store[id] : [];
  const saved = { id: newId(), productId: id, userId: author.id, userName: author.name,
    text: check.text, date: new Date().toISOString(), answers: [] };
  list.push(saved);
  store[id] = list;
  if (!writeStore(KEYS.questions, store)) return { ok: false, code: 'storage', error: 'Could not save your question (browser storage is unavailable).' };
  return { ok: true, question: saved };
}

/** Adds an answer to an existing question. Same result shape as addProductQuestion. */
export function addProductAnswer(productId, questionId, text) {
  const id = cleanId(productId);
  const author = getAuthor();
  if (!author) return { ok: false, code: 'login', error: 'Please log in to answer.' };
  const check = validateText(text, 2, 500, 'Your answer');
  if (check.error) return { ok: false, code: 'invalid', error: check.error };

  const store = readStore(KEYS.questions, 'object');
  const list = Array.isArray(store[id]) ? store[id] : [];
  const question = list.find((q) => q && q.id === questionId);
  if (!question) return { ok: false, code: 'invalid', error: 'That question no longer exists.' };
  if (!Array.isArray(question.answers)) question.answers = [];
  const saved = { id: newId(), userId: author.id, userName: author.name, text: check.text, date: new Date().toISOString() };
  question.answers.push(saved);
  if (!writeStore(KEYS.questions, store)) return { ok: false, code: 'storage', error: 'Could not save your answer (browser storage is unavailable).' };
  return { ok: true, answer: saved };
}

// ---------------------------------------------------------------- compare list

const compareListeners = new Set();

/** Stored compare list: an array of product ID strings (max 4, no duplicates). */
export function getCompare() {
  const seen = new Set();
  const ids = [];
  readStore(KEYS.compare, 'array').forEach((value) => {
    const id = cleanId(value);
    if (id && !seen.has(id) && ids.length < COMPARE_MAX) { seen.add(id); ids.push(id); }
  });
  return ids;
}

function notifyCompare() {
  const list = getCompare();
  compareListeners.forEach((cb) => { try { cb(list); } catch (e) { console.error(e); } });
}

function saveCompare(list) {
  const ok = writeStore(KEYS.compare, list);
  if (ok) notifyCompare();
  return ok;
}

export function isCompared(id) { return getCompare().includes(cleanId(id)); }
export function isCompareFull() { return getCompare().length >= COMPARE_MAX; }

/**
 * Adds a product. Never removes an existing one.
 * Returns { ok, reason, list } — reason: 'added' | 'duplicate' | 'limit' | 'invalid' | 'unknown' | 'storage'.
 */
export function addToCompareDetailed(id) {
  const key = cleanId(id);
  const list = getCompare();
  if (!key) return { ok: false, reason: 'invalid', list };
  if (productCache.length && !findProduct(key)) return { ok: false, reason: 'unknown', list };
  if (list.includes(key)) return { ok: false, reason: 'duplicate', list };
  if (list.length >= COMPARE_MAX) return { ok: false, reason: 'limit', list };
  const next = [...list, key];
  if (!saveCompare(next)) return { ok: false, reason: 'storage', list };
  return { ok: true, reason: 'added', list: next };
}

/** Agreed interface: true when the product was added, false otherwise. */
export function addToCompare(id) { return addToCompareDetailed(id).ok; }

/** true when something was removed. */
export function removeFromCompare(id) {
  const key = cleanId(id);
  const list = getCompare();
  if (!list.includes(key)) return false;
  return saveCompare(list.filter((x) => x !== key));
}

export function clearCompare() {
  return saveCompare([]);
}

/**
 * Runs callback(list) after every compare change (this tab and other tabs).
 * Returns a function that stops listening.
 */
export function onCompareChange(callback) {
  if (typeof callback !== 'function') return () => {};
  compareListeners.add(callback);
  return () => compareListeners.delete(callback);
}

if (typeof window !== 'undefined' && window.addEventListener) {
  // Other tabs changed the list (the 'storage' event never fires in the tab that wrote).
  window.addEventListener('storage', (e) => {
    if (e.key === null || e.key === KEYS.compare) notifyCompare();
  });

  // Compatibility bridge for classic-script pages (e.g. products.js) that call
  // getCompare()/addToCompare()/... as globals. Never overwrites an existing global.
  const bridge = { getCompare, addToCompare, addToCompareDetailed, removeFromCompare,
    clearCompare, isCompared, onCompareChange, getRating };
  window.UniKitProduct = bridge;
  Object.keys(bridge).forEach((name) => { if (typeof window[name] === 'undefined') window[name] = bridge[name]; });
}