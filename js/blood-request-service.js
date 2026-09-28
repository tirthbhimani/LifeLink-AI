/* ==========================================================================
   LifeLink AI — blood-request-service.js
   Priority 1: real Firestore-backed blood requests. Single reusable place
   for the bloodRequests schema, valid enums, and basic validation, so
   patient/blood_requests.html and hospital/blood-requests.html (and later,
   donor matching) don't each reinvent these rules.

   Collection: bloodRequests/{requestId}
   ========================================================================== */

import { createDocument, getDocument, queryCollection, getCollection, updateDocument } from "../firebase/firestore-service.js";
import { getCurrentUser } from "../firebase/auth-service.js";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const URGENCY_LEVELS = ["Critical", "High", "Medium", "Low"];
const STATUSES = ["pending", "matching", "matched", "accepted", "scheduled", "completed", "cancelled"];

function validateRequestInput({ patientName, bloodGroup, unitsRequired, urgency, hospitalName, hospitalLocation }) {
  const errors = [];

  if (!patientName?.trim()) errors.push("Patient name is required.");
  if (!BLOOD_GROUPS.includes(bloodGroup)) errors.push("Please select a valid blood group.");
  if (!URGENCY_LEVELS.includes(urgency)) errors.push("Please select a valid urgency level.");
  if (!hospitalName?.trim()) errors.push("Hospital name is required.");
  if (!hospitalLocation?.trim()) errors.push("Location is required.");

  const units = Number(unitsRequired);
  if (!Number.isFinite(units) || units <= 0) errors.push("Required units must be a positive number.");

  return errors;
}

// ---- Create a request as the currently authenticated user ------------------
// requesterId/requesterRole always come from the signed-in Firebase user and
// their Firestore profile — never from a client-supplied field.
async function createBloodRequest(input) {
  const errors = validateRequestInput(input);
  if (errors.length) throw new Error(errors.join(" "));

  const user = await getCurrentUser();
  if (!user) throw new Error("You must be signed in to submit a request.");

  const profile = await getDocument("users", user.uid);
  if (!profile?.role) throw new Error("No profile found for this account.");

  const now = new Date().toISOString();

  const requestId = await createDocument("bloodRequests", {
    requesterId: user.uid,
    requesterRole: profile.role,
    patientName: input.patientName.trim(),
    bloodGroup: input.bloodGroup,
    unitsRequired: Number(input.unitsRequired),
    urgency: input.urgency,
    hospitalName: input.hospitalName.trim(),
    hospitalLocation: input.hospitalLocation.trim(),
    contactPhone: input.contactPhone?.trim() || "",
    reason: input.reason?.trim() || "",
    additionalNotes: input.additionalNotes?.trim() || "",
    status: "pending",
    createdAt: now,
    updatedAt: now,
  });

  return requestId;
}

// ---- Requests belonging to the current user (Patient's "My Requests") -----
// NOTE: sorting is done client-side, deliberately. Passing both a `where`
// and an `orderBy` on a different field to Firestore requires a composite
// index to be created for this project in the Firebase console — until
// that index exists, the compound query throws (failed-precondition) and
// the request never renders, even though it was created successfully.
// Sorting the already-scoped (small, per-user) result set here avoids that
// dependency entirely, the same way getAllRequests() already does below.
async function getMyRequests() {
  const user = await getCurrentUser();
  if (!user) throw new Error("You must be signed in to view requests.");
  const requests = await queryCollection("bloodRequests", "requesterId", "==", user.uid);
  return requests.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

// ---- All requests (Hospital view) ------------------------------------------
// MVP simplification: there is no per-hospital request routing yet (no
// hospitalId field/assignment), so every hospital account currently sees
// every request platform-wide. Scoping this to "requests routed to this
// specific hospital" is follow-up work once hospital accounts have a stable
// hospital identity to route by.
async function getAllRequests() {
  const requests = await getCollection("bloodRequests");
  return requests.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

// ---- Update just the status of a request -----------------------------------
async function updateRequestStatus(requestId, status) {
  if (!STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  await updateDocument("bloodRequests", requestId, {
    status,
    updatedAt: new Date().toISOString(),
  });
}

export {
  BLOOD_GROUPS,
  URGENCY_LEVELS,
  STATUSES,
  createBloodRequest,
  getMyRequests,
  getAllRequests,
  updateRequestStatus,
};
