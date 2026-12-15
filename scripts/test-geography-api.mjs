import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

assert.ok(
  supabaseUrl && publishableKey,
  "Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in .env.local before running the API test.",
);

const parsedUrl = new URL(supabaseUrl);
assert.ok(
  parsedUrl.hostname === "127.0.0.1" || parsedUrl.hostname === "localhost",
  "This authorization test is restricted to a local Supabase instance.",
);

const apiBase = new URL("/rest/v1/", supabaseUrl);
const localClient = createClient(supabaseUrl, publishableKey, {
  auth: {
    autoRefreshToken: false,
    detectSessionInUrl: false,
    persistSession: false,
  },
});

async function request(
  path,
  { token = publishableKey, method = "GET", body, preferRepresentation = false } = {},
) {
  return fetch(new URL(path, apiBase), {
    method,
    headers: {
      apikey: publishableKey,
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(preferRepresentation ? { Prefer: "return=representation" } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}

const jurisdictionResponse = await request(
  "administrative_areas?select=source_key,name,area_type&area_type=in.%28state%2Cfct%29&order=source_key.asc",
);
assert.equal(jurisdictionResponse.status, 200, "Anonymous reference reads should succeed.");
const jurisdictions = await jurisdictionResponse.json();
assert.equal(jurisdictions.length, 37);
assert.equal(jurisdictions.filter((row) => row.area_type === "state").length, 36);
assert.equal(jurisdictions.filter((row) => row.area_type === "fct").length, 1);

const areasResponse = await request(
  "administrative_areas?select=source_key,name,area_type&order=source_key.asc",
);
assert.equal(areasResponse.status, 200, "Anonymous area reads should succeed.");
const areas = await areasResponse.json();
assert.equal(areas.length, 811);
assert.equal(new Set(areas.map((row) => row.source_key)).size, 811);
assert.equal(areas.filter((row) => row.area_type === "lga").length, 768);
assert.equal(areas.filter((row) => row.area_type === "area_council").length, 6);
assert.equal(
  areas.filter((row) => row.area_type === "ward" || row.area_type === "polling_unit").length,
  0,
);

const membershipsResponse = await request(
  "administrative_area_memberships?select=id,parent_area_id,parent_area_type,child_area_id,child_area_type&limit=1",
);
assert.equal(membershipsResponse.status, 200, "Anonymous membership reads should succeed.");
const sampleMemberships = await membershipsResponse.json();
assert.equal(sampleMemberships.length, 1, "Membership projection should be queryable.");

const allMembershipsResponse = await request(
  "administrative_area_memberships?select=parent_area_type,child_area_type",
);
assert.equal(allMembershipsResponse.status, 200, "Anonymous membership reads should succeed.");
const memberships = await allMembershipsResponse.json();
assert.equal(memberships.length, 774);
assert.equal(
  memberships.filter(
    (row) => row.parent_area_type === "state" && row.child_area_type === "lga",
  ).length,
  768,
);
assert.equal(
  memberships.filter(
    (row) => row.parent_area_type === "fct" && row.child_area_type === "area_council",
  ).length,
  6,
);

for (const table of ["reference_data_sources", "administrative_area_sources"]) {
  const response = await request(`${table}?select=*`);
  assert.ok(
    response.status === 401 || response.status === 403,
    `Anonymous reads from ${table} must be denied (received ${response.status}).`,
  );
}

const { data: signUpData, error: signUpError } = await localClient.auth.signUp({
  email: `geography-rls-${randomUUID()}@example.invalid`,
  password: randomBytes(32).toString("base64url"),
});
assert.equal(signUpError, null, "A synthetic local test identity must be created.");
assert.ok(
  signUpData.session?.access_token,
  "Local email confirmation must be disabled so the synthetic identity can obtain a session.",
);
const authenticatedToken = signUpData.session.access_token;

const authenticatedRead = await request(
  "administrative_areas?select=source_key&area_type=eq.fct",
  { token: authenticatedToken },
);
assert.equal(authenticatedRead.status, 200, "Authenticated reference reads should succeed.");
assert.equal((await authenticatedRead.json()).length, 1);

for (const table of ["reference_data_sources", "administrative_area_sources"]) {
  const response = await request(`${table}?select=*`, { token: authenticatedToken });
  assert.ok(
    response.status === 401 || response.status === 403,
    `Authenticated reads from ${table} must be denied (received ${response.status}).`,
  );
}

const deniedOperations = [
  [
    "administrative_areas",
    "source_key=eq.test-unauthorized-write",
    { source_key: "test-unauthorized-write", name: "Test", area_type: "state" },
    { name: "Unauthorized update" },
  ],
  [
    "administrative_area_memberships",
    "child_area_id=eq.00000000-0000-0000-0000-000000000002",
    {
      parent_area_id: "00000000-0000-0000-0000-000000000001",
      parent_area_type: "state",
      child_area_id: "00000000-0000-0000-0000-000000000002",
      child_area_type: "lga",
    },
    { child_area_type: "ward" },
  ],
  [
    "reference_data_sources",
    "source_key=eq.test-unauthorized-source",
    {
      source_key: "test-unauthorized-source",
      publisher: "Test",
      title: "Test",
      provenance_status: "reviewed",
      notes: "Test",
    },
    { notes: "Unauthorized update" },
  ],
  [
    "administrative_area_sources",
    "id=eq.00000000-0000-0000-0000-000000000002",
    {
      area_id: "00000000-0000-0000-0000-000000000001",
      source_id: "00000000-0000-0000-0000-000000000002",
      relationship: "test",
      notes: "Test",
    },
    { notes: "Unauthorized update" },
  ],
];

for (const [table, filter, insertBody, updateBody] of deniedOperations) {
  for (const [identity, token] of [
    ["anonymous", publishableKey],
    ["authenticated", authenticatedToken],
  ]) {
    const insertResponse = await request(table, {
      token,
      method: "POST",
      body: insertBody,
      preferRepresentation: true,
    });
    assert.ok(
      insertResponse.status === 401 || insertResponse.status === 403,
      `${identity} inserts to ${table} must be denied (received ${insertResponse.status}).`,
    );

    const updateResponse = await request(`${table}?${filter}`, {
      token,
      method: "PATCH",
      body: updateBody,
    });
    assert.ok(
      updateResponse.status === 401 || updateResponse.status === 403,
      `${identity} updates to ${table} must be denied (received ${updateResponse.status}).`,
    );

    const deleteResponse = await request(`${table}?${filter}`, {
      token,
      method: "DELETE",
    });
    assert.ok(
      deleteResponse.status === 401 || deleteResponse.status === 403,
      `${identity} deletes from ${table} must be denied (received ${deleteResponse.status}).`,
    );
  }
}

console.log(
  "Geography API authorization passed: anonymous/authenticated reads and denied writes verified against local Supabase.",
);
