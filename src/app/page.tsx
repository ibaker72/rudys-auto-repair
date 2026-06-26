import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Clock, Award } from "lucide-react";

import { generateSeo } from "@/lib/seo";
import { autoRepairSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site.config";
import { services } from "@/lib/services";
import { reviews } from "@/lib/reviews";

import { StatusBar } from "@/components/status-bar";
import { ServiceCard } from "@/components/service-card";
import { ReviewCard } from "@/components/review-card";

export const metadata: Metadata = generateSeo({
  title: `${siteConfig.name} | Honest Auto Repair in Houston, TX`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const featuredReviews = reviews.filter((r) => r.rating === 5).slice(0, 3);

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(autoRepairSchema()),
        }}
      />

      {/* Status Bar */}
      <StatusBar />

      {/* ===== HERO ===== */}
      <section className="bg-[#1C1C1E] px-4 py-20 md:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Honest Work. Fair Prices.
            <br />
            <span className="text-[#FF6B35]">Every Time.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 md:text-xl">
            Full-service auto repair in Houston, TX. ASE-certified mechanics,
            transparent pricing, and same-day service on most repairs.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#FF6B35] px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55a27]"
            >
              Schedule Service
            </Link>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#1C1C1E]"
            >
              Call {siteConfig.phone}
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-zinc-400">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#FF6B35]" />
              <span className="text-sm font-medium">ASE Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#FF6B35]" />
              <span className="text-sm font-medium">24/24 Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#FF6B35]" />
              <span className="text-sm font-medium">Same-Day Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="bg-[#F5F5F7] px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-[#1C1C1E] md:text-4xl">
              What We Do
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-zinc-500">
              From routine oil changes to complex engine diagnostics &mdash;
              we handle it all under one roof.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <ServiceCard
                key={service.slug}
                service={service}
                featured={i === 0 || i === 4}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="text-sm font-semibold text-[#FF6B35] underline underline-offset-4 hover:text-[#e55a27]"
            >
              View all services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY RUDY'S ===== */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          {/* Left: copy */}
          <div>
            <h2 className="text-3xl font-extrabold leading-tight text-[#1C1C1E] md:text-4xl">
              Your car deserves a mechanic who gives a damn.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600">
              At Rudy&rsquo;s, every diagnosis starts with honesty. We won&rsquo;t
              sell you work you don&rsquo;t need, and we won&rsquo;t cut corners
              on work you do. We show you what&rsquo;s wrong, explain your
              options, and let you decide &mdash; no pressure, no upsells, no
              surprises on the bill.
            </p>
          </div>

          {/* Right: stat blocks */}
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center rounded-lg bg-[#F5F5F7] p-6 text-center">
              <span className="text-4xl font-extrabold text-[#FF6B35]">
                127+
              </span>
              <span className="mt-1 text-xs font-medium uppercase tracking-widest text-zinc-500">
                5-Star Reviews
              </span>
            </div>
            <div className="flex flex-col items-center rounded-lg bg-[#F5F5F7] p-6 text-center">
              <span className="text-4xl font-extrabold text-[#FF6B35]">
                24/24
              </span>
              <span className="mt-1 text-xs font-medium uppercase tracking-widest text-zinc-500">
                Warranty
              </span>
            </div>
            <div className="flex flex-col items-center rounded-lg bg-[#F5F5F7] p-6 text-center">
              <span className="text-4xl font-extrabold text-[#FF6B35]">
                {siteConfig.established}
              </span>
              <span className="mt-1 text-xs font-medium uppercase tracking-widest text-zinc-500">
                Est. Year
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS PREVIEW ===== */}
      <section className="bg-[#F5F5F7] px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-[#1C1C1E] md:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-zinc-500">
              Real reviews from real Houston drivers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.author} review={review} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/reviews"
              className="text-sm font-semibold text-[#FF6B35] underline underline-offset-4 hover:text-[#e55a27]"
            >
              Read all reviews &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bg-[#FF6B35] px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            Ready to get it fixed right?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-orange-100">
            Get a transparent quote &mdash; no hidden fees, no surprises. Just
            honest work at a fair price.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#1C1C1E] px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-zinc-800"
            >
              Get a Quote
            </Link>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#FF6B35]"
            >
              Call Direct
            </a>
          </div>
        </div>
      </section>

      {/* ===== SERVICE AREAS ===== */}
      <section className="bg-[#1C1C1E] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-xl font-bold text-white">
            Proudly Serving
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {siteConfig.serviceAreas.map((area) => (
              <Link
                key={area}
                href={`/locations/${area.toLowerCase().replace(/ /g, "-")}`}
                className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35]"
              >
                {area}, TX
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
