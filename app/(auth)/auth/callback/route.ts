import { NextResponse, type NextRequest } from "next/server";
import { isDemoModeEnabled } from "@/lib/demo/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function noStoreRedirect(url: URL) {
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (!code) {
    return noStoreRedirect(
      new URL("/auth/sign-in?error=confirmation", requestUrl.origin),
    );
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return noStoreRedirect(
        new URL("/auth/sign-in?error=confirmation", requestUrl.origin),
      );
    }

    return noStoreRedirect(
      new URL(
        isDemoModeEnabled() ? "/app/feed" : "/onboarding/status",
        requestUrl.origin,
      ),
    );
  } catch (error) {
    console.error("Email confirmation callback failed.", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return noStoreRedirect(
      new URL("/auth/sign-in?error=confirmation", requestUrl.origin),
    );
  }
}
