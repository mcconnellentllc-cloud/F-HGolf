// Per-tournament Airtable base routing.
//
// Default: the shared F&H base (AIRTABLE_BASE_ID + AIRTABLE_TOKEN) —
// every tournament except M&M lives here.
//
// M&M Invitational: its own base (MM_AIRTABLE_BASE_ID +
// MM_AIRTABLE_TOKEN) so if the tournament ever leaves F&H Golf Course,
// Daryl + Tony walk away with the full data set untangled from any
// F&H course records. Kyle, 2026-11: "if they do leave the course,
// the information is not tangled with other course information."
//
// Backwards compatible: if MM_AIRTABLE_BASE_ID is unset, M&M falls
// back to the shared F&H base. MM_AIRTABLE_TOKEN also defaults to
// AIRTABLE_TOKEN so re-using a single Personal Access Token that has
// access to both bases is fine.
//
// Usage:
//   const airtableFor = require("./_airtable");
//   const { baseId, token } = airtableFor(tournamentName);
//   const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(table)}`;

function isMM(tournament) {
  return /^M&M Invitational/i.test(String(tournament || ""));
}

module.exports = function airtableFor(tournament) {
  if (isMM(tournament) && process.env.MM_AIRTABLE_BASE_ID) {
    return {
      baseId: process.env.MM_AIRTABLE_BASE_ID,
      token: process.env.MM_AIRTABLE_TOKEN || process.env.AIRTABLE_TOKEN,
      scope: "mm",
    };
  }
  return {
    baseId: process.env.AIRTABLE_BASE_ID,
    token: process.env.AIRTABLE_TOKEN,
    scope: "fh",
  };
};

module.exports.isMM = isMM;
