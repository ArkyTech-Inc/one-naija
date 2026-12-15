import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { GeographyDatabase } from "./database.types";
import { localGeographyProvider, type GeographyProvider } from "./provider";
import { getSupabaseConnectionConfig } from "@/lib/supabase/config";
import type {
  AdministrativeAreaOption,
  StateOption,
} from "./reference-data";

function createGeographyClient() {
  const config = getSupabaseConnectionConfig();
  if (!config) return null;

  return createClient<GeographyDatabase>(config.url, config.publishableKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
}

async function getServerGeographyStates(): Promise<readonly StateOption[]> {
  const supabase = createGeographyClient();
  if (!supabase) {
    return localGeographyProvider.getStates();
  }

  const { data, error } = await supabase
    .from("administrative_areas")
    .select("source_key,name,catalogue_code,area_type")
    .in("area_type", ["state", "fct"])
    .eq("is_active", true)
    .order("name");

  if (error) {
    throw new Error(`Could not read geography jurisdictions: ${error.message}`);
  }

  return data.map((row) => {
    if (
      (row.area_type !== "state" && row.area_type !== "fct")
      || row.catalogue_code === null
    ) {
      throw new Error("A geography jurisdiction has an invalid database shape.");
    }

    return {
      id: row.source_key,
      name: row.name,
      code: row.catalogue_code,
      kind: row.area_type,
    };
  });
}

async function getServerGeographyAreas(
  stateId: string,
): Promise<readonly AdministrativeAreaOption[]> {
  const supabase = createGeographyClient();
  if (!supabase) {
    return localGeographyProvider.getLgasByStateId(stateId);
  }

  const { data: parent, error: parentError } = await supabase
    .from("administrative_areas")
    .select("id,area_type")
    .eq("source_key", stateId)
    .eq("is_active", true)
    .in("area_type", ["state", "fct"])
    .maybeSingle();

  if (parentError) {
    throw new Error(`Could not resolve the selected jurisdiction: ${parentError.message}`);
  }
  if (!parent) {
    return [];
  }

  const { data: memberships, error: membershipError } = await supabase
    .from("administrative_area_memberships")
    .select("child_area_id")
    .eq("parent_area_id", parent.id);

  if (membershipError) {
    throw new Error(`Could not read local-area memberships: ${membershipError.message}`);
  }
  if (memberships.length === 0) {
    return [];
  }

  const { data: areas, error: areaError } = await supabase
    .from("administrative_areas")
    .select("source_key,name,area_type")
    .in("id", memberships.map((membership) => membership.child_area_id))
    .eq("is_active", true)
    .in("area_type", ["lga", "area_council"])
    .order("name");

  if (areaError) {
    throw new Error(`Could not read local administrative areas: ${areaError.message}`);
  }

  return areas.map((area) => {
    if (area.area_type !== "lga" && area.area_type !== "area_council") {
      throw new Error("A local administrative area has an invalid database type.");
    }

    return {
      id: area.source_key,
      stateId,
      name: area.name,
      kind: area.area_type,
    };
  });
}

export const serverGeographyProvider: GeographyProvider = {
  getStates: getServerGeographyStates,
  getLgasByStateId: getServerGeographyAreas,
};
