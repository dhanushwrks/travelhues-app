/** Profiles we made up to try Travelhues with. They are always labelled. */
const samples = new Set([
  "aisha-rahman",
  "amina-nur",
  "arun-patel",
  "dewi-putri",
  "linh-tran",
  "mira-sen",
  "ploy-suwan",
  "rohan-iyer",
  "sagar-thapa",
]);

/** A creator's name where there is no room for the badge. */
export function creatorLabel(creator: { username: string; displayName: string }) {
  return isSampleCreator(creator.username) ? `${creator.displayName} (sample)` : creator.displayName;
}

export function isSampleCreator(username: string) {
  return samples.has(username);
}
