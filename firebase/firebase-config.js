/* ==========================================================================
   LifeLink AI — firebase-config.js
   Central Firebase initialization. This is the ONLY file that should call
   initializeApp(). Every other file (auth-service.js, firestore-service.js,
   and eventually the Patient/Donor/Hospital/Admin pages) imports the shared
   `app`, `auth` and `db` instances from here instead of configuring Firebase
   themselves.

   Uses the Firebase modular Web SDK, loaded straight from Google's CDN
   (no npm/build step, in keeping with this project's plain HTML/CSS/JS
   frontend). Any page that needs Firebase must load this as a module, e.g.:

       <script type="module" src="../firebase/firebase-config.js"></script>

   or import it from another module file with:

       import { app, auth, db } from "../firebase/firebase-config.js";
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

// ----------------------------------------------------------------------------
// TODO: Replace these placeholder values with your real project's config.
// Firebase Console → Project Settings → General → "Your apps" → SDK setup
// and configuration → Config. Firestore and Authentication (Email/Password
// sign-in method) must also be enabled from the Firebase Console for this
// to work end-to-end — that part isn't something code can turn on for you.
// ----------------------------------------------------------------------------
const firebaseConfig = {
  apiKey: "AIzaSyDMaoO6RzvOm1dtYuu7wx1k-RWhzbhXW0o",
  authDomain: "lifelink-ai-2026.firebaseapp.com",
  projectId: "lifelink-ai-2026",
  storageBucket: "lifelink-ai-2026.firebasestorage.app",
  messagingSenderId: "49927330517",
  appId: "1:49927330517:web:f5be6b133e88dde702a05c",
  measurementId: "G-P6ZLQ9NRT3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
