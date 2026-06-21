import type { BusinessConfig } from "./types";
import { SERVICES } from "./services";
import { SERVICE_AREAS } from "./areas";

/**
 * Single source of truth for Rudy's Auto Repair.
 *
 * Public values can be overridden via NEXT_PUBLIC_* env vars so the same build
 * can be re-skinned per shop without code changes (Tweak & Build vertical).
 * Never hardcode business info elsewhere — import from here.
 */
export const RUDYS: BusinessConfig = {
  id: "rudys-clifton",
  name: "Rudy's Auto Repair",
  legalName: "Rudy's Auto Repair LLC",
  tagline: "Honest auto repair you can count on — right here in Clifton, NJ.",
  vertical: "Auto Repair Shop",
  yearFounded: 2009,
  address: {
    street: "264 Clifton Ave",
    city: "Clifton",
    state: "NJ",
    zip: "07011",
    country: "US",
    lat: 40.8709,
    lng: -74.1635,
  },
  phone: process.env.NEXT_PUBLIC_RUDYS_PHONE || "(973) 555-0142",
  phoneRaw: (process.env.NEXT_PUBLIC_RUDYS_PHONE || "(973) 555-0142").replace(/[^\d]/g, ""),
  email: process.env.NEXT_PUBLIC_RUDYS_EMAIL || "service@rudysautorepair.com",
  hours: [
    { day: "Monday", open: "8:00 AM", close: "6:00 PM" },
    { day: "Tuesday", open: "8:00 AM", close: "6:00 PM" },
    { day: "Wednesday", open: "8:00 AM", close: "6:00 PM" },
    { day: "Thursday", open: "8:00 AM", close: "6:00 PM" },
    { day: "Friday", open: "8:00 AM", close: "6:00 PM" },
    { day: "Saturday", open: "8:00 AM", close: "2:00 PM" },
    { day: "Sunday", open: null, close: null, closed: true },
  ],
  social: {
    facebook: "https://facebook.com/rudysautorepair",
    instagram: "https://instagram.com/rudysautorepair",
    google: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "https://maps.google.com/?q=264+Clifton+Ave+Clifton+NJ+07011",
  },
  reviewUrl:
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "https://g.page/r/rudys-auto-repair/review",
  mapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
    "https://maps.google.com/?q=264+Clifton+Ave+Clifton+NJ+07011",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=264+Clifton+Ave+Clifton+NJ+07011",
  serviceAreas: SERVICE_AREAS,
  services: SERVICES,
  trustPoints: [
    {
      title: "Local Clifton Shop",
      description: "Family-owned and rooted in the community since 2009.",
      icon: "map-pin",
    },
    {
      title: "Honest Estimates",
      description: "Clear, written estimates before any work begins — no surprises.",
      icon: "file-check",
    },
    {
      title: "Fast Diagnostics",
      description: "Professional scan tools to find the real problem quickly.",
      icon: "gauge",
    },
    {
      title: "Repair Updates",
      description: "Track your repair status and approve work from your phone.",
      icon: "bell",
    },
    {
      title: "Maintenance Tracking",
      description: "We remind you when service is due so you never miss it.",
      icon: "calendar-check",
    },
  ],
  guarantees: [
    "Written estimates before any work begins",
    "Quality parts backed by our workmanship warranty",
    "ASE-minded technicians who explain it in plain English",
    "Photos and updates throughout your repair",
  ],
  seo: {
    titleTemplate: "%s | Rudy's Auto Repair — Clifton, NJ",
    defaultTitle: "Rudy's Auto Repair | Honest Auto Repair in Clifton, NJ",
    defaultDescription:
      "Rudy's Auto Repair in Clifton, NJ offers honest, high-quality auto repair — brakes, oil changes, check engine light diagnostics, A/C, and more. Request an appointment online or call today.",
    keywords: [
      "auto repair Clifton NJ",
      "mechanic Clifton NJ",
      "brake repair Clifton",
      "oil change Clifton NJ",
      "check engine light Clifton",
      "car repair Passaic County",
    ],
    ogImage: "/og/rudys-og.jpg",
  },
};

/** Convenience helpers used across the app. */
export function getService(slug: string) {
  return RUDYS.services.find((s) => s.slug === slug);
}

export function getArea(slug: string) {
  return RUDYS.serviceAreas.find((a) => a.slug === slug);
}

export function fullAddress() {
  const a = RUDYS.address;
  return `${a.street}, ${a.city}, ${a.state} ${a.zip}`;
}

export function telHref() {
  return `tel:+1${RUDYS.phoneRaw}`;
}

export function smsHref() {
  return `sms:+1${RUDYS.phoneRaw}`;
}
