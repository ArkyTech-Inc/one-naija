import { StatusLabel } from "@/components/ui/status-label";

type ReportListItemProps = {
  title: string;
  category: string;
  scope: string;
  date: string;
  status: string;
  excerpt: string;
};

export function ReportListItem({
  title,
  category,
  scope,
  date,
  status,
  excerpt,
}: ReportListItemProps) {
  return (
    <article className="border-b border-border py-5 first:border-t">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-h3 font-semibold">{title}</h2>
          <p className="mt-2 text-sm text-text-muted">
            {category} · {scope} · {date}
          </p>
        </div>
        <StatusLabel>{status}</StatusLabel>
      </div>
      <p className="mt-3 max-w-[720px] text-text-muted">{excerpt}</p>
    </article>
  );
}
