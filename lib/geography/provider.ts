import type { AdministrativeAreaOption, StateOption } from "./reference-data";
import {
  GEOGRAPHY_DATASET_VERSION,
  NIGERIAN_ADMINISTRATIVE_AREAS,
  NIGERIAN_STATES,
} from "./reference-data";

export type GeographyProvider = {
  getStates: () => Promise<readonly StateOption[]>;
  getLgasByStateId: (
    stateId: string,
  ) => Promise<readonly AdministrativeAreaOption[]>;
};

export const localGeographyProvider: GeographyProvider = {
  async getStates() {
    return NIGERIAN_STATES;
  },

  async getLgasByStateId(stateId: string) {
    return NIGERIAN_ADMINISTRATIVE_AREAS.filter(
      (area) => area.stateId === stateId,
    );
  },
};

export { GEOGRAPHY_DATASET_VERSION };
