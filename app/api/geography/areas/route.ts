import {
  geographyError,
  geographySuccess,
  isValidStateId,
} from "@/lib/geography/http";
import { serverGeographyProvider } from "@/lib/geography/server-provider";

export async function GET(request: Request) {
  const stateId = new URL(request.url).searchParams.get("stateId")?.trim();
  if (!isValidStateId(stateId)) {
    return geographyError("A valid State or FCT identifier is required.", 400);
  }

  try {
    const data = await serverGeographyProvider.getLgasByStateId(stateId);
    return geographySuccess(data, { cacheable: data.length > 0 });
  } catch (error) {
    console.error("Geography areas API failed.", error);
    return geographyError("Geography data is temporarily unavailable.", 503);
  }
}
