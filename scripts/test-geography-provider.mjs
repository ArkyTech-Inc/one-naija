import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../lib/geography/reference-data.ts", import.meta.url),
  "utf8",
);
const supabaseUrl = process.env.SUPABASE_URL;
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
const appUrl = process.env.ONE_NAIJA_URL ?? "http://localhost:3000";

assert.equal(
  Boolean(supabaseUrl),
  Boolean(publishableKey),
  "Set both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY, or leave both unset for the local fallback.",
);

if (supabaseUrl) {
  const supabaseHost = new URL(supabaseUrl).hostname;
  assert.ok(
    supabaseHost === "127.0.0.1" || supabaseHost === "localhost",
    "This provider compatibility test is restricted to a local Supabase instance.",
  );
}

const appHost = new URL(appUrl).hostname;
assert.ok(
  appHost === "127.0.0.1" || appHost === "localhost",
  "This provider compatibility test is restricted to a local application server.",
);

function readArray(name) {
  const expression = new RegExp(
    `export const ${name}:[^=]*=\\s*(\\[[\\s\\S]*?\\]);`,
  );
  const match = source.match(expression);
  assert.ok(match, `Could not find ${name} in the geography reference data.`);
  return JSON.parse(match[1]);
}

async function getData(path) {
  const response = await fetch(new URL(path, appUrl), {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  assert.equal(response.status, 200, `${path} should return HTTP 200.`);
  assert.equal(
    response.headers.get("cache-control"),
    "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    `${path} should use the approved public geography cache policy.`,
  );

  const body = await response.json();
  assert.ok(body && Array.isArray(body.data), `${path} should return a data array.`);
  return body.data;
}

const invalidAreaResponse = await fetch(
  new URL("/api/geography/areas?stateId=INVALID%2F", appUrl),
  { headers: { Accept: "application/json" }, cache: "no-store" },
);
assert.equal(
  invalidAreaResponse.status,
  400,
  "Malformed jurisdiction IDs should be rejected before provider access.",
);
assert.equal(
  invalidAreaResponse.headers.get("cache-control"),
  "no-store",
  "Malformed jurisdiction responses must not be cached.",
);

const unknownAreaResponse = await fetch(
  new URL("/api/geography/areas?stateId=ng-not-a-real-state", appUrl),
  { headers: { Accept: "application/json" }, cache: "no-store" },
);
assert.equal(unknownAreaResponse.status, 200);
assert.deepEqual((await unknownAreaResponse.json()).data, []);
assert.equal(
  unknownAreaResponse.headers.get("cache-control"),
  "no-store",
  "Empty results for unknown jurisdictions must not be cached.",
);

const expectedStates = readArray("NIGERIAN_STATES");
const expectedAreas = readArray("NIGERIAN_ADMINISTRATIVE_AREAS");
const actualStates = await getData("/api/geography/states");

assert.deepEqual(
  actualStates
    .map(({ id, name, code, kind }) => ({ id, name, code, kind }))
    .sort((a, b) => a.id.localeCompare(b.id)),
  expectedStates
    .map(({ id, name, code, kind }) => ({ id, name, code, kind }))
    .sort((a, b) => a.id.localeCompare(b.id)),
  "The route provider must preserve the state DTO and all original IDs.",
);

const actualAreas = (
  await Promise.all(
    expectedStates.map(async (state) => {
      const query = new URLSearchParams({ stateId: state.id });
      return getData(`/api/geography/areas?${query.toString()}`);
    }),
  )
).flat();

assert.deepEqual(
  actualAreas
    .map(({ id, stateId, name, kind }) => ({ id, stateId, name, kind }))
    .sort((a, b) => a.id.localeCompare(b.id)),
  [...expectedAreas]
    .map(({ id, stateId, name, kind }) => ({ id, stateId, name, kind }))
    .sort((a, b) => a.id.localeCompare(b.id)),
  "The route provider must preserve all original area DTOs, IDs and FCT classifications.",
);

console.log(
  `${supabaseUrl ? "Supabase" : "Local fallback"} geography provider compatibility passed: ${actualStates.length} jurisdictions and ${actualAreas.length} unchanged local-area DTOs.`,
);
