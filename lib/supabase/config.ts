export type SupabaseConnectionConfig = {
  url: string;
  publishableKey: string;
};

export function getSupabaseConnectionConfig(): SupabaseConnectionConfig | null {
  const url = process.env.SUPABASE_URL?.trim();
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url && !publishableKey) {
    return null;
  }

  if (!url || !publishableKey) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must both be configured.",
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("SUPABASE_URL must be a valid absolute URL.");
  }

  if (
    (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:")
    || parsedUrl.username
    || parsedUrl.password
  ) {
    throw new Error("SUPABASE_URL must be an HTTP(S) URL without credentials.");
  }

  return {
    url: parsedUrl.toString().replace(/\/+$/, ""),
    publishableKey,
  };
}

export function requireSupabaseConnectionConfig(): SupabaseConnectionConfig {
  const config = getSupabaseConnectionConfig();
  if (!config) {
    throw new Error(
      "Supabase Auth is unavailable until SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY are configured.",
    );
  }

  return config;
}

export function getApplicationOrigin(): string {
  const configuredOrigin = process.env.APP_URL?.trim();
  const origin =
    configuredOrigin
    || (process.env.NODE_ENV === "production"
      ? ""
      : "http://localhost:3000");

  if (!origin) {
    throw new Error("APP_URL must be configured in production.");
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    throw new Error("APP_URL must be a valid absolute URL.");
  }

  const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
  const isLocalHttp =
    parsedOrigin.protocol === "http:"
    && localHosts.has(parsedOrigin.hostname);

  if (
    (parsedOrigin.protocol !== "https:" && !isLocalHttp)
    || parsedOrigin.username
    || parsedOrigin.password
    || parsedOrigin.pathname !== "/"
    || parsedOrigin.search
    || parsedOrigin.hash
  ) {
    throw new Error(
      "APP_URL must be an HTTPS origin (HTTP is allowed for localhost only).",
    );
  }

  return parsedOrigin.origin;
}
