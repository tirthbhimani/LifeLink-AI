/* ==========================================================================
   LifeLink AI — auth-service.js
   Thin, reusable wrappers around Firebase Authentication. Every module
   (Patient/Donor/Hospital/Admin) should call these instead of talking to
   the Firebase Auth SDK directly, so the actual SDK calls live in one place.

   Note: this is the Firebase Auth *service layer* only. It does not replace
   js/auth.js (the existing frontend-only demo validation/role-select logic
   on login.html / register.html) — wiring those pages to call these
   functions is a follow-up step, not part of this foundation phase.
   ========================================================================== */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";

import { auth } from "./firebase-config.js";

// ---- Register a new user with email + password ---------------------------
async function register(email, password) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  return credential.user;
}

// ---- Log in an existing user with email + password ------------------------
async function login(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

// ---- Log out the current user ---------------------------------------------
async function logout() {
  await signOut(auth);
}

// ---- Get the current user (resolves once Firebase reports auth state) -----
function getCurrentUser() {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        unsubscribe();
        resolve(user); // null if nobody is signed in
      },
      (error) => {
        unsubscribe();
        reject(error);
      }
    );
  });
}

export { register, login, logout, getCurrentUser };
