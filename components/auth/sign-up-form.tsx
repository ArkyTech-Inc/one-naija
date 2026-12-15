"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { SelectField } from "@/components/ui/select-field";
import { apiGeographyProvider } from "@/lib/geography/api-provider";
import {
  type GeographyProvider,
} from "@/lib/geography/provider";
import type {
  AdministrativeAreaOption,
  StateOption,
} from "@/lib/geography/reference-data";

type SignUpFormProps = {
  provider?: GeographyProvider;
};

type FormErrors = Partial<
  Record<"fullName" | "email" | "password" | "stateId" | "areaId", string>
>;

const fieldOrder = ["fullName", "email", "password", "stateId", "areaId"] as const;

const fieldIds: Record<(typeof fieldOrder)[number], string> = {
  fullName: "sign-up-full-name",
  email: "sign-up-email",
  password: "sign-up-password",
  stateId: "sign-up-state",
  areaId: "sign-up-area",
};

export function SignUpForm({ provider = apiGeographyProvider }: SignUpFormProps) {
  const [states, setStates] = useState<readonly StateOption[]>([]);
  const [areas, setAreas] = useState<readonly AdministrativeAreaOption[]>([]);
  const [stateId, setStateId] = useState("");
  const [areaId, setAreaId] = useState("");
  const [loadingStates, setLoadingStates] = useState(true);
  const [loadingAreas, setLoadingAreas] = useState(false);
  const [geographyError, setGeographyError] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionStatus, setSubmissionStatus] = useState("");
  const [invalidAttempts, setInvalidAttempts] = useState(0);
  const summaryRef = useRef<HTMLElement>(null);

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
        if (active) setAreas(nextAreas);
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

  useEffect(() => {
    if (invalidAttempts > 0) summaryRef.current?.focus();
  }, [invalidAttempts]);

  const errorList = fieldOrder.flatMap((field) => {
    const message = errors[field];
    return message ? [{ field, message }] : [];
  });

  const selectedState = states.find((state) => state.id === stateId);
  const areaLabel = selectedState?.kind === "fct"
    ? "Area Council"
    : "Local Government Area";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const fullName = String(form.get("fullName") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    const nextErrors: FormErrors = {};
    if (fullName.length < 2) nextErrors.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (!stateId) nextErrors.stateId = "Select a State or the FCT.";
    if (!areaId) {
      nextErrors.areaId = selectedState?.kind === "fct"
        ? "Select an Area Council."
        : "Select a Local Government Area.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmissionStatus(
        "Account creation is not connected yet. No account or personal data has been submitted.",
      );
    } else {
      setSubmissionStatus("");
      setInvalidAttempts((count) => count + 1);
    }
  }

  return (
    <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
      {errorList.length > 0 ? (
        <section
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="sign-up-error-heading"
          className="border border-danger p-4"
        >
          <h2 id="sign-up-error-heading" className="font-semibold text-danger">
            There is a problem
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errorList.map(({ field, message }) => (
              <li key={field}>
                <a
                  href={`#${fieldIds[field]}`}
                  className="font-medium text-danger underline underline-offset-4"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(fieldIds[field])?.focus();
                  }}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <FormField
        id="sign-up-full-name"
        name="fullName"
        label="Full name"
        type="text"
        autoComplete="name"
        error={errors.fullName}
      />
      <FormField
        id="sign-up-email"
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        error={errors.email}
      />
      <FormField
        id="sign-up-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        hint="Use at least 8 characters."
        error={errors.password}
      />

      <div className="border-t border-border pt-5">
        <p className="text-sm font-semibold text-primary">Location</p>
        <p className="mt-2 text-sm text-text-muted">
          State and location help organise participation in the future. This selection
          does not prove residency or identity and does not grant feed access.
        </p>
      </div>

      {geographyError ? (
        <p className="border-l-4 border-danger pl-4 text-sm text-danger" role="alert">
          {geographyError}
        </p>
      ) : null}

      <SelectField
        id="sign-up-state"
        name="stateId"
        label="State / FCT"
        value={stateId}
        options={states.map((state) => ({
          value: state.id,
          label: state.name,
        }))}
        emptyLabel={loadingStates ? "Loading states and FCT..." : "Select State / FCT"}
        disabled={loadingStates}
        error={errors.stateId}
        onChange={(event) => {
          const nextStateId = event.target.value;
          setStateId(nextStateId);
          setAreas([]);
          setAreaId("");
          setLoadingAreas(Boolean(nextStateId));
          setGeographyError("");
          setErrors((current) => ({ ...current, stateId: undefined }));
        }}
      />

      <SelectField
        id="sign-up-area"
        name="areaId"
        label="LGA / Area Council"
        value={areaId}
        options={areas.map((area) => ({
          value: area.id,
          label: area.name,
        }))}
        emptyLabel={
          !stateId
            ? `Select a State / FCT first`
            : loadingAreas
              ? `Loading ${areaLabel}...`
              : areas.length === 0
                ? `No ${areaLabel.toLowerCase()} options available`
                : `Select ${areaLabel}`
        }
        disabled={!stateId || loadingAreas}
        error={errors.areaId}
        onChange={(event) => {
          setAreaId(event.target.value);
          setErrors((current) => ({ ...current, areaId: undefined }));
        }}
      />

      {submissionStatus ? (
        <p className="border-l-4 border-info pl-4 text-sm text-info" role="status">
          {submissionStatus}
        </p>
      ) : null}

      <Button type="submit" className="w-full">
        Continue preview
      </Button>
    </form>
  );
}
