"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site.config";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B35]/15">
          <span className="text-4xl font-heading text-[#FF6B35]">!</span>
        </div>

        <h1 className="mt-8 text-4xl font-heading text-white-steel md:text-5xl">
          Something Went Wrong
        </h1>

        <p className="mt-4 text-lg text-muted leading-relaxed">
          We hit an unexpected snag. Give it another shot, or reach out and
          we&apos;ll help you out.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button onClick={reset} className="btn-primary">
            Try Again
          </button>
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <p className="text-base text-muted">
            Or just call us at{" "}
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="font-semibold text-[#FF6B35] hover:underline"
            >
              {siteConfig.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
