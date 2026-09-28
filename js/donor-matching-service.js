/* ==========================================================================
   LifeLink AI — donor-matching-service.js
   "Rule-Based Intelligent Donor Matching" (also referred to in the UI as
   "AI-Assisted Donor Matching" — assisted ranking, not machine learning).
   Ranks real donor profiles from Firestore against one blood request using
   a transparent, documented point system. No ML, no invented accuracy
   numbers — every point awarded below is explainable.

   HOW SCORING WORKS
   ------------------
   1. Blood-group compatibility is a GATE, not a scored factor: an
      incompatible donor is excluded from the results entirely — they never
      appear with a low score, because a "low but present" incompatible
      match is exactly the mistake this system must never make.
   2. Every remaining factor below adds points out of the weight shown.
      matchScore = round(pointsEarned / pointsPossible * 100).

   WEIGHTS (out of 100, before scaling)
   -------------------------------------
   Blood-group compatibility ......... 40  (gate — always full points if here at all)
   Availability ...................... 25  ("Available now" > "within a week" > unavailable)
   Donation eligibility .............. 20  (see LIMITATION below)
   Urgency prioritization ............ 10  (small boost for Critical/High requests
                                              matched with an immediately-available donor)
   Location match ..................... 5  (coarse same-city text match — see LIMITATION)

   LIMITATIONS (stated plainly, not hidden in the UI)
   ---------------------------------------------------
   - Donor profiles don't store a last-donation date yet (that field is
     introduced in Priority 5, Donation Records). Until it exists, the
     "eligibility" factor can't vary donor-to-donor with real data, so it
     currently awards full points to everyone rather than fabricating a
     donation history. The UI shows "Not yet tracked" instead of a fake date.
   - Donor/request location is free-text (e.g. "Ahmedabad, Gujarat"), not
     coordinates. "Distance" here is a same-city text match, not a real
     distance calculation.
   ========================================================================== */

import { getCollection, getDocument } from "../firebase/firestore-service.js";
import { isCompatibleDonor } from "./blood-compatibility.js";

const WEIGHTS = {
  bloodCompatibility: 40,
  availability: 25,
  eligibility: 20,
  urgencyBoost: 10,
  location: 5,
};
const MAX_SCORE = Object.values(WEIGHTS).reduce((a, b) => a + b, 0);

function scoreAvailability(availability) {
  if (availability === "Available now") {
    return { points: WEIGHTS.availability, reason: "Available now" };
  }
  if (availability === "Available within a week") {
    return { points: Math.round(WEIGHTS.availability * 0.5), reason: "Available within a week" };
  }
  return { points: 0, reason: availability ? "Currently unavailable" : "Availability not on file" };
}

// See file header LIMITATION note — no per-donor donation history is
// tracked yet, so this factor is currently a documented no-op.
function scoreEligibility() {
  return { points: WEIGHTS.eligibility, reason: "No donation history recorded yet" };
}

function scoreLocation(donorLocation, requestLocation) {
  if (!donorLocation || !requestLocation) {
    return { points: 0, reason: "Location not on file" };
  }
  const same = donorLocation.trim().toLowerCase() === requestLocation.trim().toLowerCase();
  return same
    ? { points: WEIGHTS.location, reason: `Same area as request (${donorLocation})` }
    : { points: 0, reason: `Different area (${donorLocation})` };
}

function scoreUrgency(urgency, availabilityPoints) {
  const isUrgent = urgency === "Critical" || urgency === "High";
  const fullyAvailable = availabilityPoints === WEIGHTS.availability;
  if (isUrgent && fullyAvailable) {
    return { points: WEIGHTS.urgencyBoost, reason: `Prioritized for ${urgency} urgency` };
  }
  return { points: 0, reason: null };
}

// Find and rank compatible donors for one blood request document.
// Returns [] (not an error) when no compatible donor exists — that's a
// legitimate outcome the UI must show clearly, not a failure.
async function findMatchesForRequest(request) {
  const users = await getCollection("users");
  const donors = users.filter((u) => u.role === "donor");

  const results = donors
    .map((donor) => {
      // Gate: never include an incompatible blood group, at any score.
      if (!isCompatibleDonor(request.bloodGroup, donor.bloodGroup)) return null;

      const availability = scoreAvailability(donor.availability);
      const eligibility = scoreEligibility();
      const location = scoreLocation(donor.location, request.hospitalLocation);
      const urgency = scoreUrgency(request.urgency, availability.points);

      const pointsEarned =
        WEIGHTS.bloodCompatibility + availability.points + eligibility.points + location.points + urgency.points;

      const reasons = [
        `Compatible blood group (${donor.bloodGroup} for a ${request.bloodGroup} request)`,
        availability.reason,
        location.reason,
        urgency.reason,
      ].filter(Boolean);

      return {
        donorId: donor.uid,
        name: donor.name || "Unnamed donor",
        bloodGroup: donor.bloodGroup,
        availability: donor.availability || "Not on file",
        location: donor.location || "Not on file",
        lastDonationDate: null, // see file header LIMITATION note
        matchScore: Math.round((pointsEarned / MAX_SCORE) * 100),
        reasons,
      };
    })
    .filter(Boolean);

  results.sort((a, b) => b.matchScore - a.matchScore);
  return results;
}

// Convenience: look up the request first, then match against it.
async function findMatchesForRequestId(requestId) {
  const request = await getDocument("bloodRequests", requestId);
  if (!request) throw new Error("Request not found.");
  return { request, matches: await findMatchesForRequest(request) };
}

export { findMatchesForRequest, findMatchesForRequestId, WEIGHTS, MAX_SCORE };
