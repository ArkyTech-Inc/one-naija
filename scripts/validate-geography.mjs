import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../lib/geography/reference-data.ts", import.meta.url),
  "utf8",
);
const baseline = JSON.parse(
  await readFile(new URL("./geography-baseline.json", import.meta.url), "utf8"),
);

function readArray(name) {
  const expression = new RegExp(
    `export const ${name}:[^=]*=\\s*(\\[[\\s\\S]*?\\]);`,
  );
  const match = source.match(expression);
  assert.ok(match, `Could not find ${name} in the geography reference data.`);
  return JSON.parse(match[1]);
}

const states = readArray("NIGERIAN_STATES");
const areas = readArray("NIGERIAN_ADMINISTRATIVE_AREAS");
const stateById = new Map(states.map((state) => [state.id, state]));
const fct = states.find((state) => state.kind === "fct");
const fctAreas = areas.filter((area) => area.kind === "area_council");
const fctCouncilNames = [
  "Abaji",
  "Abuja Municipal Area Council",
  "Bwari",
  "Gwagwalada",
  "Kuje",
  "Kwali",
];
const expectedSourceKeyDigest = baseline.sourceKeyDigest;

assert.equal(states.length, 37, "Expected 36 states and the FCT.");
assert.equal(states.filter((state) => state.kind === "state").length, 36);
assert.equal(states.filter((state) => state.kind === "fct").length, 1);
assert.equal(areas.length, 774, "Expected 768 state LGAs and six FCT councils.");
assert.equal(areas.filter((area) => area.kind === "lga").length, 768);
assert.equal(fctAreas.length, 6);
assert.ok(fct, "Expected one FCT jurisdiction.");
assert.deepEqual(
  fctAreas.map((area) => area.name).sort(),
  fctCouncilNames.sort(),
  "FCT Area Council names do not match the expected set.",
);

assert.equal(new Set(states.map((state) => state.id)).size, states.length);
assert.equal(new Set(states.map((state) => state.code)).size, states.length);
assert.equal(
  new Set(states.map((state) => state.name.trim().toLocaleLowerCase("en"))).size,
  states.length,
  "Jurisdiction names must be unique.",
);
assert.equal(new Set(areas.map((area) => area.id)).size, areas.length);
const catalogueIds = [...states, ...areas].map((record) => record.id);
assert.equal(
  new Set(catalogueIds).size,
  catalogueIds.length,
  "Jurisdiction and area IDs must be unique in the shared source-key namespace.",
);
const catalogueIdDigest = createHash("sha256")
  .update([...catalogueIds].sort().join("\n"))
  .digest("hex");
assert.equal(
  catalogueIdDigest,
  expectedSourceKeyDigest,
  "The catalog source-key set changed; review and explicitly update its baseline.",
);

const catalogueRecords = [
  ...states.map((state) => ({
    sourceKey: state.id,
    name: state.name,
    areaType: state.kind,
    catalogueCode: state.code,
    parentSourceKey: null,
  })),
  ...areas.map((area) => ({
    sourceKey: area.id,
    name: area.name,
    areaType: area.kind,
    catalogueCode: null,
    parentSourceKey: area.stateId,
  })),
];
const catalogueRecordDigest = createHash("sha256")
  .update(JSON.stringify(catalogueRecords))
  .digest("hex");
assert.equal(
  catalogueRecordDigest,
  baseline.catalogueRecordDigest,
  "The catalog names, types, codes, order or parent mappings changed; review the full-record baseline.",
);

const namesByState = new Set();
for (const area of areas) {
  const parent = stateById.get(area.stateId);
  assert.ok(parent, `Area ${area.id} refers to an unknown state.`);

  if (area.kind === "area_council") {
    assert.equal(parent.id, fct.id, `${area.name} must belong to the FCT.`);
  } else {
    assert.equal(area.kind, "lga", `Unexpected area type for ${area.id}.`);
    assert.equal(parent.kind, "state", `${area.name} must belong to a state.`);
  }

  const nameKey = `${area.stateId}:${area.name.trim().toLocaleLowerCase("en")}`;
  assert.ok(!namesByState.has(nameKey), `Duplicate area name: ${area.name}.`);
  namesByState.add(nameKey);
}

console.log(
  `Geography catalog valid: ${states.length} jurisdictions, ${areas.length} administrative areas (768 LGAs, 6 FCT Area Councils).`,
);
