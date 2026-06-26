import { siteConfig } from "./site.config";
import type { Service } from "./services";

export function autoRepairSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.lat,
      longitude: siteConfig.geo.lng,
    },
    openingHoursSpecification: siteConfig.hours.structured.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.split("-").length > 1
        ? expandDays(h.days)
        : [h.days],
      opens: h.open,
      closes: h.close,
    })),
    priceRange: siteConfig.priceRange,
    paymentAccepted: siteConfig.paymentMethods.join(", "),
    currenciesAccepted: "USD",
    areaServed: siteConfig.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
      "@id": `https://en.wikipedia.org/wiki/${city.replace(/ /g, "_")},_Texas`,
    })),
    sameAs: [
      siteConfig.social.google,
      siteConfig.social.facebook,
      siteConfig.social.yelp,
      siteConfig.social.instagram,
    ],
    image: `${siteConfig.url}/og-default.jpg`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "AutoRepair",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.zip,
      },
    },
    areaServed: siteConfig.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    offers: {
      "@type": "Offer",
      price: service.priceRange,
      priceCurrency: "USD",
    },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}

export function localBusinessSchema(city: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: `${siteConfig.name} — Serving ${city}, TX`,
    description: `Professional auto repair services for ${city}, TX residents. ASE-certified mechanics, transparent pricing, and same-day service.`,
    url: `${siteConfig.url}/locations/${city.toLowerCase().replace(/ /g, "-")}`,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
    },
    areaServed: {
      "@type": "City",
      name: city,
    },
  };
}

export function reviewSchema(reviews: {
  author: string;
  rating: number;
  body: string;
  date: string;
}[]) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: siteConfig.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: String(reviews.length),
      bestRating: "5",
      worstRating: "1",
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
      },
      reviewBody: r.body,
      datePublished: r.date,
    })),
  };
}

function expandDays(range: string): string[] {
  const dayMap: Record<string, string> = {
    Mo: "Monday",
    Tu: "Tuesday",
    We: "Wednesday",
    Th: "Thursday",
    Fr: "Friday",
    Sa: "Saturday",
    Su: "Sunday",
  };
  const allDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const [start, end] = range.split("-");
  const startIdx = allDays.indexOf(start);
  const endIdx = allDays.indexOf(end);
  return allDays.slice(startIdx, endIdx + 1).map((d) => dayMap[d]);
}
