import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RUDYS, getArea, telHref, fullAddress } from "@/lib/business/rudys";
import { CTAButton } from "@/components/ui/CTAButton";
import { Icon } from "@/components/ui/Icon";
import { ServiceCard } from "@/components/site/ServiceCard";
import { BreadcrumbJsonLd } from "@/components/seo/SEOJsonLd";

export function generateStaticParams() {
  return RUDYS.serviceAreas.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArea(params.slug);
  if (!a) return { title: "Area Not Found" };
  return {
    title: `Auto Repair in ${a.city}, ${a.state}`,
    description: `${a.blurb} Brakes, oil changes, diagnostics & more. Request an appointment with Rudy's Auto Repair, serving ${a.city}, ${a.state}.`,
    alternates: { canonical: `/areas/${a.slug}` },
  };
}

export default function AreaPage({ params }: { params: { slug: string } }) {
  const area = getArea(params.slug);
  if (!area) notFound();

  const topServices = RUDYS.services.slice(0, 6);
  const otherAreas = RUDYS.serviceAreas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Service Areas", url: `/areas/${area.slug}` },
          { name: `${area.city}, ${area.state}`, url: `/areas/${area.slug}` },
        ]}
      />

      <section className="bg-ink-900 text-white">
        <div className="container-page py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
            <Icon name="map-pin" className="h-3.5 w-3.5" />
            Serving {area.city}, {area.state}
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">
            Auto Repair in {area.city}, {area.state}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-300">{area.blurb}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/appointment" variant="primary" size="lg" icon="calendar">
              Request Appointment
            </CTAButton>
            <CTAButton href={telHref()} variant="outline" size="lg" icon="phone" className="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10">
              Call {RUDYS.phone}
            </CTAButton>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="heading-lg text-ink-900">
              Your trusted auto repair shop near {area.city}
            </h2>
            <p className="prose-trust mt-4">
              At Rudy&apos;s Auto Repair, we&apos;re proud to serve drivers from {area.city} and
              throughout Passaic County. {area.driveTime || ""} From routine maintenance like oil
              changes and tire rotations to brake repair, check engine light diagnostics, and major
              engine and transmission work, our experienced technicians handle it all — with honest
              estimates and clear communication every step of the way.
            </p>
            {area.neighborhoods && area.neighborhoods.length > 0 && (
              <p className="prose-trust mt-4">
                We regularly serve {area.city} neighborhoods including{" "}
                {area.neighborhoods.join(", ")}. Wherever you are in {area.city}, you&apos;re just a
                short drive from quality auto care at {fullAddress()}.
              </p>
            )}
            <p className="prose-trust mt-4">
              Why do {area.city} drivers choose Rudy&apos;s? Because we treat you like a neighbor.
              You&apos;ll get a written estimate before any work begins, photo updates on your
              repair, and the ability to approve work right from your phone. No surprises, no
              pressure — just honest work that keeps you safely on the road.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {RUDYS.guarantees.map((g) => (
                <div key={g} className="flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-4">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                  <span className="text-sm text-ink-700">{g}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-ink-200 bg-white p-6">
              <h3 className="font-bold text-ink-900">Visit Rudy&apos;s</h3>
              <ul className="mt-4 space-y-3 text-sm text-ink-700">
                <li className="flex items-start gap-2">
                  <Icon name="map-pin" className="mt-0.5 h-4 w-4 text-brand-red" />
                  {fullAddress()}
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="phone" className="h-4 w-4 text-brand-red" />
                  <a href={telHref()} className="font-semibold hover:text-brand-red">{RUDYS.phone}</a>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="clock" className="mt-0.5 h-4 w-4 text-brand-red" />
                  <span>Mon–Fri 8–6 · Sat 8–2 · Sun Closed</span>
                </li>
              </ul>
              <CTAButton href={RUDYS.directionsUrl} variant="dark" fullWidth className="mt-5" icon="navigation" external>
                Get Directions
              </CTAButton>
            </div>
          </aside>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white">
        <div className="container-page py-14">
          <h2 className="heading-lg text-ink-900">Popular services in {area.city}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Other areas */}
      <section className="section">
        <div className="container-page">
          <h2 className="text-center heading-lg text-ink-900">We also serve nearby towns</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {otherAreas.map((a) => (
              <Link
                key={a.slug}
                href={`/areas/${a.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-700 transition hover:border-brand-red/40 hover:text-brand-red"
              >
                <Icon name="map-pin" className="h-4 w-4 text-brand-red" />
                {a.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-brand-red to-brand-orange">
        <div className="container-page py-14 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold">{area.city} drivers — let&apos;s get started</h2>
          <p className="mx-auto mt-2 max-w-lg text-white/90">
            Request an appointment online in under a minute.
          </p>
          <div className="mt-6 flex justify-center">
            <CTAButton href="/appointment" size="lg" className="!bg-white !text-brand-red hover:!bg-ink-100" icon="calendar">
              Request Appointment
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
