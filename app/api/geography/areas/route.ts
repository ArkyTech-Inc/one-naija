import { serverGeographyProvider } from "@/lib/geography/server-provider";

export async function GET(request: Request) {
  const stateId = new URL(request.url).searchParams.get("stateId")?.trim();
  if (!stateId || stateId.length > 100) {
    return Response.json(
      { error: "A valid State or FCT identifier is required." },
      { status: 400 },
    );
  }

  try {
    const data = await serverGeographyProvider.getLgasByStateId(stateId);
    return Response.json({ data });
  } catch (error) {
    console.error("Geography areas API failed.", error);
    return Response.json(
      { error: "Geography data is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
