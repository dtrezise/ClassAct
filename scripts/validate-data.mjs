import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const matters = JSON.parse(await readFile(new URL("data/matters.json", root), "utf8"));
const vocabularies = JSON.parse(await readFile(new URL("data/vocabularies.json", root), "utf8"));
const fixture = JSON.parse(await readFile(new URL("fixtures/private/intake.fixture.json", root), "utf8"));

assert.ok(Array.isArray(matters) && matters.length >= 2, "at least two demonstration matters are required");
assert.equal(new Set(matters.map((matter) => matter.id)).size, matters.length, "matter IDs must be unique");
assert.equal(new Set(matters.map((matter) => matter.slug)).size, matters.length, "matter slugs must be unique");
assert.ok(vocabularies.projectStatus.includes("WORKING"), "WORKING must remain a controlled project status");
assert.deepEqual(
  vocabularies.actType,
  ["follow", "share", "inform", "seek_review", "stand", "support"],
  "the six public Acts must remain controlled and ordered",
);

for (const matter of matters) {
  assert.match(matter.id, /^CA-MAT-\d{4,}$/);
  assert.match(matter.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(matter.summary.length >= 40);
  assert.ok(matter.participation.toLowerCase().includes("no act"), `${matter.id} must expose no available Act`);
  assert.match(matter.fundingStatus, /No campaign/);
  assert.match(matter.reviewedBy, /not counsel/);
  assert.ok(Array.isArray(matter.defenses) && matter.defenses.length > 0);
  assert.ok(Array.isArray(matter.revisions) && matter.revisions.length > 0);
  assert.ok(Array.isArray(matter.sources) && matter.sources.length > 0);
  for (const source of matter.sources) {
    assert.match(source.url, /^https:\/\//);
    assert.match(source.retrieved, /^\d{4}-\d{2}-\d{2}$/);
  }
}

const publicJson = JSON.stringify(matters).toLowerCase();
for (const forbidden of ["potentialparticipants", "conflictcheck", "homeaddress", "privilegedmaterial", "immigrationstatus"]) {
  assert.ok(!publicJson.includes(forbidden), `public matter export contains forbidden field: ${forbidden}`);
}

assert.equal(fixture._fixture, "SYNTHETIC_ONLY_NO_PERSONAL_DATA");
assert.equal(fixture.publicExportAllowed, false);
assert.equal(fixture.privacyClass, "confidential");

console.log(`Validated ${matters.length} public matters, controlled vocabularies, and the synthetic intake envelope.`);
