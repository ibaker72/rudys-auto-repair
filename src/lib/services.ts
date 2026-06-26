export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  priceRange: string;
  duration: string;
  icon: string;
  features: string[];
  faq: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "oil-change",
    title: "Oil Change Service in Houston, TX",
    shortTitle: "Oil Change",
    description:
      "Conventional, synthetic blend, and full synthetic oil changes with filter replacement. Most vehicles done in 30 minutes.",
    longDescription:
      "Regular oil changes are the single most important thing you can do to extend your engine's life. At Rudy's, we use quality filters and the exact oil weight your manufacturer recommends — not whatever's cheapest. We check your air filter, tire pressure, and fluid levels at no extra charge because that's how a shop should operate.",
    priceRange: "$35 – $85",
    duration: "30 min",
    icon: "Droplets",
    features: [
      "Conventional, synthetic blend, or full synthetic",
      "OEM-spec oil filter included",
      "21-point courtesy inspection",
      "Fluid top-off at no charge",
      "Tire pressure check and adjust",
    ],
    faq: [
      {
        question: "How often should I change my oil?",
        answer:
          "Most modern vehicles run well on 5,000–7,500 mile intervals with synthetic oil. We'll tell you what your specific vehicle needs — not push you into unnecessary 3,000-mile changes.",
      },
      {
        question: "Do you use OEM parts?",
        answer:
          "We use OEM-equivalent or better. Same spec, same fit, often from the same manufacturer — without the dealer markup.",
      },
    ],
  },
  {
    slug: "brake-repair",
    title: "Brake Repair & Replacement in Houston, TX",
    shortTitle: "Brakes",
    description:
      "Brake pad replacement, rotor resurfacing and replacement, brake fluid flush, and complete brake system diagnosis.",
    longDescription:
      "Squealing, grinding, or a soft pedal? Don't wait. Brake problems only get more expensive the longer you drive on them. We'll inspect your entire brake system — pads, rotors, calipers, lines, and fluid — and give you an honest assessment. If your pads have life left, we'll tell you. We don't sell work you don't need.",
    priceRange: "$150 – $450 per axle",
    duration: "1–2 hours",
    icon: "CircleDot",
    features: [
      "Ceramic and semi-metallic pad options",
      "Rotor measurement and resurfacing",
      "Brake fluid flush and bleed",
      "Caliper inspection and rebuild",
      "Brake line inspection",
    ],
    faq: [
      {
        question: "How do I know if I need new brakes?",
        answer:
          "Squealing or grinding noise, vibration when braking, a soft or spongy pedal, or your car pulling to one side. Any of these warrant an inspection.",
      },
      {
        question: "Can you resurface my rotors instead of replacing?",
        answer:
          "If they're above minimum thickness and not warped, absolutely. We measure every rotor — resurfacing saves you money when it's safe to do so.",
      },
    ],
  },
  {
    slug: "engine-diagnostics",
    title: "Check Engine Light & Diagnostics in Houston, TX",
    shortTitle: "Diagnostics",
    description:
      "Full OBD-II diagnostics, electrical system testing, and engine performance analysis. We find the actual problem, not just read codes.",
    longDescription:
      "A check engine light doesn't mean your engine is dying — but it does mean something needs attention. Big box stores will read your code for free, but reading a code isn't diagnosing a problem. We use professional-grade scan tools, oscilloscopes, and old-fashioned know-how to trace symptoms to root causes. You get a clear explanation of what's wrong and what it costs to fix — before we touch anything.",
    priceRange: "$95 – $150",
    duration: "45 min – 1.5 hours",
    icon: "Activity",
    features: [
      "Professional OBD-II scan (not just code reading)",
      "Live data stream analysis",
      "Electrical system testing",
      "Emissions pre-check",
      "Written diagnosis with repair estimate",
    ],
    faq: [
      {
        question: "Is the check engine light serious?",
        answer:
          "It can range from a loose gas cap to a failing catalytic converter. The light itself doesn't tell you severity — the diagnostic does. Don't ignore it, but don't panic either.",
      },
      {
        question: "Do you charge for diagnostics if I get the repair done?",
        answer:
          "We apply the diagnostic fee toward the repair cost if you choose to have us do the work.",
      },
    ],
  },
  {
    slug: "ac-repair",
    title: "Auto AC Repair & Recharge in Houston, TX",
    shortTitle: "AC Repair",
    description:
      "AC system diagnosis, refrigerant recharge, compressor replacement, and full climate control repair. Houston heat demands working AC.",
    longDescription:
      "In Houston, your AC isn't a luxury — it's survival equipment. If your system is blowing warm, cycling on and off, or making noise, we'll pressure-test the system, check for leaks with UV dye, and get you cold again. We stock R-134a and R-1234yf for newer vehicles. No guesswork, no unnecessary compressor replacements.",
    priceRange: "$75 – $800",
    duration: "1–3 hours",
    icon: "Snowflake",
    features: [
      "Leak detection with UV dye",
      "Refrigerant recovery and recharge",
      "Compressor diagnosis and replacement",
      "Condenser and evaporator service",
      "Cabin air filter replacement",
    ],
    faq: [
      {
        question: "Why does my AC blow cold then warm?",
        answer:
          "Usually a low refrigerant charge from a slow leak, or a cycling compressor clutch. Both are diagnosable and repairable — bring it in before summer hits full force.",
      },
      {
        question: "How much does an AC recharge cost?",
        answer:
          "A straightforward recharge with no leaks runs $75–$150 depending on refrigerant type. If there's a leak, we'll find it and quote the repair separately.",
      },
    ],
  },
  {
    slug: "transmission-service",
    title: "Transmission Repair & Service in Houston, TX",
    shortTitle: "Transmission",
    description:
      "Transmission fluid service, filter replacement, diagnostic, and repair for automatic and manual transmissions.",
    longDescription:
      "Transmission repairs are expensive — but they're even more expensive when you wait. Slipping gears, harsh shifts, delayed engagement, or a burning smell all mean your transmission needs attention now. We service automatics, manuals, and CVTs. Fluid exchanges, filter replacements, and full rebuilds — we'll tell you exactly what level of service your transmission actually needs.",
    priceRange: "$150 – $3,500",
    duration: "2–8 hours",
    icon: "Cog",
    features: [
      "Fluid exchange (not just a drain-and-fill)",
      "Filter and gasket replacement",
      "Electronic solenoid testing",
      "Torque converter evaluation",
      "Full transmission rebuild available",
    ],
    faq: [
      {
        question: "How often should transmission fluid be changed?",
        answer:
          "Every 30,000–60,000 miles for most vehicles. Check your owner's manual — 'lifetime' fluid is a myth. Fluid breaks down, and fresh fluid extends transmission life significantly.",
      },
      {
        question: "Is it worth rebuilding a transmission?",
        answer:
          "Often yes — a quality rebuild costs significantly less than a new transmission and can last just as long. We'll give you an honest comparison so you can decide.",
      },
    ],
  },
  {
    slug: "tire-service",
    title: "Tire Service, Rotation & Alignment in Houston, TX",
    shortTitle: "Tires",
    description:
      "Tire installation, rotation, balancing, flat repair, and four-wheel alignment. We carry all major brands.",
    longDescription:
      "Tires are your only contact with the road. Worn, underinflated, or misaligned tires cost you fuel economy, ride quality, and safety. We sell all major brands at competitive prices, mount and balance on-site, and do four-wheel alignments with a modern Hunter machine. Need a flat patched? We'll fix it while you wait if the puncture is repairable.",
    priceRange: "$25 – $200 per tire + alignment $89",
    duration: "30 min – 1.5 hours",
    icon: "Circle",
    features: [
      "All major tire brands available",
      "Mount, balance, and install",
      "Four-wheel alignment (Hunter equipment)",
      "Flat repair and plug/patch",
      "Tire rotation and pressure adjustment",
    ],
    faq: [
      {
        question: "How often should I rotate my tires?",
        answer:
          "Every 5,000–7,500 miles, or with every oil change. Regular rotation evens out wear and extends tire life by thousands of miles.",
      },
      {
        question: "How do I know if I need an alignment?",
        answer:
          "If your car pulls to one side, the steering wheel is off-center, or you see uneven tire wear — you need an alignment. Also recommended after hitting a significant pothole or curb.",
      },
    ],
  },
  {
    slug: "state-inspection",
    title: "Texas State Inspection in Houston, TX",
    shortTitle: "State Inspection",
    description:
      "Official Texas state vehicle inspection station. Quick, no-appointment-needed inspections. Pass or we'll tell you exactly what to fix.",
    longDescription:
      "We're a licensed Texas state inspection station. Drive in, no appointment needed. Inspections take about 20 minutes. If your vehicle doesn't pass, we'll explain exactly what failed and give you a fair quote to fix it — no pressure. Get it done here and save a trip.",
    priceRange: "$7.50 (state fee) + $18.50",
    duration: "20 min",
    icon: "ClipboardCheck",
    features: [
      "Official Texas inspection station",
      "No appointment needed",
      "Safety and emissions testing",
      "Same-day fail repairs available",
      "Inspection sticker issued on-site",
    ],
    faq: [
      {
        question: "What does a Texas state inspection check?",
        answer:
          "Brakes, tires, lights, horn, mirrors, windshield wipers, steering, exhaust system, and emissions (in applicable counties). Houston is in an emissions-testing county.",
      },
      {
        question: "What if my car fails inspection?",
        answer:
          "We'll tell you exactly what failed and quote the repair. Fix it here and we'll re-inspect at no additional inspection fee.",
      },
    ],
  },
  {
    slug: "electrical-repair",
    title: "Auto Electrical Repair in Houston, TX",
    shortTitle: "Electrical",
    description:
      "Battery testing and replacement, alternator repair, starter diagnosis, wiring repair, and full electrical system service.",
    longDescription:
      "Modern vehicles run on dozens of electronic modules and miles of wiring. When something goes wrong — dead battery, no-start, flickering lights, parasitic drain — you need a shop that can actually trace circuits, not just throw parts at it. We test batteries, alternators, and starters on professional equipment and trace electrical faults with wiring diagrams and a multimeter.",
    priceRange: "$50 – $600",
    duration: "30 min – 3 hours",
    icon: "Zap",
    features: [
      "Battery load testing and replacement",
      "Alternator output testing",
      "Starter motor diagnosis",
      "Parasitic draw testing",
      "Wiring repair and harness work",
    ],
    faq: [
      {
        question: "How do I know if it's my battery or alternator?",
        answer:
          "If the car won't start at all, it's usually the battery. If it starts but dies while driving, or lights dim while running, the alternator is more likely. We test both in minutes.",
      },
      {
        question: "How long do car batteries last in Houston?",
        answer:
          "Houston heat kills batteries faster — expect 3–4 years instead of the 5+ you'd get in cooler climates. We'll test yours for free anytime.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
