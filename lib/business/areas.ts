import type { ServiceArea } from "./types";

/**
 * Service-area definitions powering /areas/[slug] local SEO landing pages.
 * Each entry has unique, location-specific copy to avoid thin/duplicate pages.
 */
export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: "clifton-nj",
    city: "Clifton",
    state: "NJ",
    blurb:
      "Rudy's Auto Repair is your neighborhood shop on Clifton Ave, serving Clifton drivers with honest diagnostics, fair estimates, and quality repairs.",
    driveTime: "We're right here in Clifton on Clifton Ave.",
    neighborhoods: ["Botany Village", "Athenia", "Lakeview", "Richfield", "Allwood"],
  },
  {
    slug: "paterson-nj",
    city: "Paterson",
    state: "NJ",
    blurb:
      "Paterson drivers trust Rudy's for brake repair, oil changes, check engine light diagnostics, and dependable service just minutes away in Clifton.",
    driveTime: "A short drive from Paterson down Main Ave.",
    neighborhoods: ["Downtown", "Eastside", "Hillcrest", "Lakeview"],
  },
  {
    slug: "passaic-nj",
    city: "Passaic",
    state: "NJ",
    blurb:
      "From quick oil changes to engine diagnostics, Passaic customers count on Rudy's Auto Repair for transparent, reliable service close to home.",
    driveTime: "Minutes from Passaic via Main Ave.",
    neighborhoods: ["Downtown Passaic", "Third Ward", "Passaic Park"],
  },
  {
    slug: "woodland-park-nj",
    city: "Woodland Park",
    state: "NJ",
    blurb:
      "Woodland Park drivers choose Rudy's for honest auto repair — brakes, suspension, A/C, and full diagnostics with no surprises.",
    driveTime: "Just east on Browertown Rd from Woodland Park.",
    neighborhoods: ["Rifle Camp", "Mountain Way"],
  },
  {
    slug: "nutley-nj",
    city: "Nutley",
    state: "NJ",
    blurb:
      "Nutley customers rely on Rudy's Auto Repair for trustworthy maintenance and repairs that keep their vehicles safe and dependable.",
    driveTime: "A quick trip from Nutley via Centre St.",
    neighborhoods: ["Yantacaw", "Spring Garden", "Franklin"],
  },
  {
    slug: "montclair-nj",
    city: "Montclair",
    state: "NJ",
    blurb:
      "Montclair drivers get dealership-quality auto repair without the dealership markup at Rudy's Auto Repair in nearby Clifton.",
    driveTime: "A short drive from Montclair via Bloomfield Ave.",
    neighborhoods: ["Upper Montclair", "Watchung Plaza", "South End"],
  },
  {
    slug: "bloomfield-nj",
    city: "Bloomfield",
    state: "NJ",
    blurb:
      "Bloomfield customers trust Rudy's for everything from oil changes to engine and transmission service, all with honest estimates.",
    driveTime: "Minutes from Bloomfield via Bloomfield Ave.",
    neighborhoods: ["Brookdale", "Watsessing", "Bloomfield Center"],
  },
  {
    slug: "garfield-nj",
    city: "Garfield",
    state: "NJ",
    blurb:
      "Garfield drivers count on Rudy's Auto Repair for fast diagnostics and quality repairs that get them back on the road quickly.",
    driveTime: "A quick trip from Garfield over the Passaic River.",
    neighborhoods: ["Belmont", "Plauderville", "Outwater"],
  },
  {
    slug: "elmwood-park-nj",
    city: "Elmwood Park",
    state: "NJ",
    blurb:
      "Elmwood Park customers choose Rudy's for reliable brake, tire, and engine service backed by honest communication and fair pricing.",
    driveTime: "Close by from Elmwood Park via Market St.",
    neighborhoods: ["River Drive", "Gilbert Ave"],
  },
  {
    slug: "lodi-nj",
    city: "Lodi",
    state: "NJ",
    blurb:
      "Lodi drivers rely on Rudy's Auto Repair for dependable maintenance, repairs, and clear repair updates they can trust.",
    driveTime: "A short drive from Lodi via Main St.",
    neighborhoods: ["Lodi Center", "Westside"],
  },
  {
    slug: "wayne-nj",
    city: "Wayne",
    state: "NJ",
    blurb:
      "Wayne customers make the short trip to Rudy's for honest, high-quality auto repair and friendly, knowledgeable service.",
    driveTime: "A short drive from Wayne via Route 46.",
    neighborhoods: ["Packanack Lake", "Pines Lake", "Preakness"],
  },
];
