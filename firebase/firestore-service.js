/* ==========================================================================
   LifeLink AI — firestore-service.js
   Thin, reusable wrappers around Cloud Firestore. Every module should call
   these instead of importing Firestore SDK functions directly, so the
   actual read/write calls live in one place.

   Kept deliberately simple for this phase: plain create/get/list/update on
   a named collection. No querying/filtering/pagination yet — that's for
   when the real Patient/Donor/Hospital/Admin data model is wired up.
   ========================================================================== */

import {
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
} from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

import { db } from "./firebase-config.js";

// ---- Create a document ------------------------------------------------------
// Pass a docId to write to a specific document ID (e.g. the user's uid).
// Omit it to let Firestore auto-generate one. Returns the document's ID.
async function createDocument(collectionName, data, docId = null) {
  if (docId) {
    await setDoc(doc(db, collectionName, docId), data);
    return docId;
  }
  const ref = await addDoc(collection(db, collectionName), data);
  return ref.id;
}

// ---- Get a single document by ID --------------------------------------------
// Returns the document data (with its id) or null if it doesn't exist.
async function getDocument(collectionName, docId) {
  const snapshot = await getDoc(doc(db, collectionName, docId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

// ---- Get every document in a collection -------------------------------------
async function getCollection(collectionName) {
  const snapshot = await getDocs(collection(db, collectionName));
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

// ---- Update fields on an existing document ----------------------------------
async function updateDocument(collectionName, docId, data) {
  await updateDoc(doc(db, collectionName, docId), data);
}

// ---- Get documents in a collection matching a single field filter ----------
// e.g. queryCollection('bloodRequests', 'requesterId', '==', uid)
// Optionally sorted by a second field, e.g. { orderByField: 'createdAt', direction: 'desc' }
async function queryCollection(collectionName, field, operator, value, sort = null) {
  const constraints = [where(field, operator, value)];
  if (sort?.field) constraints.push(orderBy(sort.field, sort.direction || "asc"));

  const q = query(collection(db, collectionName), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export { createDocument, getDocument, getCollection, updateDocument, queryCollection };
