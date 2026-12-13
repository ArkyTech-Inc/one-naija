type StatusTone = "neutral" | "info" | "success" | "warning" | "danger";

type StatusLabelProps = {
  children: string;
  tone?: StatusTone;
};

const toneClasses: Record<StatusTone, string> = {
  neutral: "border-border bg-surface-muted text-text",
  info: "border-info bg-canvas text-info",
  success: "border-success bg-canvas text-success",
  warning: "border-warning bg-canvas text-warning",
  danger: "border-danger bg-canvas text-danger",
};

export function StatusLabel({ children, tone = "neutral" }: StatusLabelProps) {
  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-sm border px-2 py-1 text-xs font-semibold ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
