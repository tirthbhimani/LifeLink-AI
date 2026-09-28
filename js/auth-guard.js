/* ==========================================================================
   LifeLink AI — auth-guard.js
   Protects a dashboard page: redirects to login if nobody is signed in, or
   if the signed-in user's Firestore role doesn't match the page they're on.
   Also wires any element with [data-logout] to a real Firebase sign-out.
   ========================================================================== */

import { getCurrentUser, logout } from "../firebase/auth-service.js";
import { getDocument } from "../firebase/firestore-service.js";

const DASHBOARD_BY_ROLE = {
  patient: "../patient/dashboard.html",
  donor: "../donor/dashboard.html",
  hospital: "../hospital/dashboard.html",
  admin: "../admin/dashboard.html",
};

// Call this at the top of a dashboard page: requireRole('patient')
async function requireRole(expectedRole) {
  const user = await getCurrentUser();
  if (!user) {
    window.location.href = "../login.html";
    return;
  }

  const profile = await getDocument("users", user.uid);
  if (!profile || profile.role !== expectedRole) {
    window.location.href = DASHBOARD_BY_ROLE[profile?.role] || "../login.html";
  }
}

// Call this once the DOM is ready to make any [data-logout] link actually
// sign the user out before sending them back to login.html.
function wireLogout() {
  document.querySelectorAll("[data-logout]").forEach((el) => {
    el.addEventListener("click", async (event) => {
      event.preventDefault();
      await logout();
      window.location.href = "../login.html";
    });
  });
}

export { requireRole, wireLogout };
