"use client";

import { useActionState, useEffect, useRef } from "react";
import { signUpAction } from "@/lib/auth/actions";
import {
  initialAuthActionState,
} from "@/lib/auth/action-state";
import type { GeographyProvider } from "@/lib/geography/provider";
import { AreaSelectionFields } from "@/components/auth/area-selection-fields";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";

type SignUpFormProps = {
  provider?: GeographyProvider;
  demoMode?: boolean;
};

const fieldOrder = ["fullName", "email", "password", "stateId", "areaId"] as const;
const fieldIds: Record<(typeof fieldOrder)[number], string> = {
  fullName: "sign-up-full-name",
  email: "sign-up-email",
  password: "sign-up-password",
  stateId: "declared-state",
  areaId: "declared-area",
};

export function SignUpForm({ provider, demoMode = false }: SignUpFormProps) {
  const [state, formAction, pending] = useActionState(
    signUpAction,
    initialAuthActionState,
  );
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (state.status === "error" && state.fieldErrors) {
      summaryRef.current?.focus();
    }
  }, [state]);

  const errorList = fieldOrder.flatMap((field) => {
    const message = state.fieldErrors?.[field];
    return message ? [{ field, message }] : [];
  });

  return (
    <form action={formAction} className="mt-6 space-y-5">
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
        minLength={2}
        maxLength={100}
        required
        error={state.fieldErrors?.fullName}
      />
      <FormField
        id="sign-up-email"
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        error={state.fieldErrors?.email}
      />
      <FormField
        id="sign-up-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        hint="Use at least 8 characters."
        required
        error={state.fieldErrors?.password}
      />

      <div className="border-t border-border pt-5">
        <p className="text-sm font-semibold text-primary">Declared location</p>
        <p className="mt-2 text-sm text-text-muted">
          {demoMode
            ? "This remains an unverified claim, not proof of residency or identity. It only personalizes the local demo and grants no real civic access."
            : "This is an unverified claim, not proof of residency or identity. It does not grant feed or reporting access."}
        </p>
      </div>

      <AreaSelectionFields
        provider={provider}
        stateError={state.fieldErrors?.stateId}
        areaError={state.fieldErrors?.areaId}
      />

      {state.message ? (
        <p
          className={`border-l-4 pl-4 text-sm ${
            state.status === "success"
              ? "border-info text-info"
              : "border-danger text-danger"
          }`}
          role={state.status === "success" ? "status" : "alert"}
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
