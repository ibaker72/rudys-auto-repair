import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RUDYS, getService, telHref } from "@/lib/business/rudys";
import { CTAButton } from "@/components/ui/CTAButton";
import { Icon } from "@/components/ui/Icon";
import { FAQAccordion } from "@/components/site/FAQAccordion";
import { ServiceCard } from "@/components/site/ServiceCard";
import {
  ServiceJsonLd,
  FaqJsonLd,
  BreadcrumbJsonLd,
} from "@/components/seo/SEOJsonLd";

export function generateStaticParams() {
  return RUDYS.services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  if (!s) return { title: "Service Not Found" };
  return {
    title: `${s.name} in Clifton, NJ`,
    description: s.overview,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.name} | Rudy's Auto Repair`, description: s.overview },
  };
}

function ListBlock({ icon, title, items }: { icon: string; title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-6">
      <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
        <Icon name={icon} className="h-5 w-5 text-brand-red" />
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2.5 text-sm text-ink-700">
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const related = service.related
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <ServiceJsonLd name={service.name} description={service.overview} slug={service.slug} />
      <FaqJsonLd faq={service.faq} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: service.shortName, url: `/services/${service.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-ink-900 text-white">
        <div className="container-page py-14">
          <nav className="mb-6 flex items-center gap-1.5 text-sm text-ink-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <Icon name="chevron-right" className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-white">Services</Link>
            <Icon name="chevron-right" className="h-3.5 w-3.5" />
            <span className="text-white">{service.shortName}</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red text-white">
                <Icon name={service.icon} className="h-7 w-7" />
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">{service.name}</h1>
              <p className="mt-4 max-w-2xl text-lg text-ink-300">{service.overview}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm font-semibold text-brand-orange">{service.priceNote || "Honest estimates, always."}</p>
              <div className="mt-4 flex flex-col gap-3">
                <CTAButton href="/appointment" variant="primary" icon="calendar" fullWidth>
                  Request Appointment
                </CTAButton>
                <CTAButton href={telHref()} variant="outline" icon="phone" fullWidth className="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10">
                  Call {RUDYS.phone}
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms + Inspection + Process */}
      <section className="section">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          <ListBlock icon="alert-triangle" title="Common Symptoms" items={service.symptoms} />
          <ListBlock icon="search" title="Our Inspection" items={service.inspection} />
          <ListBlock icon="wrench" title="The Repair Process" items={service.process} />
        </div>
      </section>

      {/* Local SEO content */}
      <section className="bg-white">
        <div className="container-page py-14">
          <div className="mx-auto max-w-3xl">
            <h2 className="heading-lg text-ink-900">
              {service.shortName} in Clifton, NJ &amp; nearby towns
            </h2>
            <p className="prose-trust mt-4">
              Rudy&apos;s Auto Repair provides {service.shortName.toLowerCase()} for drivers in{" "}
              {RUDYS.serviceAreas.slice(0, 6).map((a) => a.city).join(", ")}, and across Passaic
              County. {service.overview} Whether you&apos;re a daily commuter or managing a fleet,
              our team delivers dependable work with clear, upfront estimates — no surprises.
            </p>
            <p className="prose-trust mt-4">
              Conveniently located at {RUDYS.address.street} in {RUDYS.address.city}, we make it easy
              to get the {service.shortName.toLowerCase()} you need. Request an appointment online in
              under a minute, or call us at {RUDYS.phone} and talk to a real person.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {RUDYS.serviceAreas.map((a) => (
                <Link
                  key={a.slug}
                  href={`/areas/${a.slug}`}
                  className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-600 hover:border-brand-red/40 hover:text-brand-red"
                >
                  {a.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {service.faq.length > 0 && (
        <section className="section">
          <div className="container-page">
            <h2 className="heading-lg text-center text-ink-900">Frequently asked questions</h2>
            <div className="mt-10">
              <FAQAccordion faq={service.faq} />
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      {related.length > 0 && (
        <section className="bg-white">
          <div className="container-page py-14">
            <h2 className="heading-lg text-ink-900">Related services</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-gradient-to-br from-brand-red to-brand-orange">
        <div className="container-page py-14 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold">Need {service.shortName.toLowerCase()}?</h2>
          <p className="mx-auto mt-2 max-w-lg text-white/90">
            Get an honest estimate from a shop your neighbors trust.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <CTAButton href="/appointment" size="lg" className="!bg-white !text-brand-red hover:!bg-ink-100" icon="calendar">
              Request Appointment
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
