"use client";

import { useActionState, useEffect, useRef } from "react";
import { AreaSelectionFields } from "@/components/auth/area-selection-fields";
import { Button } from "@/components/ui/button";
import {
  initialAuthActionState,
} from "@/lib/auth/action-state";
import { saveDeclaredAreaAction } from "@/lib/auth/actions";

const fieldIds = {
  stateId: "declared-state",
  areaId: "declared-area",
} as const;

export function DeclaredAreaForm() {
  const [state, formAction, pending] = useActionState(
    saveDeclaredAreaAction,
    initialAuthActionState,
  );
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (state.status === "error" && state.fieldErrors) {
      summaryRef.current?.focus();
    }
  }, [state]);

  const errors = (["stateId", "areaId"] as const).flatMap((field) => {
    const message = state.fieldErrors?.[field];
    return message ? [{ field, message }] : [];
  });

  return (
    <form action={formAction} className="space-y-5">
      {errors.length > 0 ? (
        <section
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="declared-area-error-heading"
          className="border border-danger p-4"
        >
          <h3 id="declared-area-error-heading" className="font-semibold text-danger">
            There is a problem
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errors.map(({ field, message }) => (
              <li key={field}>
                <a
                  href={`#${fieldIds[field]}`}
                  className="font-medium text-danger underline underline-offset-4"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById(fieldIds[field])
                      ?.focus();
                  }}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <AreaSelectionFields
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
      <Button type="submit" disabled={pending}>
        {pending ? "Updating location..." : "Update declared location"}
      </Button>
    </form>
  );
}
