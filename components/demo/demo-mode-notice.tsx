export function DemoModeNotice() {
  return (
    <div
      className="border-b border-warning bg-surface-muted px-4 py-3 text-sm text-text sm:px-6 lg:px-8"
      role="status"
      aria-label="Demo mode notice"
    >
      <strong>Demo mode.</strong> Identity verification is not performed.
      Reports and status changes are fictional and saved only in this browser.
      Nothing is sent to public authorities.
    </div>
  );
}
