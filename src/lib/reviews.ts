export interface Review {
  author: string;
  rating: number;
  body: string;
  date: string;
  vehicle?: string;
  service?: string;
}

export const reviews: Review[] = [
  {
    author: "Maria Gonzalez",
    rating: 5,
    body: "Took my 2018 Camry in for a check engine light. They diagnosed it in under an hour, showed me exactly what was wrong on their scan tool, and the repair cost less than the dealer quoted over the phone. Honest shop — hard to find.",
    date: "2025-01-15",
    vehicle: "2018 Toyota Camry",
    service: "Engine Diagnostics",
  },
  {
    author: "James Mitchell",
    rating: 5,
    body: "AC went out mid-July. If you live in Houston you know that's an emergency. Rudy got me in same day, found a leak in the condenser, and had it fixed by end of day. Cold air again. These guys are legit.",
    date: "2025-02-20",
    vehicle: "2015 Ford F-150",
    service: "AC Repair",
  },
  {
    author: "Sandra Nguyen",
    rating: 5,
    body: "Finally found a mechanic I trust. They told me my brakes still had 40% life left when the other shop said I needed new ones immediately. Saved me $400 and earned a customer for life.",
    date: "2025-03-08",
    vehicle: "2020 Honda CR-V",
    service: "Brake Inspection",
  },
  {
    author: "Robert Williams",
    rating: 5,
    body: "Transmission was slipping on my truck. They did a thorough diagnosis, showed me the fluid condition, and did a full service instead of pushing a rebuild I didn't need. Shifts smooth now. Fair price too.",
    date: "2025-04-12",
    vehicle: "2016 Chevy Silverado",
    service: "Transmission Service",
  },
  {
    author: "Ashley Turner",
    rating: 4,
    body: "Quick oil change and state inspection, both done in about 45 minutes. Waiting area could use some upgrades but the service itself was excellent. They even topped off my coolant for free.",
    date: "2025-05-03",
    vehicle: "2021 Hyundai Elantra",
    service: "Oil Change & Inspection",
  },
  {
    author: "David Patel",
    rating: 5,
    body: "My car wouldn't start — thought it was the battery but turned out to be a parasitic drain. They traced it to a faulty door latch module. Nobody else would have found that. Skilled electricians here.",
    date: "2025-06-18",
    vehicle: "2017 BMW 328i",
    service: "Electrical Repair",
  },
  {
    author: "Linda Ramirez",
    rating: 5,
    body: "Brought both our family cars here now. They remember your name, your car, and what was done last time. That personal touch matters. Also, their prices are posted — no surprises on the bill.",
    date: "2025-07-22",
    vehicle: "2019 Toyota Highlander",
    service: "General Maintenance",
  },
  {
    author: "Marcus Johnson",
    rating: 5,
    body: "Needed four new tires and an alignment. They price-matched the online quote I found, installed everything same day, and the alignment is spot-on. Steering wheel perfectly centered now.",
    date: "2025-08-14",
    vehicle: "2022 Dodge Charger",
    service: "Tire Service",
  },
];

export function getAverageRating(): string {
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return avg.toFixed(1);
}
