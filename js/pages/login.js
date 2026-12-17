/*
 * Script of login.html — Log in
 * Owner: Person 2
 */

import { isLoggedIn, logIn } from '../shared/account-service.js';

const form = document.getElementById('login-form');
const message = document.getElementById('message');

// color: 'red' for errors, 'blue' for information
function showMessage(text, color) {
  message.className = 'msg ' + color;
  message.textContent = text;
  message.hidden = false;
}

// already logged in → nothing to do here
if (isLoggedIn()) {
  window.location.href = 'index.html';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();   // stop the page from reloading

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const error = logIn(email, password);
  if (error !== '') {
    showMessage(error, 'red');
    return;
  }
  window.location.href = 'index.html';
});

document.getElementById('forgot-link').addEventListener('click', (e) => {
  e.preventDefault();
  showMessage('Password reset is not available yet. Create a new account instead.', 'blue');
});
