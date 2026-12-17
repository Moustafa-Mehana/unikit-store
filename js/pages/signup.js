/*
 * Script of signup.html — Sign up
 * Owner: Person 2
 *
 * Step 1: make the account.   Step 2: choose university, faculty, department.
 * Already logged in → straight to step 2.
 */

import {
  UNIVERSITIES, FACULTIES, getFaculty, signUp, isLoggedIn, saveProfile
} from '../shared/account-service.js';

/* ---------- Go to step 2 ---------- */
function showStep2() {
  document.getElementById('step-1').hidden = true;
  document.getElementById('step-2').hidden = false;

  document.getElementById('step-label-1').className = 'done';
  document.getElementById('step-label-2').className = 'active';

  fillUniversities();
  fillFaculties();
}

/* ---------- Step 1 · Account ---------- */
document.getElementById('account-form').addEventListener('submit', (e) => {
  e.preventDefault();   // stop the page from reloading

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;
  const terms = document.getElementById('terms').checked;

  let error = '';
  if (password !== confirm) {
    error = 'Passwords don’t match.';
  } else if (!terms) {
    error = 'Please accept the terms to continue.';
  } else {
    error = signUp(name, email, password);
  }

  if (error !== '') {
    const message = document.getElementById('account-message');
    message.textContent = error;
    message.hidden = false;
    return;
  }
  showStep2();
});

/* ---------- Step 2 · Academic profile ---------- */
function fillUniversities() {
  const select = document.getElementById('university');
  UNIVERSITIES.forEach(u => {
    select.innerHTML += `<option>${u}</option>`;
  });
}

// each faculty is a radio button inside a label: <label class="chip"><input type="radio"> Engineering</label>
function fillFaculties() {
  const box = document.getElementById('faculty-chips');
  FACULTIES.forEach(f => {
    box.innerHTML += `<label class="chip"><input type="radio" name="faculty" value="${f.id}">${f.name}</label>`;
  });
}

function fillDepartments(facultyId) {
  const box = document.getElementById('department-chips');
  box.innerHTML = '';
  getFaculty(facultyId).departments.forEach(d => {
    box.innerHTML += `<label class="chip"><input type="radio" name="department" value="${d}">${d}</label>`;
  });
}

// a faculty is chosen → show its departments
document.getElementById('faculty-chips').addEventListener('change', e => {
  fillDepartments(e.target.value);
});

// the value of the checked radio button, or '' if none is checked
function checkedValue(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : '';
}

document.getElementById('profile-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const university = document.getElementById('university').value;
  const faculty = checkedValue('faculty');
  const department = checkedValue('department');

  if (!university || !faculty || !department) {
    document.getElementById('kit-text').textContent = 'Please pick your university, faculty and department.';
    return;
  }

  saveProfile(university, faculty, department);

  // go to the student's faculty page
  window.location.href = 'faculty.html?f=' + faculty;
});

/* ---------- Start ---------- */
if (isLoggedIn()) showStep2();
