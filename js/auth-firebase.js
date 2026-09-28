/* ==========================================================================
   LifeLink AI — auth.js
   Role selection + form handling for login.html and register.html, now
   wired to real Firebase Authentication + Firestore via the shared service
   layer in firebase/auth-service.js and firebase/firestore-service.js.

   Loaded as a <script type="module"> so it can import those services. The
   functions below are still called from inline onclick/onsubmit attributes
   in the HTML, so each one is explicitly exposed on `window` at the bottom
   of this file.
   ========================================================================== */

import { register, login, logout } from "../firebase/auth-service.js";
import { createDocument, getDocument } from "../firebase/firestore-service.js";

// Role key -> dashboard page. Keys match both the `data-role` attributes
// used by selectRole() and the top-level module folder names.
const DASHBOARD_BY_ROLE = {
  patient: "patient/dashboard.html",
  donor: "donor/dashboard.html",
  hospital: "hospital/dashboard.html",
  admin: "admin/dashboard.html",
};

// Role key -> human-readable label, for toast messages only.
const ROLE_LABELS = {
  patient: "Patient",
  donor: "Donor",
  hospital: "Hospital/Blood Bank",
  admin: "Admin",
};

function roleLabel(role) {
  return ROLE_LABELS[role] || role;
}

// Turn a Firebase Auth error into a short, user-facing message.
function authErrorMessage(error) {
  switch (error?.code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try logging in instead.";
    case "auth/invalid-email":
      return "That email address doesn't look valid.";
    case "auth/weak-password":
      return "Password is too weak — use at least 6 characters.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Incorrect email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    default:
      return error?.message || "Something went wrong. Please try again.";
  }
}

// selectRole() lives in js/auth.js (plain script, no Firebase dependency)
// so role selection / form reveal keeps working even if this module fails
// to load (e.g. offline, or opened via file:// where ES modules are blocked).

// ---- Login form -----------------------------------------------------------
async function handleLoginSubmit(event) {
  event.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const role = document.getElementById('selectedRole')?.value;

  if (!role) {
    showToast('Please select a role to continue.', 'danger');
    return;
  }
  if (!email || !password) {
    showToast('Please enter both email and password.', 'danger');
    return;
  }

  const submitBtn = event.target.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const user = await login(email, password);
    const profile = await getDocument('users', user.uid);

    if (!profile || !profile.role) {
      showToast('No profile found for this account. Contact an administrator.', 'danger');
      await logout();
      return;
    }

    if (profile.role !== role) {
      showToast(
        `This account is registered as ${roleLabel(profile.role)}, not ${roleLabel(role)}. Please select the correct role.`,
        'danger'
      );
      await logout();
      return;
    }

    showToast(`Signed in as ${roleLabel(profile.role)}`, 'success');
    setTimeout(() => {
      window.location.href = DASHBOARD_BY_ROLE[profile.role] || 'login.html';
    }, 900);
  } catch (error) {
    showToast(authErrorMessage(error), 'danger');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function handleForgotPassword() {
  showToast('Password reset will be connected to the backend later.', 'info');
}

// ---- Register form ---------------------------------------------------------

// Pull the role-specific fields out of the visible register form. `role` is
// one of 'patient' | 'donor' | 'hospital' (matches the form's id suffix).
function buildProfileForRole(role, form) {
  const field = (id) => form.querySelector(`#${id}`)?.value.trim() ?? '';

  if (role === 'patient') {
    return {
      name: field('pName'),
      email: field('pEmail'),
      phone: field('pPhone'),
      password: form.querySelector('#pPassword').value,
      bloodGroup: field('pBloodGroup'),
      location: field('pLocation'),
    };
  }

  if (role === 'donor') {
    return {
      name: field('dName'),
      email: field('dEmail'),
      phone: field('dPhone'),
      password: form.querySelector('#dPassword').value,
      bloodGroup: field('dBloodGroup'),
      dob: field('dDob'),
      location: field('dLocation'),
      availability: field('dAvailability'),
    };
  }

  if (role === 'hospital') {
    return {
      name: field('hName'),
      email: field('hEmail'),
      phone: field('hPhone'),
      password: form.querySelector('#hPassword').value,
      address: field('hAddress'),
      license: field('hLicense'),
    };
  }

  throw new Error(`Unknown registration role: ${role}`);
}

async function handleRegisterSubmit(event, role) {
  event.preventDefault();

  const form = event.target;
  const requiredFields = form.querySelectorAll('[required]');
  let valid = true;

  requiredFields.forEach((field) => {
    if (!field.value.trim()) valid = false;
  });

  if (!valid) {
    showToast('Please fill in all required fields.', 'danger');
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const profile = buildProfileForRole(role, form);
    const user = await register(profile.email, profile.password);

    // Never store the raw password in Firestore.
    const { password, ...profileData } = profile;
    await createDocument('users', {
      ...profileData,
      role,
      uid: user.uid,
      createdAt: new Date().toISOString(),
    }, user.uid);

    showToast(`${roleLabel(role)} registration successful — redirecting to your dashboard...`, 'success');
    setTimeout(() => {
      window.location.href = DASHBOARD_BY_ROLE[role] || 'login.html';
    }, 1200);
  } catch (error) {
    showToast(authErrorMessage(error), 'danger');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

// Expose to inline onclick/onsubmit handlers in login.html / register.html
// (this file is loaded as a module, so it has no implicit global scope).
window.handleLoginSubmit = handleLoginSubmit;
window.handleForgotPassword = handleForgotPassword;
window.handleRegisterSubmit = handleRegisterSubmit;
