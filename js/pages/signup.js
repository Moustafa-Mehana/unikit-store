/*
 * Script of signup.html — Sign up
 * Owner: Person 2
 *
 * What goes here: everything that makes signup.html work
 * (Step 1 account · Step 2 academic profile (university, faculty, department)).
 * Uses the shared files in js/shared/ — never another page file.
 *
 * Not logged in → step 1.  Already logged in → step 2 straight away.
 */

import {
  isLoggedIn, signUp, getProfile, saveProfile, getFaculty, UNIVERSITIES, FACULTIES
} from '../shared/account-service.js';

const params = new URLSearchParams(window.location.search);

function nextPage() {
  const next = params.get('next') || '';
  return /^[a-z0-9-]+\.html(\?[^#]*)?$/i.test(next) ? next : '';
}

/* ---------- Stepper ---------- */
const CHECK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

function goToStep(n) {
  document.querySelectorAll('#steps li').forEach((li) => {
    const s = Number(li.dataset.step);
    li.classList.toggle('is-current', s === n);
    li.classList.toggle('is-done', s < n);
    if (s === n) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
    li.querySelector('.acc-steps__num').innerHTML = s < n ? CHECK : String(s);
  });

  document.getElementById('step-1').hidden = n !== 1;
  document.getElementById('step-2').hidden = n !== 2;

  const skip = document.getElementById('skip-link');
  skip.hidden = n !== 2;
  skip.href = nextPage() || 'index.html';

  if (n === 2) buildProfileForm();
  window.scrollTo(0, 0);
}

/* ---------- Step 1 · Account ---------- */
const accountForm = document.getElementById('account-form');
const accountAlert = document.getElementById('account-alert');

function clearErrors() {
  accountAlert.hidden = true;
  accountForm.querySelectorAll('.acc-field').forEach((f) => {
    f.classList.remove('has-error');
    f.querySelector('.acc-error').textContent = '';
  });
}

function fieldError(name, text) {
  const field = accountForm.querySelector(`[data-field="${name}"]`);
  if (!field) {
    accountAlert.textContent = text;
    accountAlert.hidden = false;
    return;
  }
  field.classList.add('has-error');
  field.querySelector('.acc-error').textContent = text;
  field.querySelector('input').focus();
}

accountForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const f = accountForm;
  if (f.password.value.length >= 8 && f.password.value !== f.confirm.value) {
    fieldError('confirm', 'Passwords don’t match.');
    return;
  }
  if (!f.terms.checked) {
    fieldError('terms', 'Please accept the terms to continue.');
    return;
  }

  const result = signUp({ name: f.name.value, email: f.email.value, password: f.password.value });
  if (!result.ok) {
    fieldError(result.field, result.error);
    return;
  }
  goToStep(2);
});

if (nextPage()) {
  document.getElementById('login-link').href = 'login.html?next=' + encodeURIComponent(nextPage());
}

/* ---------- Step 2 · Academic profile ---------- */
const profileForm = document.getElementById('profile-form');
let built = false;

// one option button: <input type=radio> + <label>
function chip(group, value, text, checked) {
  const id = group + '-' + String(value).replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  const frag = document.createDocumentFragment();

  const input = document.createElement('input');
  input.type = 'radio';
  input.className = 'acc-chip-input';
  input.name = group;
  input.id = id;
  input.value = value;
  input.checked = !!checked;

  const label = document.createElement('label');
  label.className = 'acc-chip';
  label.htmlFor = id;
  label.textContent = text;

  frag.append(input, label);
  return frag;
}

function renderDepartments(facultyId, selected) {
  const box = document.getElementById('department-chips');
  box.innerHTML = '';
  const f = getFaculty(facultyId);
  if (!f) {
    box.innerHTML = '<span class="acc-muted">Pick your faculty first.</span>';
    return;
  }
  f.departments.forEach((d) => box.appendChild(chip('department', d, d, d === selected)));
}

function current() {
  const checked = (name) => {
    const el = profileForm.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : '';
  };
  return {
    university: profileForm.university.value,
    faculty: checked('faculty'),
    department: checked('department')
  };
}

const isComplete = (p) => p.university && p.faculty && p.department;

function updateSummary() {
  const p = current();
  const summary = document.getElementById('kit-summary');
  document.getElementById('show-products').disabled = !isComplete(p);

  if (!isComplete(p)) {
    summary.textContent = 'Pick your university, faculty and department.';
    return;
  }
  const strong = document.createElement('strong');
  strong.textContent = 'Your kit is ready';
  summary.replaceChildren(strong, ' · ' + getFaculty(p.faculty).name + ' · ' + p.department);
}

function buildProfileForm() {
  if (built) return;
  built = true;

  const saved = getProfile() || {};

  UNIVERSITIES.forEach((u) => {
    profileForm.university.appendChild(new Option(u, u, false, u === saved.university));
  });

  const facBox = document.getElementById('faculty-chips');
  FACULTIES.forEach((f) => facBox.appendChild(chip('faculty', f.id, f.name, f.id === saved.faculty)));

  renderDepartments(saved.faculty, saved.department);
  updateSummary();
}

profileForm.addEventListener('change', (e) => {
  if (e.target.name === 'faculty') renderDepartments(e.target.value, '');
  updateSummary();
});

profileForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const p = current();
  if (!isComplete(p)) return;

  saveProfile(p);
  goToStep(3);

  // Done → the page that sent them here, or their faculty page
  window.location.href = nextPage() || 'faculty.html?f=' + encodeURIComponent(p.faculty);
});

/* ---------- Start ---------- */
goToStep(isLoggedIn() ? 2 : 1);
