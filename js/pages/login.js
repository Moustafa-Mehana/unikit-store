/*
 * Script of login.html — Log in
 * Owner: Person 2
 *
 * What goes here: everything that makes login.html work
 * (Email + password form · link to sign up).
 * Uses the shared files in js/shared/ — never another page file.
 */

import { isLoggedIn, logIn } from '../shared/account-service.js';

const params = new URLSearchParams(window.location.search);

// Where to go after logging in: ?next=checkout.html (only pages of this site)
function nextPage() {
  const next = params.get('next') || '';
  return /^[a-z0-9-]+\.html(\?[^#]*)?$/i.test(next) ? next : 'index.html';
}

const form = document.getElementById('login-form');
const alertBox = document.getElementById('login-alert');

function showAlert(text, type = 'error') {
  alertBox.className = 'acc-alert acc-alert--' + type;
  alertBox.textContent = text;
  alertBox.hidden = false;
}

function clearErrors() {
  alertBox.hidden = true;
  form.querySelectorAll('.acc-field').forEach((f) => {
    f.classList.remove('has-error');
    f.querySelector('.acc-error').textContent = '';
  });
}

function fieldError(name, text) {
  const field = form.querySelector(`[data-field="${name}"]`);
  if (!field) {
    showAlert(text);
    return;
  }
  field.classList.add('has-error');
  field.querySelector('.acc-error').textContent = text;
  field.querySelector('input').focus();
}

// Already logged in? Nothing to do here.
if (isLoggedIn()) window.location.replace(nextPage());

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const result = logIn(form.email.value, form.password.value, form.remember.checked);
  if (!result.ok) {
    if (result.field) fieldError(result.field, result.error);
    else showAlert(result.error);
    return;
  }
  window.location.href = nextPage();
});

// Keep ?next= when going to sign up, so the student lands back where they were
if (params.get('next')) {
  document.getElementById('signup-link').href = 'signup.html?next=' + encodeURIComponent(params.get('next'));
}

// No email server and no Google sign-in in this project: say so instead of a dead button
document.getElementById('forgot-link').addEventListener('click', (e) => {
  e.preventDefault();
  showAlert('Password reset isn’t available yet. Create a new account, or ask the team to reset yours.', 'info');
});

document.getElementById('google-btn').addEventListener('click', () => {
  showAlert('Google sign-in isn’t available yet. Use your university email and password.', 'info');
});
