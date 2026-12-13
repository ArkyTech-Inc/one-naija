import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

export function Button({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "border-primary bg-primary text-white hover:bg-primary-hover"
      : "border-border bg-canvas text-primary hover:bg-surface-muted";

  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-sm border px-5 py-3 font-semibold disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-text-muted ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
