import { z } from "zod";

const categories = [
  "roads",
  "water",
  "waste",
  "electricity",
  "public-safety",
  "other",
];

const statuses = [
  "submitted",
  "acknowledged",
  "under_review",
  "action_in_progress",
  "resolved",
];

const demoReportSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(5).max(100),
  description: z.string().min(10).max(1200),
  category: z.enum(categories),
  stateName: z.string().min(1).max(80),
  areaName: z.string().min(1).max(100),
  createdAt: z.string().datetime(),
  status: z.enum(statuses),
  history: z.array(
    z.object({
      status: z.enum(statuses),
      createdAt: z.string().datetime(),
      description: z.string().min(1).max(240),
    }),
  ).min(1).max(20),
}).superRefine((report, context) => {
  if (report.history[report.history.length - 1].status !== report.status) {
    context.addIssue({
      code: "custom",
      path: ["history"],
      message: "The latest demo history status must match the report status.",
    });
  }
});

const demoReportsSchema = z.array(demoReportSchema).max(500).superRefine(
  (reports, context) => {
    const ids = new Set();
    reports.forEach((report, index) => {
      if (ids.has(report.id)) {
        context.addIssue({
          code: "custom",
          path: [index, "id"],
          message: "Demo report IDs must be unique.",
        });
      }
      ids.add(report.id);
    });
  },
);

const reportKeyPrefix = "one-naija:demo-reports:";
const storageUnavailable = "__ONE_NAIJA_DEMO_STORAGE_UNAVAILABLE__";
const nextStatus = {
  submitted: "acknowledged",
  acknowledged: "under_review",
  under_review: "action_in_progress",
  action_in_progress: "resolved",
};

/**
 * @typedef {{
 *   id: string;
 *   title: string;
 *   description: string;
 *   category: "roads" | "water" | "waste" | "electricity" | "public-safety" | "other";
 *   stateName: string;
 *   areaName: string;
 *   createdAt: string;
 *   status: "submitted" | "acknowledged" | "under_review" | "action_in_progress" | "resolved";
 *   history: Array<{
 *     status: "submitted" | "acknowledged" | "under_review" | "action_in_progress" | "resolved";
 *     createdAt: string;
 *     description: string;
 *   }>;
 * }} DemoReport
 */

/**
 * @typedef {{
 *   getItem: (key: string) => string | null;
 *   setItem: (key: string, value: string) => void;
 *   removeItem: (key: string) => void;
 * }} DemoStorage
 */

function getStorageKey(userId) {
  if (typeof userId !== "string" || userId.length === 0) {
    throw new Error("A signed-in demo account is required.");
  }
  return `${reportKeyPrefix}${userId}`;
}

/**
 * @param {DemoStorage} storage
 * @param {string} userId
 * @returns {DemoReport[]}
 */
export function loadDemoReports(storage, userId) {
  return parseDemoReportSnapshot(storage.getItem(getStorageKey(userId)));
}

/**
 * @param {string | null} raw
 * @returns {DemoReport[]}
 */
export function parseDemoReportSnapshot(raw) {
  if (raw === storageUnavailable) {
    throw new Error("Browser storage is unavailable for demo reports.");
  }
  if (raw === null) {
    return [];
  }

  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    throw new Error("Saved demo reports are unreadable. Reset demo data to continue.");
  }

  const parsed = demoReportsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Saved demo reports are invalid. Reset demo data to continue.");
  }

  return parsed.data;
}

/**
 * @param {DemoStorage} storage
 * @param {string} userId
 * @returns {string}
 */
export function getDemoReportSnapshot(storage, userId) {
  const key = getStorageKey(userId);
  try {
    return storage.getItem(key) ?? "[]";
  } catch {
    return storageUnavailable;
  }
}

/**
 * @param {DemoStorage} storage
 * @param {string} userId
 * @param {DemoReport} report
 * @returns {DemoReport[]}
 */
export function addDemoReport(storage, userId, report) {
  const parsedReport = demoReportSchema.safeParse(report);
  if (!parsedReport.success) {
    throw new Error("The demo report is invalid.");
  }

  const reports = loadDemoReports(storage, userId);
  if (reports.some((existing) => existing.id === parsedReport.data.id)) {
    throw new Error("That demo report already exists.");
  }

  const updated = [parsedReport.data, ...reports];
  storage.setItem(getStorageKey(userId), JSON.stringify(updated));
  return updated;
}

/**
 * @param {DemoStorage} storage
 * @param {string} userId
 * @param {string} reportId
 * @returns {DemoReport[]}
 */
export function advanceDemoReport(storage, userId, reportId) {
  const reports = loadDemoReports(storage, userId);
  const index = reports.findIndex((report) => report.id === reportId);
  if (index === -1) {
    throw new Error("The demo report could not be found.");
  }

  const report = reports[index];
  const status = nextStatus[report.status];
  if (!status) {
    throw new Error("This demo report has reached its final status.");
  }

  const createdAt = new Date().toISOString();
  const updatedReport = {
    ...report,
    status,
    history: [
      ...report.history,
      {
        status,
        createdAt,
        description: "Simulated demo update. No authority action has occurred.",
      },
    ],
  };
  const updated = reports.map((item, itemIndex) =>
    itemIndex === index ? updatedReport : item,
  );
  storage.setItem(getStorageKey(userId), JSON.stringify(updated));
  return updated;
}

/**
 * @param {DemoStorage} storage
 * @param {string} userId
 */
export function clearDemoReports(storage, userId) {
  storage.removeItem(getStorageKey(userId));
}
