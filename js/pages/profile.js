/*
 * Script of profile.html — My profile
 * Owner: Person 2
 */

import {
  UNIVERSITIES, FACULTIES, getFaculty, currentUser, initials, updateDetails, changePassword,
  getProfile, saveProfile, getDelivery, saveDelivery, requireLogin, logOut
} from '../shared/account-service.js';
import '../shared/header-footer.js';

/* ---------- Message at the top of a form ---------- */
// color: 'red' for errors, 'green' for "saved"
function showMessage(form, text, color) {
  const box = form.querySelector('.msg');
  box.className = 'msg ' + color;
  box.textContent = text;
  box.hidden = false;
}

/* ---------- Details ---------- */
const detailsForm = document.getElementById('details-form');

function fillDetails() {
  const user = currentUser();
  document.getElementById('avatar').textContent = initials();
  document.getElementById('person-name').textContent = user.name;
  document.getElementById('person-email').textContent = user.email;

  document.getElementById('d-name').value = user.name;
  document.getElementById('d-email').value = user.email;
  document.getElementById('d-phone').value = user.phone;
}

detailsForm.addEventListener('submit', (e) => {
  e.preventDefault();   // stop the page from reloading

  const name = document.getElementById('d-name').value;
  const email = document.getElementById('d-email').value;
  const phone = document.getElementById('d-phone').value;

  const error = updateDetails(name, email, phone);
  if (error !== '') {
    showMessage(detailsForm, error, 'red');
    return;
  }
  fillDetails();
  showMessage(detailsForm, 'Your details are saved.', 'green');
});

/* ---------- Academic profile ---------- */
const academicForm = document.getElementById('academic-form');
const universitySelect = document.getElementById('a-university');
const facultySelect = document.getElementById('a-faculty');
const departmentSelect = document.getElementById('a-department');

function fillDepartments(facultyId) {
  departmentSelect.innerHTML = '<option value="">Choose your department</option>';

  const faculty = getFaculty(facultyId);
  if (!faculty) return;

  faculty.departments.forEach(d => {
    departmentSelect.innerHTML += `<option>${d}</option>`;
  });
}

function fillAcademic() {
  UNIVERSITIES.forEach(u => {
    universitySelect.innerHTML += `<option>${u}</option>`;
  });
  FACULTIES.forEach(f => {
    facultySelect.innerHTML += `<option value="${f.id}">${f.name}</option>`;
  });

  // show what is already saved
  const profile = getProfile();
  if (profile) {
    universitySelect.value = profile.university;
    facultySelect.value = profile.faculty;
    fillDepartments(profile.faculty);
    departmentSelect.value = profile.department;
  }
}

facultySelect.addEventListener('change', () => {
  fillDepartments(facultySelect.value);
});

academicForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!universitySelect.value || !facultySelect.value || !departmentSelect.value) {
    showMessage(academicForm, 'Pick your university, faculty and department.', 'red');
    return;
  }
  saveProfile(universitySelect.value, facultySelect.value, departmentSelect.value);
  showMessage(academicForm, 'Academic profile saved. Your kit is updated.', 'green');
});

/* ---------- Delivery ---------- */
const deliveryForm = document.getElementById('delivery-form');
const pickupRadio = document.querySelector('input[value="pickup"]');
const homeRadio = document.querySelector('input[value="home"]');
const pickupSelect = document.getElementById('pickup-point');

// the pickup point list only shows for "Pick up on campus"
function showPickupField() {
  document.getElementById('pickup-field').hidden = !pickupRadio.checked;
}

function fillDelivery() {
  const delivery = getDelivery();
  if (delivery.method === 'home') homeRadio.checked = true;
  if (delivery.pickupPoint) pickupSelect.value = delivery.pickupPoint;
  showPickupField();
}

pickupRadio.addEventListener('change', showPickupField);
homeRadio.addEventListener('change', showPickupField);

deliveryForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (pickupRadio.checked) {
    saveDelivery('pickup', pickupSelect.value);
  } else {
    saveDelivery('home', '');
  }
  showMessage(deliveryForm, 'Delivery choice saved.', 'green');
});

/* ---------- Password ---------- */
const passwordForm = document.getElementById('password-form');

passwordForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const current = document.getElementById('p-current').value;
  const newPass = document.getElementById('p-new').value;
  const confirm = document.getElementById('p-confirm').value;

  if (newPass !== confirm) {
    showMessage(passwordForm, 'Passwords don’t match.', 'red');
    return;
  }

  const error = changePassword(current, newPass);
  if (error !== '') {
    showMessage(passwordForm, error, 'red');
    return;
  }
  passwordForm.reset();   // empty the 3 boxes
  showMessage(passwordForm, 'Password updated.', 'green');
});

/* ---------- Log out ---------- */
document.getElementById('logout').addEventListener('click', logOut);

/* ---------- Start: not logged in → go to login.html ---------- */
if (requireLogin()) {
  fillDetails();
  fillAcademic();
  fillDelivery();
}
