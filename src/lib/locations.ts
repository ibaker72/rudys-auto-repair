export interface Location {
  slug: string;
  city: string;
  state: string;
  description: string;
  landmarks: string[];
  neighborhoods: string[];
  directions: string;
  driveTime: string;
}

export const locations: Location[] = [
  {
    slug: "houston",
    city: "Houston",
    state: "TX",
    description:
      "Our shop sits on Telephone Rd in southeast Houston — easy access from I-45, the Gulf Freeway, and Loop 610. Whether you're coming from the Third Ward, Gulfgate, or Hobby Airport area, we're a straight shot down Telephone.",
    landmarks: [
      "Hobby Airport",
      "Gulfgate Shopping Center",
      "University of Houston",
      "NRG Stadium",
    ],
    neighborhoods: [
      "Gulfgate",
      "Park Place",
      "South Park",
      "Sunnyside",
      "Third Ward",
      "Eastwood",
      "Magnolia Park",
    ],
    directions:
      "From Downtown: Take I-45 South to the Telephone Rd exit, head south ~3 miles. From I-610 East: Exit Telephone Rd, head south ~1.5 miles.",
    driveTime: "Home base",
  },
  {
    slug: "pasadena",
    city: "Pasadena",
    state: "TX",
    description:
      "Just east of our shop across the Ship Channel. Pasadena residents — from Strawberry Mall to Sam Rayburn High School — are a quick 10-minute drive from honest auto repair that doesn't charge Baytown prices.",
    landmarks: [
      "Pasadena Town Square",
      "Armand Bayou Nature Center",
      "San Jacinto Monument",
      "Strawberry Mall",
    ],
    neighborhoods: [
      "Strawberry Mall area",
      "South Shaver",
      "Pasadena Gardens",
      "Red Bluff",
    ],
    directions:
      "From Pasadena: Take SH-225 West to I-45 North, exit Telephone Rd south. Or take Red Bluff Rd west to Telephone Rd. About 10 minutes.",
    driveTime: "~10 min",
  },
  {
    slug: "south-houston",
    city: "South Houston",
    state: "TX",
    description:
      "South Houston is practically in our backyard. If you're near Spencer Highway or the South Houston Intermediate area, we're less than 5 minutes up Telephone Rd. No reason to drive farther for quality work.",
    landmarks: [
      "South Houston City Hall",
      "Spencer Highway corridor",
      "Pasadena ISD schools",
    ],
    neighborhoods: [
      "College Park",
      "Spencer Highway area",
      "Edgebrook",
    ],
    directions:
      "From South Houston: Head north on Telephone Rd. We're about 5 minutes north of Spencer Highway, on the right side.",
    driveTime: "~5 min",
  },
  {
    slug: "pearland",
    city: "Pearland",
    state: "TX",
    description:
      "Pearland is growing fast and so are the dealer prices out there. Drive 15 minutes north on SH-288 or I-45 and get independent shop pricing with dealer-quality work. Your wallet will thank you.",
    landmarks: [
      "Pearland Town Center",
      "Shadow Creek Ranch",
      "Silverlake community",
      "Pearland Parkway",
    ],
    neighborhoods: [
      "Shadow Creek Ranch",
      "Silverlake",
      "Southdown",
      "Pearland Town Center area",
    ],
    directions:
      "From Pearland: Take SH-288 North to I-610 East, exit Telephone Rd south. Or take I-45 North to Telephone Rd. About 15 minutes.",
    driveTime: "~15 min",
  },
  {
    slug: "bellaire",
    city: "Bellaire",
    state: "TX",
    description:
      "Bellaire residents often get steered toward Galleria-area dealers with Galleria-area prices. We're 20 minutes southeast with the same certifications, better prices, and mechanics who actually explain what they're doing.",
    landmarks: [
      "Bellaire City Hall",
      "Evelyn's Park",
      "Bellaire Triangle",
      "Meyerland Plaza",
    ],
    neighborhoods: [
      "Bellaire proper",
      "Meyerland",
      "Westbury",
    ],
    directions:
      "From Bellaire: Take I-610 South to I-45 South, exit Telephone Rd. Or take Bellaire Blvd east to 610. About 20 minutes.",
    driveTime: "~20 min",
  },
  {
    slug: "missouri-city",
    city: "Missouri City",
    state: "TX",
    description:
      "Missouri City and Sienna Plantation residents — skip the Fort Bend markup. We're worth the 20-minute drive on US-90A for transparent pricing and ASE-certified service on any make and model.",
    landmarks: [
      "Sienna Plantation",
      "Missouri City Community Center",
      "Quail Valley",
    ],
    neighborhoods: [
      "Sienna Plantation",
      "Quail Valley",
      "Lake Olympia",
      "Riverstone",
    ],
    directions:
      "From Missouri City: Take US-90A East to SH-288 North, connect to I-610 East, exit Telephone Rd. About 20–25 minutes.",
    driveTime: "~20–25 min",
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
