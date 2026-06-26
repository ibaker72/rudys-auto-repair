import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/lib/reviews";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-[#E8E4DE] bg-white p-6">
      {/* Star rating */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < review.rating
                ? "fill-[#FF6B35] text-[#FF6B35]"
                : "fill-zinc-200 text-zinc-200"
            )}
          />
        ))}
      </div>

      {/* Review text */}
      <blockquote className="text-sm leading-relaxed text-zinc-600">
        &ldquo;{review.body}&rdquo;
      </blockquote>

      {/* Author info */}
      <div className="mt-auto border-t border-[#E8E4DE] pt-4">
        <p className="font-semibold text-[#1C1C1E]">{review.author}</p>
        {review.vehicle && (
          <p className="text-xs text-zinc-400">{review.vehicle}</p>
        )}
      </div>
    </div>
  );
}
