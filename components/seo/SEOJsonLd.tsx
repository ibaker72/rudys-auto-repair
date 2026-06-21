import { RUDYS, fullAddress } from "@/lib/business/rudys";
import { env } from "@/lib/env";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const dayMap: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

function to24h(t: string | null): string | undefined {
  if (!t) return undefined;
  const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return undefined;
  let h = parseInt(m[1], 10);
  const min = m[2];
  const ap = m[3].toUpperCase();
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}

/** LocalBusiness / AutoRepair schema for the site (rendered site-wide). */
export function LocalBusinessJsonLd() {
  const openingHours = RUDYS.hours
    .filter((h) => !h.closed && h.open && h.close)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dayMap[h.day],
      opens: to24h(h.open),
      closes: to24h(h.close),
    }));

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        "@id": `${env.siteUrl}/#business`,
        name: RUDYS.legalName,
        alternateName: RUDYS.name,
        description: RUDYS.seo.defaultDescription,
        url: env.siteUrl,
        telephone: `+1${RUDYS.phoneRaw}`,
        email: RUDYS.email,
        image: `${env.siteUrl}${RUDYS.seo.ogImage}`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: RUDYS.address.street,
          addressLocality: RUDYS.address.city,
          addressRegion: RUDYS.address.state,
          postalCode: RUDYS.address.zip,
          addressCountry: RUDYS.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: RUDYS.address.lat,
          longitude: RUDYS.address.lng,
        },
        openingHoursSpecification: openingHours,
        areaServed: RUDYS.serviceAreas.map((a) => ({
          "@type": "City",
          name: `${a.city}, ${a.state}`,
        })),
        sameAs: Object.values(RUDYS.social).filter(Boolean),
      }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: name,
        name,
        description,
        url: `${env.siteUrl}/services/${slug}`,
        provider: {
          "@type": "AutoRepair",
          name: RUDYS.legalName,
          telephone: `+1${RUDYS.phoneRaw}`,
          address: fullAddress(),
        },
        areaServed: RUDYS.serviceAreas.map((a) => `${a.city}, ${a.state}`),
      }}
    />
  );
}

export function FaqJsonLd({ faq }: { faq: { q: string; a: string }[] }) {
  if (!faq.length) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${env.siteUrl}${it.url}`,
        })),
      }}
    />
  );
}
