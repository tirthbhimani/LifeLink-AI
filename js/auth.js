/* ==========================================================================
   LifeLink AI — auth.js
   Plain (non-module) UI logic for login.html / register.html: role
   selection and which register form is visible. Deliberately has no
   Firebase dependency so it always works even if js/auth-firebase.js
   (the module that talks to Firebase) fails to load — e.g. offline, or
   the page opened via file:// where ES module imports are blocked.

   Real authentication logic (handleLoginSubmit, handleRegisterSubmit,
   handleForgotPassword) lives in js/auth-firebase.js.
   ========================================================================== */

function selectRole(role) {
  document.querySelectorAll('.role-option').forEach((el) => {
    el.classList.toggle('selected', el.dataset.role === role);
  });

  const roleInput = document.getElementById('selectedRole');
  if (roleInput) roleInput.value = role;

  // register.html only: reveal the form section matching the chosen role
  const forms = document.querySelectorAll('.register-form');
  if (forms.length) {
    forms.forEach((f) => f.classList.add('hidden'));
    const target = document.getElementById(`form-${role}`);
    if (target) target.classList.remove('hidden');
  }
}
