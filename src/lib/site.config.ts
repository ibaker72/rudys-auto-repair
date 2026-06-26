export const siteConfig = {
  name: "Rudy's Auto Repair",
  tagline: "Honest Work. Fair Prices. Every Time.",
  description:
    "Full-service auto repair in Houston, TX. ASE-certified mechanics, transparent pricing, and same-day service on most repairs. Family-owned since 2024.",
  url: "https://rudysautorepair.com",
  ogImage: "/og-default.jpg",
  phone: "(713) 555-0187",
  phoneRaw: "+17135550187",
  email: "service@rudysautorepair.com",
  bookingEmail: "bookings@rudysautorepair.com",
  address: {
    street: "4821 Telephone Rd",
    city: "Houston",
    state: "TX",
    zip: "77087",
    full: "4821 Telephone Rd, Houston, TX 77087",
  },
  geo: {
    lat: 29.6885,
    lng: -95.3208,
  },
  hours: {
    weekday: "7:00 AM – 6:00 PM",
    saturday: "8:00 AM – 3:00 PM",
    sunday: "Closed",
    structured: [
      { days: "Mo-Fr", open: "07:00", close: "18:00" },
      { days: "Sa", open: "08:00", close: "15:00" },
    ],
  },
  social: {
    google:
      "https://www.google.com/maps/place/Rudys+Auto+Repair",
    facebook: "https://facebook.com/rudysautorepair",
    yelp: "https://yelp.com/biz/rudys-auto-repair-houston",
    instagram: "https://instagram.com/rudysautorepair",
  },
  established: 2024,
  certifications: ["ASE Certified", "State Inspection Station", "AAA Approved"],
  paymentMethods: ["Cash", "Visa", "Mastercard", "Discover", "American Express", "Financing Available"],
  warranty: "24-month / 24,000-mile warranty on all parts and labor",
  priceRange: "$$",
  serviceAreas: [
    "Houston",
    "Pasadena",
    "South Houston",
    "Pearland",
    "Bellaire",
    "West University Place",
    "Missouri City",
    "Stafford",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
