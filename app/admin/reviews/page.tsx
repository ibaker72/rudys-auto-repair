import { listReviewRequests } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { FilterPills } from "@/components/admin/SearchBox";
import { ReviewRequestCard } from "@/components/admin/ReviewRequestCard";
import { MetricCard } from "@/components/admin/MetricCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { hasAutoFiveStar } from "@/lib/env";
import { Icon } from "@/components/ui/Icon";

const STATUS_OPTIONS = [
  { label: "Pending", value: "pending" },
  { label: "Sent", value: "sent" },
  { label: "Clicked", value: "clicked" },
  { label: "Reviewed", value: "reviewed" },
];

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const all = await listReviewRequests();
  const status = searchParams.status ?? "";
  const rows = all.filter((r) => (status ? r.status === status : true));

  const reviewed = all.filter((r) => r.status === "reviewed").length;
  const pending = all.filter((r) => r.status === "pending").length;
  const sent = all.filter((r) => r.status === "sent" || r.status === "clicked").length;
  const rate = all.length ? Math.round((reviewed / all.length) * 100) : 0;

  return (
    <>
      <PageHeader title="Reviews" subtitle="Review generation & reputation" />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Total Requests" value={all.length} icon="star" />
        <MetricCard label="Pending" value={pending} icon="clock" accent="orange" />
        <MetricCard label="Sent" value={sent} icon="send" accent="blue" />
        <MetricCard label="Reviewed" value={`${reviewed} (${rate}%)`} icon="check" accent="green" />
      </div>

      {!hasAutoFiveStar && (
        <div className="mb-6 flex items-start gap-2 rounded-xl border border-ink-200 bg-white p-4 text-sm text-ink-600">
          <Icon name="alert-triangle" className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
          <span>
            AutoFiveStar integration is inactive. Review requests are tracked here. Set
            <code className="mx-1">AUTOFIVESTAR_API_KEY</code> &amp;
            <code className="mx-1">AUTOFIVESTAR_API_URL</code> to enable automated sync.
          </span>
        </div>
      )}

      <div className="mb-4">
        <FilterPills options={STATUS_OPTIONS} />
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="star" title="No review requests" description="Completed repairs automatically create review requests." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <ReviewRequestCard key={r.id} review={r} />
          ))}
        </div>
      )}
    </>
  );
}
