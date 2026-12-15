import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { GeographyDatabase } from "@/lib/geography/database.types";
import { requireSupabaseConnectionConfig } from "./config";

export async function createSupabaseServerClient() {
  const config = requireSupabaseConnectionConfig();
  const cookieStore = await cookies();

  return createServerClient<GeographyDatabase>(
    config.url,
    config.publishableKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        },
      },
    },
  );
}
