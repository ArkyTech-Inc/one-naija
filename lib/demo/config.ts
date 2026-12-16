import "server-only";

import { getApplicationOrigin } from "@/lib/supabase/config";
import { isLocalDemoAllowed } from "@/lib/demo/gate.mjs";

export function isDemoModeEnabled(): boolean {
  if (
    process.env.ONE_NAIJA_DEMO_MODE !== "true"
    || process.env.NODE_ENV !== "development"
  ) {
    return false;
  }
  return isLocalDemoAllowed(
    process.env.ONE_NAIJA_DEMO_MODE,
    process.env.NODE_ENV,
    getApplicationOrigin(),
  );
}
