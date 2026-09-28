/* ==========================================================================
   LifeLink AI — profile-loader.js
   Reusable helpers for the three profile pages (patient/donor/hospital).
   fieldMap = { firestoreFieldName: inputElementId } for the editable fields.
   Email is handled separately: it comes from Firebase Auth / the users doc
   but is shown read-only here, since changing an Auth email needs extra
   re-authentication steps not implemented in this prototype.
   ========================================================================== */

import { getCurrentUser } from "../firebase/auth-service.js";
import { getDocument, updateDocument } from "../firebase/firestore-service.js";

// Fetches the signed-in user's Firestore profile and fills the given inputs.
async function loadProfile(fieldMap, emailFieldId) {
  const user = await getCurrentUser();
  if (!user) {
    window.location.href = "../login.html";
    return null;
  }

  const profile = await getDocument("users", user.uid);
  if (!profile) return null;

  Object.entries(fieldMap).forEach(([field, inputId]) => {
    const el = document.getElementById(inputId);
    if (el && profile[field] !== undefined) el.value = profile[field];
  });

  if (emailFieldId) {
    const emailEl = document.getElementById(emailFieldId);
    if (emailEl) {
      emailEl.value = profile.email || user.email || "";
      emailEl.disabled = true;
      emailEl.title = "Email can't be changed here yet.";
    }
  }

  return { user, profile };
}

// Reads the current input values back out and saves them to Firestore.
async function saveProfile(fieldMap) {
  const user = await getCurrentUser();
  if (!user) return false;

  const updates = {};
  Object.entries(fieldMap).forEach(([field, inputId]) => {
    const el = document.getElementById(inputId);
    if (el) updates[field] = el.value;
  });

  await updateDocument("users", user.uid, updates);
  return true;
}

export { loadProfile, saveProfile };
