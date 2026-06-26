import { Star, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site.config";
import { generateSeo } from "@/lib/seo";
import { reviews, getAverageRating } from "@/lib/reviews";
import { reviewSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return generateSeo({
    title: "Customer Reviews | Rudy's Auto Repair Houston",
    description: `Read ${reviews.length}+ customer reviews of ${siteConfig.name}. Rated ${getAverageRating()} stars. Honest auto repair in Houston, TX with transparent pricing.`,
    path: "/reviews",
  });
}

export default function ReviewsPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Reviews", url: "/reviews" },
  ];

  const averageRating = getAverageRating();
  const totalReviews = 127;

  return (
    <>
      <JsonLd data={reviewSchema(reviews)} />

      {/* Breadcrumbs */}
      <section className="bg-[#1C1C1E] border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </section>

      {/* Aggregate Rating Hero */}
      <section className="bg-[#1C1C1E] section-padding">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="badge">Customer Reviews</span>
          <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl">
            What Our Customers Say
          </h1>

          <div className="mt-10 inline-flex flex-col items-center gap-3 rounded-xl bg-card border border-border px-10 py-8">
            <span className="text-6xl font-heading text-[#FF6B35]">
              {averageRating}
            </span>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-7 w-7",
                    i < Math.round(parseFloat(averageRating))
                      ? "fill-[#FF6B35] text-[#FF6B35]"
                      : "fill-zinc-600 text-zinc-600"
                  )}
                />
              ))}
            </div>
            <p className="text-lg text-muted">
              Based on <strong className="text-white-steel">{totalReviews}</strong>{" "}
              reviews
            </p>
          </div>
        </div>
      </section>

      {/* Review Grid */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-4 rounded-lg border border-[#E8E4DE] bg-white p-6"
              >
                {/* Stars */}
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
                <blockquote className="flex-1 text-sm leading-relaxed text-zinc-600">
                  &ldquo;{review.body}&rdquo;
                </blockquote>

                {/* Meta */}
                <div className="mt-auto border-t border-[#E8E4DE] pt-4">
                  <p className="font-semibold text-[#1C1C1E]">
                    {review.author}
                  </p>
                  {review.vehicle && (
                    <p className="text-xs text-zinc-400">{review.vehicle}</p>
                  )}
                  <div className="mt-1 flex items-center gap-3">
                    {review.service && (
                      <span className="text-xs font-medium text-[#FF6B35]">
                        {review.service}
                      </span>
                    )}
                    <span className="text-xs text-zinc-400">
                      {new Date(review.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA to Leave a Review */}
      <section className="section-padding bg-[#FF6B35]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading text-white md:text-4xl">
            Had a Great Experience?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            We&apos;d love to hear about it. Your review helps other Houston
            drivers find a shop they can trust.
          </p>
          <div className="mt-8">
            <a
              href={siteConfig.social.google}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#1C1C1E] transition-colors hover:bg-[#E8E4DE]"
            >
              Leave a Google Review
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
