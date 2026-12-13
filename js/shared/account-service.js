/*
 * js/shared/account-service.js
 * Owner: Person 2
 *
 * The student:
 * - log in, sign up, log out
 * - send guests to log in (checkout, orders)
 * - academic profile (university, faculty, department)
 * - wishlist (save / unsave / list)
 *
 * Everything is saved in the browser (localStorage). There is no server,
 * so passwords are only hashed to keep them out of plain sight — this is
 * a class project, not real security.
 *
 * How to use it in another file:
 *   import { currentUser, isSaved, toggleSave } from '../shared/account-service.js';
 *
 * ---------------------------------------------------------------------
 * Exports
 * ---------------------------------------------------------------------
 *  Log in / out
 *    signUp({ name, email, password })      → { ok, error?, field? }   (also logs in)
 *    logIn(email, password, remember)       → { ok, error?, field? }
 *    logOut()                               → goes to index.html
 *    currentUser()                          → user object or null
 *    isLoggedIn()                           → true / false
 *    requireLogin()                         → guest? sends to login.html?next=<this page>
 *    initials(user?)                        → "OA"
 *
 *  Details & password
 *    updateDetails({ name, email, phone })  → { ok, error?, field? }
 *    changePassword(current, next)          → { ok, error?, field? }
 *
 *  Academic profile
 *    getProfile()                           → { university, faculty, department } or null
 *    saveProfile({ university, faculty, department })
 *    profileLabel()                         → "CS · Software Engineering"
 *    UNIVERSITIES                           → [ "Cairo University", … ]
 *    FACULTIES                              → [ { id, name, short, departments: [] } ]
 *    getFaculty(id)                         → one faculty or null
 *
 *  Delivery preference (checkout reads it)
 *    getDelivery()                          → { method: "pickup"|"home", pickupPoint }
 *    saveDelivery({ method, pickupPoint })
 *
 *  Wishlist
 *    getWishlist()                          → [ { id, savedAt, snapshot } ]
 *    wishlistIds()                          → [ "law-01", … ]
 *    wishlistCount()                        → 5
 *    isSaved(id)                            → true / false
 *    save(productOrId) / unsave(id)
 *    toggleSave(productOrId)                → true if it is saved now
 *    clearWishlist()
 *
 *  Every change fires the document event "unikit:change" with detail { key }
 *    key = "user" | "profile" | "wishlist" | "delivery"
 *  so the header can update the heart / profile without a reload.
 * ---------------------------------------------------------------------
 */

/* ---------- Storage keys ---------- */
const KEY_USERS = 'unikit.users';          // all accounts on this browser
const KEY_SESSION = 'unikit.session';      // email of who is logged in
const KEY_GUEST_WISHLIST = 'unikit.wishlist.guest';

/* ---------- Academic lists ---------- */
export const UNIVERSITIES = [
  'Egyptian Russian University',
  'Cairo University',
  'Ain Shams University',
  'Alexandria University',
  'Helwan University',
  'Mansoura University',
  'The American University in Cairo',
  'The German University in Cairo',
  'The British University in Egypt'
];

export const FACULTIES = [
  { id: 'engineering', name: 'Engineering', short: 'ENG',
    departments: ['Civil', 'Mechanical', 'Electrical', 'Architecture'] },
  { id: 'pharmacy', name: 'Pharmacy', short: 'PHR',
    departments: ['Pharmaceutics', 'Pharmacology', 'Clinical Pharmacy', 'Pharmaceutical Chemistry'] },
  { id: 'computer-science', name: 'Computer Science', short: 'CS',
    departments: ['Software Engineering', 'Information Systems', 'Artificial Intelligence', 'Networks & Security'] },
  { id: 'applied-arts', name: 'Applied Arts', short: 'AA',
    departments: ['Graphic Design', 'Interior Design', 'Product Design', 'Textiles'] },
  { id: 'fine-arts', name: 'Fine Arts', short: 'FA',
    departments: ['Painting', 'Sculpture', 'Printmaking', 'Ceramics'] },
  { id: 'law', name: 'Law', short: 'LAW',
    departments: ['Public Law', 'Private Law', 'International Law', 'Criminal Law'] },
  { id: 'mis', name: 'MIS', short: 'MIS',
    departments: ['Business Information Systems', 'Data Analytics', 'E-Business', 'Accounting Information Systems'] }
];

export function getFaculty(id) {
  return FACULTIES.find((f) => f.id === id) || null;
}

/* ---------- Small storage helpers ---------- */
function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // storage full or blocked
  }
}

function changed(key) {
  document.dispatchEvent(new CustomEvent('unikit:change', { detail: { key } }));
}

/* ---------- Session: "remember me" → localStorage, otherwise only this tab ---------- */
function sessionEmail() {
  try {
    return sessionStorage.getItem(KEY_SESSION) || localStorage.getItem(KEY_SESSION);
  } catch (e) {
    return null;
  }
}

function startSession(email, remember) {
  try {
    sessionStorage.setItem(KEY_SESSION, email);
    if (remember) localStorage.setItem(KEY_SESSION, email);
    else localStorage.removeItem(KEY_SESSION);
  } catch (e) {
    // blocked
  }
}

function endSession() {
  try {
    sessionStorage.removeItem(KEY_SESSION);
    localStorage.removeItem(KEY_SESSION);
  } catch (e) {
    // blocked
  }
}

/* ---------- Users ---------- */
const users = () => read(KEY_USERS, {});
const saveUsers = (list) => write(KEY_USERS, list);
const normEmail = (email) => String(email || '').trim().toLowerCase();
const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Not real security: no server, so we only avoid storing the plain password.
function hash(text) {
  let h = 5381;
  const s = 'unikit:' + text;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return 'h' + (h >>> 0).toString(36);
}

function publicUser(u) {
  if (!u) return null;
  return {
    name: u.name,
    email: u.email,
    phone: u.phone || '',
    createdAt: u.createdAt,
    profile: u.profile || null,
    delivery: u.delivery || null
  };
}

function rawCurrent() {
  const email = sessionEmail();
  return email ? users()[email] || null : null;
}

function updateCurrent(fn) {
  const all = users();
  const email = sessionEmail();
  if (!email || !all[email]) return false;
  fn(all[email]);
  saveUsers(all);
  return true;
}

/* ---------- Log in / out ---------- */
export function signUp({ name, email, password }) {
  name = String(name || '').trim();
  email = normEmail(email);
  password = String(password || '');

  if (!name) return { ok: false, field: 'name', error: 'Enter your full name.' };
  if (!isEmail(email)) return { ok: false, field: 'email', error: 'Enter a valid email address.' };
  if (password.length < 8) return { ok: false, field: 'password', error: 'Password needs at least 8 characters.' };

  const all = users();
  if (all[email]) return { ok: false, field: 'email', error: 'An account with this email already exists. Log in instead.' };

  all[email] = {
    name,
    email,
    phone: '',
    password: hash(password),
    createdAt: new Date().toISOString(),
    profile: null,
    delivery: null,
    wishlist: read(KEY_GUEST_WISHLIST, [])   // keep what they saved as a guest
  };
  saveUsers(all);
  write(KEY_GUEST_WISHLIST, []);
  startSession(email, true);
  changed('user');
  changed('wishlist');
  return { ok: true };
}

export function logIn(email, password, remember) {
  email = normEmail(email);
  if (!isEmail(email)) return { ok: false, field: 'email', error: 'Enter a valid email address.' };
  if (!password) return { ok: false, field: 'password', error: 'Enter your password.' };

  const all = users();
  const u = all[email];
  if (!u || u.password !== hash(password)) return { ok: false, error: 'Email or password is wrong.' };

  // move anything saved as a guest into the account
  const guest = read(KEY_GUEST_WISHLIST, []);
  if (guest.length) {
    guest.forEach((item) => {
      if (!u.wishlist.some((w) => w.id === item.id)) u.wishlist.push(item);
    });
    saveUsers(all);
    write(KEY_GUEST_WISHLIST, []);
  }

  startSession(email, !!remember);
  changed('user');
  changed('wishlist');
  return { ok: true };
}

export function logOut() {
  endSession();
  changed('user');
  changed('wishlist');
  window.location.href = 'index.html';
}

export const currentUser = () => publicUser(rawCurrent());
export const isLoggedIn = () => !!rawCurrent();

export function requireLogin() {
  if (isLoggedIn()) return true;
  const here = window.location.pathname.split('/').pop() + window.location.search;
  window.location.href = 'login.html?next=' + encodeURIComponent(here || 'index.html');
  return false;
}

export function initials(user = currentUser()) {
  if (!user || !user.name) return '';
  const parts = user.name.trim().split(/\s+/);
  const first = parts[0].charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return (first + last).toUpperCase();
}

/* ---------- Details & password ---------- */
export function updateDetails({ name, email, phone }) {
  name = String(name || '').trim();
  email = normEmail(email);
  phone = String(phone || '').trim();

  if (!name) return { ok: false, field: 'name', error: 'Enter your full name.' };
  if (!isEmail(email)) return { ok: false, field: 'email', error: 'Enter a valid email address.' };
  if (phone && !/^\+?[0-9 ]{8,15}$/.test(phone)) return { ok: false, field: 'phone', error: 'Enter a valid phone number.' };

  const all = users();
  const oldEmail = sessionEmail();
  const u = all[oldEmail];
  if (!u) return { ok: false, error: 'Please log in again.' };

  if (email !== oldEmail) {
    if (all[email]) return { ok: false, field: 'email', error: 'Another account uses this email.' };
    delete all[oldEmail];
    u.email = email;
    let remembered = false;
    try { remembered = localStorage.getItem(KEY_SESSION) === oldEmail; } catch (e) { /* blocked */ }
    startSession(email, remembered);
  }
  u.name = name;
  u.phone = phone;
  all[email] = u;
  saveUsers(all);
  changed('user');
  return { ok: true };
}

export function changePassword(current, next) {
  const u = rawCurrent();
  if (!u) return { ok: false, error: 'Please log in again.' };
  if (u.password !== hash(current)) return { ok: false, field: 'current', error: 'Current password is wrong.' };
  if (String(next || '').length < 8) return { ok: false, field: 'next', error: 'New password needs at least 8 characters.' };
  updateCurrent((x) => { x.password = hash(next); });
  return { ok: true };
}

/* ---------- Academic profile ---------- */
export function getProfile() {
  const u = rawCurrent();
  return u && u.profile ? { ...u.profile } : null;
}

export function saveProfile({ university, faculty, department }) {
  const profile = {
    university: String(university || ''),
    faculty: String(faculty || ''),
    department: String(department || '')
  };
  const ok = updateCurrent((u) => { u.profile = profile; });
  if (ok) changed('profile');
  return { ok };
}

export function profileLabel() {
  const p = getProfile();
  if (!p || !p.faculty) return '';
  const f = getFaculty(p.faculty);
  return [f ? f.short : p.faculty, p.department].filter(Boolean).join(' · ');
}

/* ---------- Delivery preference ---------- */
export function getDelivery() {
  const u = rawCurrent();
  return (u && u.delivery) || { method: 'pickup', pickupPoint: '' };
}

export function saveDelivery({ method, pickupPoint }) {
  const ok = updateCurrent((u) => {
    u.delivery = { method: method === 'home' ? 'home' : 'pickup', pickupPoint: String(pickupPoint || '') };
  });
  if (ok) changed('delivery');
  return { ok };
}

/* ---------- Wishlist (guests get one too; it joins their account when they log in) ---------- */
function listRaw() {
  const u = rawCurrent();
  return u ? u.wishlist || [] : read(KEY_GUEST_WISHLIST, []);
}

function saveList(list) {
  if (!updateCurrent((u) => { u.wishlist = list; })) write(KEY_GUEST_WISHLIST, list);
  changed('wishlist');
}

// a few fields so the wishlist can still draw the card if the catalog can't find the product
function snapshot(p) {
  if (!p || typeof p !== 'object') return null;
  return {
    name: p.name, price: p.price, photo: p.photo || p.image, faculty: p.faculty,
    stock: p.stock, rating: p.rating, reviews: p.reviews
  };
}

const idOf = (p) => String(typeof p === 'object' && p !== null ? p.id : p);

export const getWishlist = () => listRaw().slice();
export const wishlistIds = () => listRaw().map((w) => w.id);
export const wishlistCount = () => listRaw().length;
export const isSaved = (id) => wishlistIds().includes(idOf(id));

export function save(product) {
  const id = idOf(product);
  if (!id || isSaved(id)) return;
  const list = listRaw();
  list.unshift({ id, savedAt: new Date().toISOString(), snapshot: snapshot(product) });
  saveList(list);
}

export function unsave(product) {
  const id = idOf(product);
  saveList(listRaw().filter((w) => w.id !== id));
}

export function toggleSave(product) {
  if (isSaved(product)) {
    unsave(product);
    return false;
  }
  save(product);
  return true;
}

export const clearWishlist = () => saveList([]);
