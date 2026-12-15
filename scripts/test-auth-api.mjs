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

async function createTestUser(label, declaredAreaSourceKey) {
  const { data, error } = await localClient.auth.signUp({
    email: `auth-profile-${label}-${randomUUID()}@example.invalid`,
    password: randomBytes(32).toString("base64url"),
    options: {
      data: {
        full_name: `Auth API Test ${label}`,
        declared_area_source_key: declaredAreaSourceKey,
      },
    },
  });

  assert.equal(error, null, "A synthetic local test identity must be created.");
  assert.ok(data.user?.id, "The synthetic identity must have an Auth user ID.");
  assert.ok(
    data.session?.access_token,
    "Local email confirmation must be disabled so tests can obtain a session.",
  );

  return {
    userId: data.user.id,
    token: data.session.access_token,
  };
}

const areasResponse = await request(
  "administrative_areas?select=id,source_key,area_type&is_active=eq.true&area_type=in.%28lga%2Carea_council%29&order=source_key.asc",
);
assert.equal(areasResponse.status, 200);
const areas = await areasResponse.json();
const lga = areas.find((area) => area.area_type === "lga");
const areaCouncil = areas.find((area) => area.area_type === "area_council");
assert.ok(lga, "A seeded LGA is required for the claim test.");
assert.ok(areaCouncil, "A seeded Area Council is required for the claim test.");

const userA = await createTestUser("owner", lga.source_key);
const userB = await createTestUser("other", lga.source_key);

const anonymousProfile = await request(
  "profiles?select=user_id&limit=1",
);
assert.ok(
  anonymousProfile.status === 401 || anonymousProfile.status === 403,
  "Anonymous profile reads must be denied.",
);

const anonymousClaims = await request(
  "declared_geography_claims?select=user_id&limit=1",
);
assert.ok(
  anonymousClaims.status === 401 || anonymousClaims.status === 403,
  "Anonymous declared-claim reads must be denied.",
);

const ownProfileResponse = await request(
  `profiles?select=user_id,full_name,verified_area_id,verified_area_type,area_verified_at&user_id=eq.${userA.userId}`,
  { token: userA.token },
);
assert.equal(ownProfileResponse.status, 200);
const ownProfiles = await ownProfileResponse.json();
assert.equal(ownProfiles.length, 1, "An authenticated owner can read their profile.");
assert.equal(ownProfiles[0].user_id, userA.userId);
assert.equal(ownProfiles[0].full_name, "Auth API Test owner");
assert.equal(ownProfiles[0].verified_area_id, null);
assert.equal(ownProfiles[0].verified_area_type, null);
assert.equal(ownProfiles[0].area_verified_at, null);

const ownClaimResponse = await request(
  `declared_geography_claims?select=user_id,declared_area_id,declared_area_type&user_id=eq.${userA.userId}`,
  { token: userA.token },
);
assert.equal(ownClaimResponse.status, 200);
const ownClaims = await ownClaimResponse.json();
assert.equal(ownClaims.length, 1, "Sign-up should persist one declared claim.");
assert.equal(ownClaims[0].user_id, userA.userId);
assert.equal(ownClaims[0].declared_area_type, "lga");

for (const table of ["profiles", "declared_geography_claims"]) {
  const crossUserResponse = await request(
    `${table}?select=user_id&user_id=eq.${userA.userId}`,
    { token: userB.token },
  );
  assert.equal(crossUserResponse.status, 200);
  assert.deepEqual(
    await crossUserResponse.json(),
    [],
    `A different authenticated user cannot read ${table}.`,
  );
}

const deniedProfileInsert = await request("profiles", {
  token: userA.token,
  method: "POST",
  body: { user_id: userA.userId, full_name: "Forged profile" },
});
assert.ok(
  deniedProfileInsert.status === 401 || deniedProfileInsert.status === 403,
  "Authenticated users cannot insert profiles.",
);

const deniedVerifiedAreaUpdate = await request(
  `profiles?user_id=eq.${userA.userId}`,
  {
    token: userA.token,
    method: "PATCH",
    body: {
      verified_area_id: lga.id,
      verified_area_type: "lga",
      area_verified_at: new Date().toISOString(),
    },
  },
);
assert.ok(
  deniedVerifiedAreaUpdate.status === 401
    || deniedVerifiedAreaUpdate.status === 403,
  "Authenticated users cannot assign their own verified area.",
);

const deniedForgedClaim = await request("declared_geography_claims", {
  token: userA.token,
  method: "POST",
  body: {
    user_id: userB.userId,
    declared_area_id: lga.id,
    declared_area_type: "lga",
  },
});
assert.ok(
  deniedForgedClaim.status === 401 || deniedForgedClaim.status === 403,
  "Authenticated users cannot create a declared claim for another user.",
);

const ownerClaimUpdate = await request(
  `declared_geography_claims?user_id=eq.${userA.userId}`,
  {
    token: userA.token,
    method: "PATCH",
    body: {
      declared_area_id: areaCouncil.id,
      declared_area_type: "area_council",
    },
    preferRepresentation: true,
  },
);
assert.equal(ownerClaimUpdate.status, 200);
const updatedClaims = await ownerClaimUpdate.json();
assert.equal(updatedClaims.length, 1);
assert.equal(updatedClaims[0].declared_area_type, "area_council");

console.log(
  "Auth API authorization passed: owner profile/claim reads, cross-user denials, protected verified-area fields, and owner claim updates were checked against local Supabase.",
);
