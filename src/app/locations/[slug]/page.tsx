import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Navigation, Landmark, Building2, Wrench } from "lucide-react";
import { generateSeo } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { locations, getLocationBySlug } from "@/lib/locations";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site.config";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import type { Metadata } from "next";

export function generateStaticParams() {
  return locations.map((location) => ({
    slug: location.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return generateSeo({
    title: `Auto Repair for ${location.city}, TX | ${siteConfig.name}`,
    description: `${siteConfig.name} serves ${location.city}, TX — just ${location.driveTime} from our shop. ASE-certified mechanics, transparent pricing, same-day service. ${location.description.slice(0, 100)}...`,
    path: `/locations/${location.slug}`,
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Service Areas", url: "/locations" },
    { name: location.city, url: `/locations/${location.slug}` },
  ];

  return (
    <>
      <JsonLd data={localBusinessSchema(location.city)} />

      {/* Breadcrumbs */}
      <section className="bg-[#1C1C1E] border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </section>

      {/* Hero */}
      <section className="bg-[#1C1C1E] section-padding">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="badge">{location.driveTime} from our shop</span>
          <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl">
            Auto Repair for{" "}
            <span className="text-[#FF6B35]">{location.city}, TX</span>{" "}
            Residents
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted leading-relaxed">
            {location.description}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Driving Directions */}
              <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C1C1E]">
                    <Navigation className="h-5 w-5 text-[#FF6B35]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1C1E]">
                    Driving Directions
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                  {location.directions}
                </p>
              </div>

              {/* Neighborhoods */}
              <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C1C1E]">
                    <Building2 className="h-5 w-5 text-[#FF6B35]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1C1E]">
                    Neighborhoods We Serve
                  </h2>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {location.neighborhoods.map((neighborhood) => (
                    <li
                      key={neighborhood}
                      className="flex items-center gap-2 text-sm text-zinc-700"
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF6B35]" />
                      {neighborhood}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Landmarks */}
              <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C1C1E]">
                    <Landmark className="h-5 w-5 text-[#FF6B35]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1C1E]">
                    Nearby Landmarks
                  </h2>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {location.landmarks.map((landmark) => (
                    <li
                      key={landmark}
                      className="flex items-center gap-2 text-sm text-zinc-700"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]" />
                      {landmark}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1C1C1E]">
                    <Wrench className="h-5 w-5 text-[#FF6B35]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1C1E]">
                    Services Available
                  </h2>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-2 text-sm text-[#1C1C1E] hover:text-[#FF6B35] transition-colors"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]" />
                        {service.shortTitle}
                        <span className="text-zinc-400">
                          — {service.priceRange}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Map */}
              <div className="overflow-hidden rounded-lg border border-[#E8E4DE]">
                {/* TODO: Replace with actual Google Maps embed URL */}
                <iframe
                  title={`Directions from ${location.city} to ${siteConfig.name}`}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3465.5!2d-95.3208!3d29.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQxJzE4LjYiTiA5NcKwMTknMTQuOSJX!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Shop Info */}
              <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                <h3 className="text-lg font-bold text-[#1C1C1E]">
                  {siteConfig.name}
                </h3>
                <div className="mt-3 space-y-2 text-sm text-zinc-700">
                  <p>{siteConfig.address.full}</p>
                  <p>
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="font-medium text-[#FF6B35] hover:underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-[#FF6B35] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
                <dl className="mt-4 border-t border-[#E8E4DE] pt-4 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-zinc-500">Mon–Fri</dt>
                    <dd className="font-medium text-[#1C1C1E]">
                      {siteConfig.hours.weekday}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-zinc-500">Saturday</dt>
                    <dd className="font-medium text-[#1C1C1E]">
                      {siteConfig.hours.saturday}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-zinc-500">Sunday</dt>
                    <dd className="font-medium text-[#1C1C1E]">
                      {siteConfig.hours.sunday}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* CTA */}
              <div className="rounded-lg bg-[#1C1C1E] p-6 text-center">
                <h3 className="text-lg font-heading text-white-steel">
                  Ready to Book?
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Schedule your service or call us today.
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  <Link href="/contact" className="btn-primary w-full">
                    Schedule Service
                  </Link>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="btn-secondary w-full"
                  >
                    Call {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
