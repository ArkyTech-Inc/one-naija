export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <section className="border border-border bg-canvas p-6" role="status" aria-live="polite">
      <p className="font-semibold">{label}</p>
      <p className="mt-2 text-sm text-text-muted">Please wait while this view is prepared.</p>
    </section>
  );
}
