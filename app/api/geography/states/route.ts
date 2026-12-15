import { connection } from "next/server";
import { serverGeographyProvider } from "@/lib/geography/server-provider";

export async function GET() {
  await connection();

  try {
    const data = await serverGeographyProvider.getStates();
    return Response.json({ data });
  } catch (error) {
    console.error("Geography states API failed.", error);
    return Response.json(
      { error: "Geography data is temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
