/* ==========================================================================
   LifeLink AI — blood-compatibility.js
   Standard ABO/Rh whole-blood (red cell) donor compatibility rules — the
   ONE place this logic lives. Any feature that needs to know "can donor
   group X give to recipient group Y" imports from here instead of
   re-deriving the rules.

   This is deliberately a plain lookup table, not a computed formula —
   ABO/Rh compatibility is a fixed medical fact, not something to "compute".
   ========================================================================== */

// recipientGroup -> donor groups that are safe to give to that recipient.
const COMPATIBLE_DONORS_FOR_RECIPIENT = {
  "O-":  ["O-"],
  "O+":  ["O-", "O+"],
  "A-":  ["O-", "A-"],
  "A+":  ["O-", "O+", "A-", "A+"],
  "B-":  ["O-", "B-"],
  "B+":  ["O-", "O+", "B-", "B+"],
  "AB-": ["O-", "A-", "B-", "AB-"],
  "AB+": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"], // universal recipient
};

// Is `donorGroup` a safe donor for a recipient who needs `recipientGroup`?
function isCompatibleDonor(recipientGroup, donorGroup) {
  return Boolean(COMPATIBLE_DONORS_FOR_RECIPIENT[recipientGroup]?.includes(donorGroup));
}

// All donor groups that are safe for a given recipient group.
function getCompatibleDonorGroups(recipientGroup) {
  return COMPATIBLE_DONORS_FOR_RECIPIENT[recipientGroup] || [];
}

export { isCompatibleDonor, getCompatibleDonorGroups };
