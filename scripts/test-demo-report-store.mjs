import assert from "node:assert/strict";
import test from "node:test";
import {
  addDemoReport,
  advanceDemoReport,
  clearDemoReports,
  getDemoReportSnapshot,
  loadDemoReports,
  parseDemoReportSnapshot,
} from "../lib/demo/report-store.mjs";

function createStorage() {
  const entries = new Map();
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
    removeItem: (key) => entries.delete(key),
  };
}

function createReport(id = "f2f4d0b1-7331-4f4b-8a30-d990db8fcb6f") {
  return {
    id,
    title: "Demo road repair example",
    description: "Fictional sample for demonstrating the report flow.",
    category: "roads",
    stateName: "Demo State",
    areaName: "Demo LGA",
    createdAt: "2026-12-15T10:00:00.000Z",
    status: "submitted",
    history: [
      {
        status: "submitted",
        createdAt: "2026-12-15T10:00:00.000Z",
        description: "Created in the local demo.",
      },
    ],
  };
}

test("demo reports round-trip in browser storage and remain account-scoped", () => {
  const storage = createStorage();
  assert.deepEqual(loadDemoReports(storage, "user-a"), []);

  addDemoReport(storage, "user-a", createReport());

  assert.equal(loadDemoReports(storage, "user-a").length, 1);
  assert.deepEqual(loadDemoReports(storage, "user-b"), []);
});

test("demo status advances append simulated history only for an existing report", () => {
  const storage = createStorage();
  const report = createReport();
  addDemoReport(storage, "user-a", report);

  const updated = advanceDemoReport(storage, "user-a", report.id);
  assert.equal(updated[0].status, "acknowledged");
  assert.equal(updated[0].history.length, 2);
  assert.match(updated[0].history[1].description, /Simulated demo update/);
  assert.throws(
    () => advanceDemoReport(storage, "user-a", "00000000-0000-4000-8000-000000000000"),
    /could not be found/,
  );
});

test("invalid or corrupted local data fails explicitly and can be cleared", () => {
  const storage = createStorage();
  storage.setItem("one-naija:demo-reports:user-a", "{");
  assert.throws(
    () => loadDemoReports(storage, "user-a"),
    /unreadable/,
  );

  clearDemoReports(storage, "user-a");
  assert.deepEqual(loadDemoReports(storage, "user-a"), []);
});

test("browser storage read failures are reported instead of appearing empty", () => {
  const storage = {
    getItem: () => {
      throw new Error("storage denied");
    },
    setItem: () => {},
    removeItem: () => {},
  };
  assert.throws(
    () => parseDemoReportSnapshot(getDemoReportSnapshot(storage, "user-a")),
    /Browser storage is unavailable/,
  );
});
