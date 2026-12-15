"use client";

import { useEffect, useState } from "react";
import { SelectField } from "@/components/ui/select-field";
import { apiGeographyProvider } from "@/lib/geography/api-provider";
import type { GeographyProvider } from "@/lib/geography/provider";
import type {
  AdministrativeAreaOption,
  StateOption,
} from "@/lib/geography/reference-data";

type AreaSelectionFieldsProps = {
  provider?: GeographyProvider;
  stateError?: string;
  areaError?: string;
};

export function AreaSelectionFields({
  provider = apiGeographyProvider,
  stateError,
  areaError,
}: AreaSelectionFieldsProps) {
  const [states, setStates] = useState<readonly StateOption[]>([]);
  const [areas, setAreas] = useState<readonly AdministrativeAreaOption[]>([]);
  const [stateId, setStateId] = useState("");
  const [areaId, setAreaId] = useState("");
  const [loadingStates, setLoadingStates] = useState(true);
  const [loadingAreas, setLoadingAreas] = useState(false);
  const [geographyError, setGeographyError] = useState("");

  useEffect(() => {
    let active = true;

    provider
      .getStates()
      .then((nextStates) => {
        if (active) {
          setStates(nextStates);
          setGeographyError("");
        }
      })
      .catch(() => {
        if (active) {
          setGeographyError("State and FCT options could not be loaded.");
        }
      })
      .finally(() => {
        if (active) setLoadingStates(false);
      });

    return () => {
      active = false;
    };
  }, [provider]);

  useEffect(() => {
    if (!stateId) {
      return;
    }

    let active = true;

    provider
      .getLgasByStateId(stateId)
      .then((nextAreas) => {
        if (active) {
          setAreas(nextAreas);
          setGeographyError("");
        }
      })
      .catch(() => {
        if (active) {
          setAreas([]);
          setGeographyError("LGA or Area Council options could not be loaded.");
        }
      })
      .finally(() => {
        if (active) setLoadingAreas(false);
      });

    return () => {
      active = false;
    };
  }, [provider, stateId]);

  const selectedState = states.find((state) => state.id === stateId);
  const areaLabel =
    selectedState?.kind === "fct" ? "Area Council" : "Local Government Area";

  return (
    <div className="space-y-5">
      {geographyError ? (
        <p className="border-l-4 border-danger pl-4 text-sm text-danger" role="alert">
          {geographyError}
        </p>
      ) : null}
      <SelectField
        id="declared-state"
        name="stateId"
        label="State / FCT"
        value={stateId}
        options={states.map((state) => ({
          value: state.id,
          label: state.name,
        }))}
        emptyLabel={loadingStates ? "Loading states and FCT..." : "Select State / FCT"}
        disabled={loadingStates}
        required
        error={stateError}
        onChange={(event) => {
          const nextStateId = event.target.value;
          setStateId(nextStateId);
          setAreaId("");
          setAreas([]);
          setLoadingAreas(Boolean(nextStateId));
          setGeographyError("");
        }}
      />
      <SelectField
        id="declared-area"
        name="areaId"
        label="LGA / Area Council"
        value={areaId}
        options={areas.map((area) => ({
          value: area.id,
          label: area.name,
        }))}
        emptyLabel={
          !stateId
            ? "Select a State / FCT first"
            : loadingAreas
              ? `Loading ${areaLabel}...`
              : areas.length === 0
                ? `No ${areaLabel.toLowerCase()} options available`
                : `Select ${areaLabel}`
        }
        disabled={!stateId || loadingAreas}
        required
        error={areaError}
        onChange={(event) => setAreaId(event.target.value)}
      />
    </div>
  );
}
