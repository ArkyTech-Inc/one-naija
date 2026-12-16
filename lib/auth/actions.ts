"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { AuthActionState } from "@/lib/auth/action-state";
import {
  getAuthenticatedUser,
} from "@/lib/auth/dal";
import { isDemoModeEnabled } from "@/lib/demo/config";
import { serverGeographyProvider } from "@/lib/geography/server-provider";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  getApplicationOrigin,
} from "@/lib/supabase/config";

const sourceKeySchema = z.string().regex(/^[a-z0-9-]{1,100}$/);

const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  stateId: sourceKeySchema,
  areaId: sourceKeySchema,
});

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

const areaClaimSchema = z.object({
  stateId: sourceKeySchema,
  areaId: sourceKeySchema,
});

function validationState(
  fieldErrors: AuthActionState["fieldErrors"],
): AuthActionState {
  return {
    status: "error",
    message: "Review the highlighted fields and try again.",
    fieldErrors,
  };
}

function logFailure(label: string, error: unknown) {
  console.error(label, {
    name: error instanceof Error ? error.name : "UnknownError",
  });
}

async function findSelectedArea(stateId: string, areaId: string) {
  const areas = await serverGeographyProvider.getLgasByStateId(stateId);
  return areas.find((area) => area.id === areaId) ?? null;
}

export async function signUpAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    stateId: formData.get("stateId"),
    areaId: formData.get("areaId"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return validationState({
      fullName: errors.fullName?.[0],
      email: errors.email?.[0],
      password: errors.password?.[0],
      stateId: errors.stateId?.[0] ?? "Select a State or the FCT.",
      areaId: errors.areaId?.[0] ?? "Select an LGA or Area Council.",
    });
  }

  let selectedArea;
  try {
    selectedArea = await findSelectedArea(
      parsed.data.stateId,
      parsed.data.areaId,
    );
  } catch (error) {
    logFailure("Could not validate declared geography during sign-up.", error);
    return {
      status: "error",
      message: "Location options are temporarily unavailable. Try again later.",
    };
  }

  if (!selectedArea) {
    return validationState({
      areaId: "Select a valid LGA or Area Council for the chosen State / FCT.",
    });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: new URL(
          "/auth/callback",
          getApplicationOrigin(),
        ).toString(),
        data: {
          full_name: parsed.data.fullName,
          declared_area_source_key: selectedArea.id,
        },
      },
    });

    if (error) {
      logFailure("Supabase sign-up was rejected.", error);
      return {
        status: "error",
        message: "Account creation is temporarily unavailable. Check your details and try again.",
      };
    }

    if (data.session) {
      const { error: signOutError } = await supabase.auth.signOut({
        scope: "local",
      });
      if (signOutError) {
        logFailure("Could not clear an unconfirmed sign-up session.", signOutError);
      }

      return {
        status: "error",
        message:
          "Email confirmation is not enabled for this Supabase project. Enable it before creating accounts.",
      };
    }

    return {
      status: "success",
      message: isDemoModeEnabled()
        ? "If the address can be registered, a confirmation email will be sent. Confirm it to enter the clearly labeled demo; this does not verify identity."
        : "If the address can be registered, a confirmation email will be sent. Confirm it before signing in. Feed and reporting access remain unavailable.",
    };
  } catch (error) {
    logFailure("Supabase sign-up request failed.", error);
    return {
      status: "error",
      message: "Account creation is temporarily unavailable. Try again later.",
    };
  }
}

export async function signInAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return validationState({
      email: errors.email?.[0],
      password: errors.password?.[0],
    });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword(parsed.data);

    if (error) {
      logFailure("Supabase sign-in was rejected.", error);
      return {
        status: "error",
        message: "Sign-in failed. Check your email and password, and confirm your email address.",
      };
    }
  } catch (error) {
    logFailure("Supabase sign-in request failed.", error);
    return {
      status: "error",
      message: "Sign-in is temporarily unavailable. Try again later.",
    };
  }

  redirect(isDemoModeEnabled() ? "/app/feed" : "/onboarding/status");
}

export async function saveDeclaredAreaAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = areaClaimSchema.safeParse({
    stateId: formData.get("stateId"),
    areaId: formData.get("areaId"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return validationState({
      stateId: errors.stateId?.[0] ?? "Select a State or the FCT.",
      areaId: errors.areaId?.[0] ?? "Select an LGA or Area Council.",
    });
  }

  try {
    const supabase = await createSupabaseServerClient();
    const user = await getAuthenticatedUser(supabase);
    if (!user) {
      return {
        status: "error",
        message: "Sign in again before changing your declared location.",
      };
    }

    const area = await findSelectedArea(
      parsed.data.stateId,
      parsed.data.areaId,
    );
    if (!area || (area.kind !== "lga" && area.kind !== "area_council")) {
      return validationState({
        areaId: "Select a valid LGA or Area Council for the chosen State / FCT.",
      });
    }

    const { data: databaseArea, error: areaError } = await supabase
      .from("administrative_areas")
      .select("id,area_type")
      .eq("source_key", area.id)
      .eq("is_active", true)
      .maybeSingle();

    if (areaError || !databaseArea || databaseArea.area_type !== area.kind) {
      throw new Error("The selected reference area could not be resolved.");
    }

    const { error } = await supabase
      .from("declared_geography_claims")
      .upsert(
        {
          user_id: user.id,
          declared_area_id: databaseArea.id,
          declared_area_type: databaseArea.area_type,
        },
        { onConflict: "user_id" },
      );

    if (error) {
      throw new Error("The declared location could not be saved.");
    }

    revalidatePath("/app/profile");
    return {
      status: "success",
      message:
        "Your declared location was updated. It is an unverified claim and does not grant feed or reporting access.",
    };
  } catch (error) {
    logFailure("Could not update declared geography.", error);
    return {
      status: "error",
      message: "Your declared location could not be updated. Try again later.",
    };
  }
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    throw new Error("Sign-out failed. Try again.");
  }

  redirect("/auth/sign-in");
}
