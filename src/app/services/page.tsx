import type { Metadata } from "next";
import Link from "next/link";

import { generateSeo } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site.config";
import { services } from "@/lib/services";

import { ServiceCard } from "@/components/service-card";

export const metadata: Metadata = generateSeo({
  title: `Auto Repair Services | ${siteConfig.name}`,
  description:
    "Full-service auto repair in Houston, TX. Oil changes, brake repair, engine diagnostics, AC repair, transmission service, tires, state inspections, and electrical repair. ASE-certified mechanics.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ];

  return (
    <>
      {/* JSON-LD breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema(breadcrumbs)),
        }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="bg-[#F5F5F7] px-4 py-3 text-sm text-zinc-500"
      >
        <div className="mx-auto max-w-6xl">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#FF6B35] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-[#1C1C1E]">Services</li>
          </ol>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-[#1C1C1E] px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-extrabold text-white md:text-5xl">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
            From routine maintenance to major repairs &mdash; we keep Houston
            driving. Every service comes with our 24-month / 24,000-mile
            warranty and transparent, upfront pricing.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#F5F5F7] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
            Not sure what you need?
          </h2>
          <p className="mt-3 text-zinc-500">
            Call or stop by &mdash; we&rsquo;ll diagnose the issue and give you
            an honest estimate before any work begins.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#FF6B35] px-8 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55a27]"
            >
              Schedule Service
            </Link>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-[#1C1C1E] px-8 text-sm font-bold uppercase tracking-wider text-[#1C1C1E] transition-colors hover:bg-[#1C1C1E] hover:text-white"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
