import type { ReactNode, SelectHTMLAttributes } from "react";

type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  label: string;
  options: readonly SelectOption[];
  hint?: ReactNode;
  error?: string;
  emptyLabel?: string;
};

export function SelectField({
  label,
  options,
  hint,
  error,
  emptyLabel = "Select an option",
  id,
  ...props
}: SelectFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-text">
        {label}
      </label>
      {hint ? (
        <p id={hintId} className="text-sm text-text-muted">
          {hint}
        </p>
      ) : null}
      <select
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? "true" : undefined}
        className="min-h-11 w-full rounded-sm border border-border-strong bg-canvas px-3 py-2 text-text disabled:bg-surface-muted disabled:text-text-muted"
        {...props}
      >
        <option value="">{emptyLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p id={errorId} className="text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
