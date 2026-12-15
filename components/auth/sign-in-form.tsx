"use client";

import { useActionState } from "react";
import { signInAction } from "@/lib/auth/actions";
import {
  initialAuthActionState,
} from "@/lib/auth/action-state";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";

export function SignInForm() {
  const [state, formAction, pending] = useActionState(
    signInAction,
    initialAuthActionState,
  );

  return (
    <form action={formAction} className="mt-6 space-y-5">
      <FormField
        id="sign-in-email"
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        error={state.fieldErrors?.email}
      />
      <FormField
        id="sign-in-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        error={state.fieldErrors?.password}
      />
      {state.message ? (
        <p
          className="border-l-4 border-danger pl-4 text-sm text-danger"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
