/**
 * Shared types for the business configuration system.
 *
 * The platform is architected as a reusable "Tweak & Build" vertical product:
 * every shop-specific value lives in a BusinessConfig object so the same
 * codebase can power mechanic, transmission, brake, tire, or fleet shops by
 * swapping a single config file.
 */

export interface BusinessHours {
  /** 0 = Sunday ... 6 = Saturday */
  day: string;
  open: string | null;
  close: string | null;
  closed?: boolean;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  yelp?: string;
  google?: string;
}

export interface ServiceArea {
  slug: string;
  city: string;
  state: string;
  /** Short, human description used in local SEO copy. */
  blurb: string;
  /** Approximate drive context for local-intent content. */
  driveTime?: string;
  neighborhoods?: string[];
}

export interface ServiceCategory {
  slug: string;
  name: string;
  shortName: string;
  /** One-liner used on cards and grids. */
  tagline: string;
  /** Lucide-style icon key resolved by the ServiceCard component. */
  icon: string;
  /** Common customer-facing symptoms. */
  symptoms: string[];
  inspection: string[];
  process: string[];
  faq: { q: string; a: string }[];
  /** SEO-oriented intro paragraph. */
  overview: string;
  related: string[];
  /** Typical price framing — kept vague & honest, never a hard quote. */
  priceNote?: string;
  popular?: boolean;
}

export interface SeoDefaults {
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string[];
  ogImage: string;
}

export interface BusinessConfig {
  /** Stable id used as the default location key in the database. */
  id: string;
  name: string;
  legalName: string;
  tagline: string;
  vertical: string;
  yearFounded: number;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    lat: number;
    lng: number;
  };
  phone: string;
  phoneRaw: string;
  email: string;
  hours: BusinessHours[];
  social: SocialLinks;
  reviewUrl: string;
  mapsUrl: string;
  directionsUrl: string;
  serviceAreas: ServiceArea[];
  services: ServiceCategory[];
  seo: SeoDefaults;
  /** Differentiators surfaced in the trust bar / "why choose us". */
  trustPoints: { title: string; description: string; icon: string }[];
  guarantees: string[];
}
