import type { ReviewRequest } from "@/lib/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Icon } from "@/components/ui/Icon";
import { customerName, shortDate } from "@/lib/format";

export function ReviewRequestCard({ review }: { review: ReviewRequest }) {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-ink-900">{customerName(review.customer)}</p>
          <p className="flex items-center gap-1.5 text-xs text-ink-500">
            <Icon name={review.channel === "sms" ? "message-square" : "mail"} className="h-3.5 w-3.5" />
            {review.channel === "sms" ? "SMS request" : "Email request"}
          </p>
        </div>
        <StatusBadge kind="review" status={review.status} />
      </div>
      <div className="mt-4 flex items-center gap-4 text-xs text-ink-400">
        <span>Created {shortDate(review.createdAt)}</span>
        {review.sentAt && <span>· Sent {shortDate(review.sentAt)}</span>}
        {review.reviewedAt && <span className="text-success">· Reviewed!</span>}
      </div>
    </div>
  );
}
