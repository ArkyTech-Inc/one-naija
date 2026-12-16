import "server-only";

import { redirect } from "next/navigation";
import { isDemoModeEnabled } from "@/lib/demo/config";
import type { DatabaseAreaType } from "@/lib/geography/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AuthenticatedUser = {
  id: string;
  email: string | null;
};

export type OwnProfileOverview = {
  user: AuthenticatedUser;
  fullName: string | null;
  verifiedAreaId: string | null;
  verifiedAreaType: DatabaseAreaType | null;
  areaVerifiedAt: string | null;
  declaredArea: {
    sourceKey: string;
    name: string;
    type: "lga" | "area_council";
    jurisdiction: {
      sourceKey: string;
      name: string;
      type: "state" | "fct";
    };
  } | null;
};

export async function getAuthenticatedUser(
  supabase?: Awaited<ReturnType<typeof createSupabaseServerClient>>,
): Promise<AuthenticatedUser | null> {
  const client = supabase ?? await createSupabaseServerClient();
  const { data, error } = await client.auth.getClaims();

  if (error?.name === "AuthSessionMissingError") {
    return null;
  }
  if (error || !data) {
    throw new Error("The authenticated session could not be verified.");
  }

  const subject = data.claims?.sub;
  if (typeof subject !== "string" || subject.length === 0) {
    return null;
  }

  const email = data.claims.email;
  return {
    id: subject,
    email: typeof email === "string" ? email : null,
  };
}

export async function requireAuthenticatedUser(): Promise<AuthenticatedUser> {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/auth/sign-in");
  }

  return user;
}

export async function requireCitizenEligibility(): Promise<never> {
  await requireAuthenticatedUser();
  redirect("/onboarding/status");
}

export async function requireDemoAccess(): Promise<OwnProfileOverview> {
  await requireAuthenticatedUser();
  if (!isDemoModeEnabled()) {
    redirect("/onboarding/status");
  }

  return getOwnProfileOverview();
}

export async function getOwnProfileOverview(): Promise<OwnProfileOverview> {
  const supabase = await createSupabaseServerClient();
  const user = await getAuthenticatedUser(supabase);
  if (!user) {
    redirect("/auth/sign-in");
  }

  const [profileResult, claimResult] = await Promise.all([
    supabase
      .from("profiles")
      .select(
        "user_id,full_name,verified_area_id,verified_area_type,area_verified_at",
      )
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("declared_geography_claims")
      .select("declared_area_id,declared_area_type")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  if (profileResult.error || !profileResult.data) {
    throw new Error("Your account profile could not be loaded.");
  }
  if (claimResult.error) {
    throw new Error("Your declared location could not be loaded.");
  }

  let declaredArea: OwnProfileOverview["declaredArea"] = null;
  if (claimResult.data) {
    const { data: area, error: areaError } = await supabase
      .from("administrative_areas")
      .select("source_key,name,area_type")
      .eq("id", claimResult.data.declared_area_id)
      .eq("is_active", true)
      .maybeSingle();

    if (
      areaError
      || !area
      || (area.area_type !== "lga" && area.area_type !== "area_council")
      || claimResult.data.declared_area_type !== area.area_type
    ) {
      throw new Error("Your declared location could not be resolved.");
    }

    const { data: membership, error: membershipError } = await supabase
      .from("administrative_area_memberships")
      .select("parent_area_id,parent_area_type")
      .eq("child_area_id", claimResult.data.declared_area_id)
      .maybeSingle();

    if (
      membershipError
      || !membership
      || (area.area_type === "lga" && membership.parent_area_type !== "state")
      || (
        area.area_type === "area_council"
        && membership.parent_area_type !== "fct"
      )
    ) {
      throw new Error("Your declared jurisdiction could not be resolved.");
    }

    const { data: jurisdiction, error: jurisdictionError } = await supabase
      .from("administrative_areas")
      .select("source_key,name,area_type")
      .eq("id", membership.parent_area_id)
      .eq("is_active", true)
      .maybeSingle();

    if (
      jurisdictionError
      || !jurisdiction
      || jurisdiction.area_type !== membership.parent_area_type
      || (jurisdiction.area_type !== "state" && jurisdiction.area_type !== "fct")
    ) {
      throw new Error("Your declared jurisdiction could not be resolved.");
    }

    declaredArea = {
      sourceKey: area.source_key,
      name: area.name,
      type: area.area_type,
      jurisdiction: {
        sourceKey: jurisdiction.source_key,
        name: jurisdiction.name,
        type: jurisdiction.area_type,
      },
    };
  }

  return {
    user,
    fullName: profileResult.data.full_name,
    verifiedAreaId: profileResult.data.verified_area_id,
    verifiedAreaType: profileResult.data.verified_area_type,
    areaVerifiedAt: profileResult.data.area_verified_at,
    declaredArea,
  };
}
