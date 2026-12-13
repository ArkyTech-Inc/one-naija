import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: ReactNode;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <section className="border border-border bg-canvas p-6" aria-label={title}>
      <h2 className="text-h3 font-semibold">{title}</h2>
      <div className="mt-2 max-w-[640px] text-text-muted">{description}</div>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}
