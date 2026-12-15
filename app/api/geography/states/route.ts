import { connection } from "next/server";
import {
  geographyError,
  geographySuccess,
} from "@/lib/geography/http";
import { serverGeographyProvider } from "@/lib/geography/server-provider";

export async function GET() {
  await connection();

  try {
    const data = await serverGeographyProvider.getStates();
    return geographySuccess(data);
  } catch (error) {
    console.error("Geography states API failed.", error);
    return geographyError("Geography data is temporarily unavailable.", 503);
  }
}
