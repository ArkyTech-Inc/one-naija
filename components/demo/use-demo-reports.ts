"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import {
  addDemoReport,
  advanceDemoReport,
  clearDemoReports,
  getDemoReportSnapshot,
  parseDemoReportSnapshot,
} from "@/lib/demo/report-store.mjs";
import type { DemoReport } from "@/lib/demo/report-store.mjs";

const demoStorageEvent = "one-naija:demo-reports-change";

function subscribeToDemoReports(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(demoStorageEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(demoStorageEvent, callback);
  };
}

function notifyDemoReportsChanged() {
  window.dispatchEvent(new Event(demoStorageEvent));
}

export function useDemoReports(userId: string) {
  const [operationError, setOperationError] = useState<string | null>(null);
  const snapshot = useSyncExternalStore(
    subscribeToDemoReports,
    () => getDemoReportSnapshot(window.localStorage, userId),
    () => null,
  );
  const ready = snapshot !== null;
  let reports: DemoReport[] = [];
  let error = operationError;
  if (ready) {
    try {
      reports = parseDemoReportSnapshot(snapshot);
    } catch (loadError) {
      error =
        loadError instanceof Error
          ? loadError.message
          : "Demo reports could not be loaded.";
    }
  }

  const add = useCallback((report: DemoReport) => {
    try {
      addDemoReport(window.localStorage, userId, report);
      setOperationError(null);
      notifyDemoReportsChanged();
      return true;
    } catch (saveError) {
      setOperationError(
        saveError instanceof Error
          ? saveError.message
          : "The demo report could not be saved.",
      );
      return false;
    }
  }, [userId]);

  const advance = useCallback((reportId: string) => {
    try {
      advanceDemoReport(window.localStorage, userId, reportId);
      setOperationError(null);
      notifyDemoReportsChanged();
      return true;
    } catch (updateError) {
      setOperationError(
        updateError instanceof Error
          ? updateError.message
          : "The demo status could not be updated.",
      );
      return false;
    }
  }, [userId]);

  const reset = useCallback(() => {
    try {
      clearDemoReports(window.localStorage, userId);
      setOperationError(null);
      notifyDemoReportsChanged();
    } catch (resetError) {
      setOperationError(
        resetError instanceof Error
          ? resetError.message
          : "Demo data could not be cleared.",
      );
    }
  }, [userId]);

  return { reports, ready, error, add, advance, reset };
}
