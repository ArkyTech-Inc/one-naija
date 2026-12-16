import assert from "node:assert/strict";
import test from "node:test";
import { isLocalDemoAllowed } from "../lib/demo/gate.mjs";

test("demo requires the explicit development flag and localhost origin", () => {
  assert.equal(
    isLocalDemoAllowed("true", "development", "http://localhost:3000"),
    true,
  );
  assert.equal(
    isLocalDemoAllowed("true", "development", "http://127.0.0.1:3000"),
    true,
  );
  assert.equal(
    isLocalDemoAllowed("false", "development", "http://localhost:3000"),
    false,
  );
  assert.equal(
    isLocalDemoAllowed("true", "production", "http://localhost:3000"),
    false,
  );
  assert.equal(
    isLocalDemoAllowed("true", "development", "https://one-naija.example"),
    false,
  );
  assert.equal(
    isLocalDemoAllowed("true", "development", "http://192.168.1.10:3000"),
    false,
  );
});
