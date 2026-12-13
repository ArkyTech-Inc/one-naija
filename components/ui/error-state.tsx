import type { ReactNode } from "react";

type ErrorStateProps = {
  title?: string;
  description?: ReactNode;
  action?: ReactNode;
};

export function ErrorState({
  title = "This view could not be loaded",
  description = "Try again or return to a known page.",
  action,
}: ErrorStateProps) {
  return (
    <section className="border border-danger bg-canvas p-6" role="alert">
      <h2 className="text-h3 font-semibold text-danger">{title}</h2>
      <div className="mt-2 max-w-[640px] text-text-muted">{description}</div>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}
