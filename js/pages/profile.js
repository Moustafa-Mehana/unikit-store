/*
 * Script of profile.html — My profile
 * Owner: Person 2
 *
 * What goes here: everything that makes profile.html work
 * (Details · academic profile · delivery · password).
 * Uses the shared files in js/shared/ — never another page file.
 */

import {
  requireLogin, logOut, currentUser, initials, updateDetails, changePassword,
  getProfile, saveProfile, getFaculty, UNIVERSITIES, FACULTIES,
  getDelivery, saveDelivery
} from '../shared/account-service.js';

/* ---------- Form messages ---------- */
function showAlert(form, text, type = 'error') {
  const box = form.querySelector('[data-alert]');
  box.className = 'acc-alert acc-alert--' + type;
  box.textContent = text;
  box.hidden = false;
  if (type === 'success') setTimeout(() => { box.hidden = true; }, 3000);
}

function clearErrors(form) {
  form.querySelector('[data-alert]').hidden = true;
  form.querySelectorAll('.acc-field.has-error').forEach((f) => {
    f.classList.remove('has-error');
    f.querySelector('.acc-error').textContent = '';
  });
}

function fieldError(form, name, text) {
  const field = form.querySelector(`[data-field="${name}"]`);
  if (!field) {
    showAlert(form, text);
    return;
  }
  field.classList.add('has-error');
  field.querySelector('.acc-error').textContent = text;
  field.querySelector('input, select').focus();
}

/* ---------- Details ---------- */
const detailsForm = document.getElementById('details-form');

function fillPerson() {
  const u = currentUser();
  const since = u.createdAt
    ? new Date(u.createdAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    : '';

  document.getElementById('avatar').textContent = initials(u);
  document.getElementById('person-name').textContent = u.name;
  document.getElementById('person-meta').textContent = u.email + (since ? ' · Member since ' + since : '');

  detailsForm.name.value = u.name;
  detailsForm.email.value = u.email;
  detailsForm.phone.value = u.phone;
}

detailsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors(detailsForm);
  const r = updateDetails({
    name: detailsForm.name.value,
    email: detailsForm.email.value,
    phone: detailsForm.phone.value
  });
  if (!r.ok) {
    fieldError(detailsForm, r.field, r.error);
    return;
  }
  fillPerson();
  showAlert(detailsForm, 'Your details are saved.', 'success');
});

/* ---------- Academic profile ---------- */
const academicForm = document.getElementById('academic-form');
const { university: uniSelect, faculty: facSelect, department: depSelect } = academicForm;

function fillDepartments(facultyId, selected) {
  const f = getFaculty(facultyId);
  depSelect.replaceChildren(new Option('Choose your department', ''));
  if (f) f.departments.forEach((d) => depSelect.add(new Option(d, d, false, d === selected)));
  depSelect.disabled = !f;
}

function fillAcademic() {
  const p = getProfile() || {};
  UNIVERSITIES.forEach((u) => uniSelect.add(new Option(u, u, false, u === p.university)));
  FACULTIES.forEach((f) => facSelect.add(new Option(f.name, f.id, false, f.id === p.faculty)));
  fillDepartments(p.faculty, p.department);
}

facSelect.addEventListener('change', () => fillDepartments(facSelect.value, ''));

academicForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors(academicForm);
  const p = { university: uniSelect.value, faculty: facSelect.value, department: depSelect.value };
  if (!p.university || !p.faculty || !p.department) {
    showAlert(academicForm, 'Pick your university, faculty and department.');
    return;
  }
  saveProfile(p);
  showAlert(academicForm, 'Academic profile saved. Your kit is updated.', 'success');
});

/* ---------- Delivery ---------- */
const deliveryForm = document.getElementById('delivery-form');
const checkedMethod = () => deliveryForm.querySelector('input[name="method"]:checked').value;

function togglePickup() {
  document.getElementById('pickup-field').hidden = checkedMethod() !== 'pickup';
}

function fillDelivery() {
  const d = getDelivery();
  deliveryForm.querySelector(`input[name="method"][value="${d.method}"]`).checked = true;
  if (d.pickupPoint) deliveryForm.pickupPoint.value = d.pickupPoint;
  togglePickup();
}

deliveryForm.addEventListener('change', togglePickup);

deliveryForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors(deliveryForm);
  const method = checkedMethod();
  saveDelivery({ method, pickupPoint: method === 'pickup' ? deliveryForm.pickupPoint.value : '' });
  showAlert(deliveryForm, 'Delivery choice saved.', 'success');
});

/* ---------- Password ---------- */
const passwordForm = document.getElementById('password-form');

passwordForm.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors(passwordForm);
  const f = passwordForm;
  if (f.next.value.length >= 8 && f.next.value !== f.confirm.value) {
    fieldError(f, 'confirm', 'Passwords don’t match.');
    return;
  }
  const r = changePassword(f.current.value, f.next.value);
  if (!r.ok) {
    fieldError(f, r.field, r.error);
    return;
  }
  f.reset();
  showAlert(f, 'Password updated.', 'success');
});

/* ---------- Log out ---------- */
document.querySelector('[data-action="logout"]').addEventListener('click', logOut);

/* ---------- Start ---------- */
if (requireLogin()) {
  fillPerson();
  fillAcademic();
  fillDelivery();

  // Opened as profile.html#academic → jump to the academic profile
  if (window.location.hash === '#academic') document.getElementById('academic').scrollIntoView();
}
