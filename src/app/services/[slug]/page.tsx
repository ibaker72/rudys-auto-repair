import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";

import { generateSeo } from "@/lib/seo";
import {
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/schema";
import { siteConfig } from "@/lib/site.config";
import { services, getServiceBySlug } from "@/lib/services";
import { ServiceCard } from "@/components/service-card";

// ---------------------------------------------------------------------------
// Static params
// ---------------------------------------------------------------------------
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------
type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return generateSeo({
    title: `${service.title} | ${siteConfig.name}`,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.shortTitle, url: `/services/${service.slug}` },
  ];

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema(service)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(service.faq)),
        }}
      />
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
              <Link
                href="/"
                className="hover:text-[#FF6B35] transition-colors"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/services"
                className="hover:text-[#FF6B35] transition-colors"
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-[#1C1C1E]">
              {service.shortTitle}
            </li>
          </ol>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-[#1C1C1E] px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-extrabold text-white md:text-5xl">
            {service.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-zinc-400">
            <span className="text-xl font-bold text-[#FF6B35]">
              {service.priceRange}
            </span>
            <span className="text-zinc-600">|</span>
            <span>{service.duration}</span>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_340px]">
          {/* Left column */}
          <div>
            {/* Photo placeholder */}
            <div className="mb-10 flex h-64 items-center justify-center rounded-lg bg-[#E8E4DE] text-zinc-400 md:h-80">
              {/* TODO: REPLACE WITH REAL SHOP PHOTO */}
              <span className="text-sm uppercase tracking-widest">
                Service Photo
              </span>
            </div>

            {/* Description */}
            <div className="prose prose-zinc max-w-none">
              <p className="text-lg leading-relaxed text-zinc-700">
                {service.longDescription}
              </p>
            </div>

            {/* Features */}
            <div className="mt-12">
              <h2 className="text-2xl font-extrabold text-[#1C1C1E]">
                What&rsquo;s Included
              </h2>
              <ul className="mt-6 space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-zinc-700"
                  >
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B35]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            {service.faq.length > 0 && (
              <div className="mt-16">
                <h2 className="text-2xl font-extrabold text-[#1C1C1E]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 divide-y divide-[#E8E4DE] border-t border-b border-[#E8E4DE]">
                  {service.faq.map((item) => (
                    <details key={item.question} className="group py-5">
                      <summary className="flex cursor-pointer items-center justify-between text-left font-semibold text-[#1C1C1E] [&::-webkit-details-marker]:hidden">
                        <span>{item.question}</span>
                        <ChevronDown className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-3 leading-relaxed text-zinc-600">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <aside className="space-y-8">
            {/* Book CTA */}
            <div className="rounded-lg border border-[#E8E4DE] bg-[#F5F5F7] p-6">
              <h3 className="text-lg font-bold text-[#1C1C1E]">
                Book This Service
              </h3>
              <p className="mt-2 text-sm text-zinc-500">
                Call or schedule online. Most jobs completed same day.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="flex h-11 items-center justify-center rounded-lg bg-[#FF6B35] text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e55a27]"
                >
                  Schedule Service
                </Link>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex h-11 items-center justify-center rounded-lg border-2 border-[#1C1C1E] text-sm font-bold uppercase tracking-wider text-[#1C1C1E] transition-colors hover:bg-[#1C1C1E] hover:text-white"
                >
                  Call {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Warranty badge */}
            <div className="rounded-lg bg-[#1C1C1E] p-6 text-center text-white">
              <span className="text-3xl font-extrabold text-[#FF6B35]">
                24/24
              </span>
              <p className="mt-1 text-sm text-zinc-400">
                24-month / 24,000-mile warranty on all parts and labor
              </p>
            </div>

            {/* Hours */}
            <div className="rounded-lg border border-[#E8E4DE] p-6">
              <h3 className="font-bold text-[#1C1C1E]">Shop Hours</h3>
              <dl className="mt-3 space-y-1 text-sm text-zinc-600">
                <div className="flex justify-between">
                  <dt>Mon &ndash; Fri</dt>
                  <dd>{siteConfig.hours.weekday}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Saturday</dt>
                  <dd>{siteConfig.hours.saturday}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Sunday</dt>
                  <dd className="text-zinc-400">{siteConfig.hours.sunday}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FF6B35] px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-white md:text-3xl">
            Need {service.shortTitle.toLowerCase()} service?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-orange-100">
            Stop by or call &mdash; we&rsquo;ll get it handled. No appointment
            necessary for most services.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-[#F5F5F7] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-extrabold text-[#1C1C1E] md:text-3xl">
            Other Services
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.slice(0, 6).map((s) => (
              <ServiceCard key={s.slug} service={s} />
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
    </>
  );
}
