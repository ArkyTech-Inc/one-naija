import type { GeographyProvider } from "./provider";
import type {
  AdministrativeAreaKind,
  AdministrativeAreaOption,
  GeographyKind,
  StateOption,
} from "./reference-data";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isGeographyKind(value: unknown): value is GeographyKind {
  return value === "state" || value === "fct";
}

function isAreaKind(value: unknown): value is AdministrativeAreaKind {
  return value === "lga" || value === "area_council";
}

function isStateOption(value: unknown): value is StateOption {
  return isRecord(value)
    && typeof value.id === "string"
    && typeof value.name === "string"
    && typeof value.code === "string"
    && isGeographyKind(value.kind);
}

function isAreaOption(value: unknown): value is AdministrativeAreaOption {
  return isRecord(value)
    && typeof value.id === "string"
    && typeof value.stateId === "string"
    && typeof value.name === "string"
    && isAreaKind(value.kind);
}

async function readData<T>(
  path: string,
  isExpectedData: (value: unknown) => value is T,
): Promise<T> {
  const response = await fetch(path, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Geography API request failed with status ${response.status}.`);
  }

  const body: unknown = await response.json();
  if (!isRecord(body) || !isExpectedData(body.data)) {
    throw new Error("Geography API returned an invalid response.");
  }

  return body.data;
}

function isStateArray(value: unknown): value is readonly StateOption[] {
  return Array.isArray(value) && value.every(isStateOption);
}

function isAreaArray(value: unknown): value is readonly AdministrativeAreaOption[] {
  return Array.isArray(value) && value.every(isAreaOption);
}

export const apiGeographyProvider: GeographyProvider = {
  getStates() {
    return readData("/api/geography/states", isStateArray);
  },

  getLgasByStateId(stateId) {
    const query = new URLSearchParams({ stateId });
    return readData(`/api/geography/areas?${query.toString()}`, isAreaArray);
  },
};
