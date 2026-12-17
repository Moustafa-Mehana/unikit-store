/*
 * js/shared/account-service.js
 * Owner: Person 2
 *
 * The student: sign up, log in, log out, profile, wishlist.
 * Everything is saved in the browser (localStorage). There is no server.
 * (Class project: the password is saved as it is, this is not real security.)
 *
 * Add it to a page with:  <script src="js/shared/account-service.js"></script>
 * then call any function below from your own file.
 *
 *   signUp(name, email, password)      → "" if OK, or the error text
 *   logIn(email, password)             → "" if OK, or the error text
 *   logOut()                           → goes to index.html
 *   currentUser()                      → { name, email, phone, profile, delivery, wishlist } or null
 *   isLoggedIn()                       → true / false
 *   requireLogin()                     → not logged in? goes to login.html
 *   initials()                         → "OA"
 *   updateDetails(name, email, phone)  → "" if OK, or the error text
 *   changePassword(current, newPass)   → "" if OK, or the error text
 *
 *   getProfile()                       → { university, faculty, department } or null
 *   saveProfile(university, faculty, department)
 *   profileLabel()                     → "ENG · Civil"
 *   UNIVERSITIES, FACULTIES, getFaculty(id)
 *
 *   getDelivery() / saveDelivery(method, pickupPoint)     (checkout reads it)
 *
 *   getWishlist()                      → [ product, product, … ]
 *   wishlistCount()                    → 3
 *   isInWishlist(id)                   → true / false
 *   addToWishlist(product)
 *   removeFromWishlist(id)
 *   toggleWishlist(product)            → true if it is saved now
 */

/* ---------- Lists ---------- */
const UNIVERSITIES = [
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

const FACULTIES = [
  { id: 'engineering', name: 'Engineering', short: 'ENG',
    departments: ['Electrical', 'Mechanical', 'Civil', 'Architecture'] },
  { id: 'pharmacy', name: 'Pharmacy', short: 'PHR',
    departments: ['Clinical Pharmacy', 'Pharmaceutics', 'Pharmacology', 'Pharmacognosy'] },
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

function getFaculty(id) {
  return FACULTIES.find(f => f.id === id) || null;
}

/* ---------- Saving in the browser ---------- */
// all accounts:    "unikit-users"   →  { "omar@eru.edu.eg": { name, email, password, … } }
// who is in now:   "unikit-current" →  "omar@eru.edu.eg"

function getUsers() {
  return JSON.parse(localStorage.getItem('unikit-users')) || {};
}

function saveUsers(users) {
  localStorage.setItem('unikit-users', JSON.stringify(users));
}

// save the changes made to the logged-in user
function saveCurrentUser(user) {
  const users = getUsers();
  users[user.email] = user;
  saveUsers(users);
}

function isValidEmail(email) {
  return email.includes('@') && email.includes('.');
}

/* ---------- Sign up / log in / log out ---------- */
function signUp(name, email, password) {
  name = name.trim();
  email = email.trim().toLowerCase();

  if (name === '') return 'Enter your full name.';
  if (!isValidEmail(email)) return 'Enter a valid email address.';
  if (password.length < 8) return 'Password needs at least 8 characters.';

  const users = getUsers();
  if (users[email]) return 'An account with this email already exists. Log in instead.';

  users[email] = {
    name: name,
    email: email,
    password: password,
    phone: '',
    profile: null,
    delivery: null,
    wishlist: []
  };
  saveUsers(users);
  localStorage.setItem('unikit-current', email);
  return '';
}

function logIn(email, password) {
  email = email.trim().toLowerCase();

  if (!isValidEmail(email)) return 'Enter a valid email address.';
  if (password === '') return 'Enter your password.';

  const user = getUsers()[email];
  if (!user || user.password !== password) return 'Email or password is wrong.';

  localStorage.setItem('unikit-current', email);
  return '';
}

function logOut() {
  localStorage.removeItem('unikit-current');
  window.location.href = 'index.html';
}

function currentUser() {
  const email = localStorage.getItem('unikit-current');
  if (!email) return null;
  return getUsers()[email] || null;
}

function isLoggedIn() {
  return currentUser() !== null;
}

function requireLogin() {
  if (isLoggedIn()) return true;
  window.location.href = 'login.html';
  return false;
}

function initials() {
  const user = currentUser();
  if (!user) return '';
  const parts = user.name.split(' ');
  const first = parts[0].charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return (first + last).toUpperCase();
}

/* ---------- Details & password ---------- */
function updateDetails(name, email, phone) {
  name = name.trim();
  email = email.trim().toLowerCase();

  if (name === '') return 'Enter your full name.';
  if (!isValidEmail(email)) return 'Enter a valid email address.';

  const users = getUsers();
  const user = currentUser();
  const oldEmail = user.email;

  // new email → the account moves to the new email
  if (email !== oldEmail) {
    if (users[email]) return 'Another account uses this email.';
    delete users[oldEmail];
    localStorage.setItem('unikit-current', email);
  }

  user.name = name;
  user.email = email;
  user.phone = phone.trim();
  users[email] = user;
  saveUsers(users);
  return '';
}

function changePassword(current, newPass) {
  const user = currentUser();
  if (user.password !== current) return 'Current password is wrong.';
  if (newPass.length < 8) return 'New password needs at least 8 characters.';

  user.password = newPass;
  saveCurrentUser(user);
  return '';
}

/* ---------- Academic profile ---------- */
function getProfile() {
  const user = currentUser();
  return user ? user.profile : null;
}

function saveProfile(university, faculty, department) {
  const user = currentUser();
  user.profile = { university: university, faculty: faculty, department: department };
  saveCurrentUser(user);
}

function profileLabel() {
  const profile = getProfile();
  if (!profile) return '';
  const faculty = getFaculty(profile.faculty);
  return faculty.short + ' · ' + profile.department;
}

/* ---------- Delivery choice (checkout reads it) ---------- */
function getDelivery() {
  const user = currentUser();
  if (user && user.delivery) return user.delivery;
  return { method: 'pickup', pickupPoint: '' };
}

function saveDelivery(method, pickupPoint) {
  const user = currentUser();
  user.delivery = { method: method, pickupPoint: pickupPoint };
  saveCurrentUser(user);
}

/* ---------- Wishlist ----------
   Saved inside the user's account. Each item is a small copy of the product,
   so the wishlist page can show it without asking any other file. */
function getWishlist() {
  const user = currentUser();
  return user ? user.wishlist : [];
}

function wishlistCount() {
  return getWishlist().length;
}

function isInWishlist(id) {
  return getWishlist().some(item => item.id === id);
}

function addToWishlist(product) {
  if (isInWishlist(product.id)) return;

  const user = currentUser();
  user.wishlist.push({
    id: product.id,
    name: product.name,
    price: product.price,
    photo: product.photo,
    faculty: product.faculty,
    stock: product.stock,
    rating: product.rating,
    reviews: product.reviews
  });
  saveCurrentUser(user);
}

function removeFromWishlist(id) {
  const user = currentUser();
  user.wishlist = user.wishlist.filter(item => item.id !== id);
  saveCurrentUser(user);
}

// guests go to log in first
function toggleWishlist(product) {
  if (!requireLogin()) return false;

  if (isInWishlist(product.id)) {
    removeFromWishlist(product.id);
    return false;
  }
  addToWishlist(product);
  return true;
}
export {
  UNIVERSITIES,
  FACULTIES,
  getFaculty,
  signUp,
  logIn,
  logOut,
  currentUser,
  isLoggedIn,
  requireLogin,
  initials,
  updateDetails,
  changePassword,
  getProfile,
  saveProfile,
  profileLabel,
  getDelivery,
  saveDelivery,
  getWishlist,
  wishlistCount,
  isInWishlist,
  addToWishlist,
  removeFromWishlist,
  toggleWishlist
};