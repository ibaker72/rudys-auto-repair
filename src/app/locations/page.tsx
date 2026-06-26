import { generateSeo } from "@/lib/seo";
import { locations } from "@/lib/locations";
import { siteConfig } from "@/lib/site.config";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LocationCard } from "@/components/location-card";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return generateSeo({
    title: "Service Areas | Rudy's Auto Repair Houston, TX",
    description: `${siteConfig.name} serves Houston, Pasadena, South Houston, Pearland, Bellaire, Missouri City, and surrounding areas. Find auto repair near you.`,
    path: "/locations",
  });
}

export default function LocationsPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Service Areas", url: "/locations" },
  ];

  return (
    <>
      {/* Breadcrumbs */}
      <section className="bg-[#1C1C1E] border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </section>

      {/* Hero */}
      <section className="bg-[#1C1C1E] section-padding">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="badge">Service Areas</span>
          <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl">
            Auto Repair <span className="text-[#FF6B35]">Near You</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Located on Telephone Rd in southeast Houston, we serve drivers across
            the metro. Find your city below for directions and drive time.
          </p>
        </div>
      </section>

      {/* Location Grid */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#FF6B35]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading text-white md:text-4xl">
            Don&apos;t See Your City?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            We serve the entire Houston metro. Give us a call and we&apos;ll let
            you know how close you are.
          </p>
          <div className="mt-8">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#1C1C1E] transition-colors hover:bg-[#E8E4DE]"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
