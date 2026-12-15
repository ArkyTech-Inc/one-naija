import "server-only";

import { redirect } from "next/navigation";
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

    declaredArea = {
      sourceKey: area.source_key,
      name: area.name,
      type: area.area_type,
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
