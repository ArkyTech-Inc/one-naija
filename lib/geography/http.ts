const GEOGRAPHY_CACHE_CONTROL =
  "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

export function geographySuccess<T>(
  data: T,
  { cacheable = true }: { cacheable?: boolean } = {},
): Response {
  return Response.json(
    { data },
    {
      headers: {
        "Cache-Control": cacheable ? GEOGRAPHY_CACHE_CONTROL : "no-store",
      },
    },
  );
}

export function geographyError(message: string, status: 400 | 503): Response {
  return Response.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export function isValidStateId(
  value: string | null | undefined,
): value is string {
  return value !== null
    && value !== undefined
    && /^[a-z0-9-]{1,100}$/.test(value);
}
