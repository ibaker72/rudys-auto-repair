import type { ServiceCategory } from "./types";

/**
 * Service catalog for Rudy's Auto Repair. Each entry powers a dedicated
 * SEO-optimized landing page at /services/[slug] plus the homepage grid.
 * Content is structured for local intent and conversion (symptoms → process
 * → trust → CTA).
 */
export const SERVICES: ServiceCategory[] = [
  {
    slug: "brake-repair",
    name: "Brake Repair & Service",
    shortName: "Brake Repair",
    tagline: "Pads, rotors, calipers & brake lines done right.",
    icon: "disc",
    popular: true,
    overview:
      "Your brakes are the most important safety system on your vehicle. At Rudy's Auto Repair in Clifton, NJ, we perform complete brake inspections and repairs — from squealing pads to a soft pedal — with honest estimates and parts that match your driving.",
    symptoms: [
      "Squealing or grinding when braking",
      "Soft, spongy, or sinking brake pedal",
      "Vibration or pulsing through the pedal",
      "Vehicle pulls to one side when stopping",
      "Brake warning light is on",
      "Longer stopping distances",
    ],
    inspection: [
      "Measure pad and rotor thickness",
      "Inspect calipers, hardware, and brake hoses",
      "Check brake fluid condition and level",
      "Road test to confirm the complaint",
    ],
    process: [
      "Digital inspection with photos of worn components",
      "Clear estimate before any work begins",
      "Quality pads, rotors, and hardware installed",
      "Brake system bled and road tested",
    ],
    faq: [
      {
        q: "How long does a brake job take?",
        a: "Most brake pad and rotor jobs are completed the same day. We'll confirm a timeline when you drop off.",
      },
      {
        q: "Do I need to replace rotors with pads?",
        a: "Not always. We measure rotor thickness and only recommend replacement when they're below spec or warped.",
      },
      {
        q: "Why are my new brakes squeaking?",
        a: "Light squeak during break-in is normal. Persistent noise means we should take a look — covered under our workmanship.",
      },
    ],
    priceNote: "Free brake inspection. Honest estimate before any work.",
    related: ["suspension-repair", "tire-wheel-service", "oil-change"],
  },
  {
    slug: "oil-change",
    name: "Oil Change & Lube Service",
    shortName: "Oil Change",
    tagline: "Conventional, synthetic blend & full synthetic.",
    icon: "droplet",
    popular: true,
    overview:
      "Fast, honest oil changes in Clifton, NJ. We use the correct oil weight and a quality filter for your vehicle, then perform a complimentary multi-point inspection so small issues never become big ones.",
    symptoms: [
      "Oil life monitor or maintenance light is on",
      "It's been 3,000–7,500 miles since your last change",
      "Dark, gritty oil on the dipstick",
      "Engine running louder than usual",
    ],
    inspection: [
      "Drain oil and replace filter",
      "Top off all fluids",
      "Check belts, hoses, and air filter",
      "Inspect tires and set pressures",
    ],
    process: [
      "Manufacturer-recommended oil and filter",
      "Complimentary multi-point inspection",
      "Reset oil life monitor",
      "Maintenance reminder set for next service",
    ],
    faq: [
      {
        q: "How often should I change my oil?",
        a: "Typically every 5,000–7,500 miles for synthetic, sooner for conventional or severe driving. We'll set a reminder for you.",
      },
      {
        q: "Do you use synthetic oil?",
        a: "Yes — conventional, synthetic blend, and full synthetic. We match what your manufacturer specifies.",
      },
    ],
    priceNote: "Includes free multi-point inspection.",
    related: ["check-engine-light", "battery-starting", "tire-wheel-service"],
  },
  {
    slug: "check-engine-light",
    name: "Check Engine Light Diagnostics",
    shortName: "Check Engine Light",
    tagline: "We read the codes and find the real cause.",
    icon: "alert-triangle",
    popular: true,
    overview:
      "A check engine light can mean a loose gas cap or a failing catalytic converter. Our technicians in Clifton, NJ use professional scan tools and proven diagnostic procedures to find the actual root cause — not just throw parts at it.",
    symptoms: [
      "Check engine light on or flashing",
      "Rough idle or stalling",
      "Reduced power or poor fuel economy",
      "Hesitation when accelerating",
      "Failed emissions / inspection",
    ],
    inspection: [
      "Retrieve and document trouble codes",
      "Review freeze-frame and live data",
      "Targeted component testing",
      "Verify the repair clears the code",
    ],
    process: [
      "Professional scan and data analysis",
      "Pinpoint diagnosis, not guesswork",
      "Written estimate before repairs",
      "Re-scan to confirm the fix",
    ],
    faq: [
      {
        q: "Is it safe to drive with the light on?",
        a: "A steady light usually means drive with caution and get it checked soon. A flashing light means stop driving — bring it in right away.",
      },
      {
        q: "Why not just use a free code reader?",
        a: "A code points to a system, not the failed part. Proper diagnosis saves you from replacing parts that aren't broken.",
      },
    ],
    priceNote: "Diagnostic fee applied toward your repair.",
    related: ["engine-diagnostics", "battery-starting", "oil-change"],
  },
  {
    slug: "engine-diagnostics",
    name: "Engine Diagnostics & Repair",
    shortName: "Engine Diagnostics",
    tagline: "From misfires to major repairs.",
    icon: "cpu",
    overview:
      "When something doesn't feel right under the hood, our Clifton, NJ technicians run a structured diagnostic process to isolate the problem — misfires, sensors, timing, cooling, or internal engine concerns — and explain your options clearly.",
    symptoms: [
      "Knocking, ticking, or unusual noises",
      "Overheating or coolant loss",
      "Smoke from the exhaust",
      "Loss of power or rough running",
      "Repeated stalling",
    ],
    inspection: [
      "Full diagnostic scan and data review",
      "Compression / leak-down testing as needed",
      "Cooling and charging system checks",
      "Visual inspection for leaks and damage",
    ],
    process: [
      "Methodical, documented diagnosis",
      "Prioritized repair recommendations",
      "Transparent estimate and timeline",
      "Quality parts and verified repair",
    ],
    faq: [
      {
        q: "How much does engine diagnosis cost?",
        a: "We charge a fair diagnostic fee for the time to properly test, and we apply it toward the repair when you proceed.",
      },
    ],
    priceNote: "Diagnostic fee applied toward your repair.",
    related: ["check-engine-light", "transmission-service", "oil-change"],
  },
  {
    slug: "ac-repair",
    name: "A/C & Heating Repair",
    shortName: "A/C Repair",
    tagline: "Blow cold again — fast.",
    icon: "snowflake",
    overview:
      "New Jersey summers are no joke. We diagnose and repair automotive air conditioning and heating systems in Clifton — refrigerant leaks, compressors, blower motors, and cabin comfort issues — so you stay comfortable year-round.",
    symptoms: [
      "A/C blows warm or weak",
      "Bad smell from the vents",
      "No heat in winter",
      "Loud noise when A/C is on",
      "Fog or moisture inside the cabin",
    ],
    inspection: [
      "Performance and pressure test",
      "Leak detection with dye/electronic tools",
      "Compressor and clutch check",
      "Cabin air filter inspection",
    ],
    process: [
      "Accurate leak and system diagnosis",
      "Evacuate and recharge to spec",
      "Repair or replace failed components",
      "Verify vent temperature and airflow",
    ],
    faq: [
      {
        q: "Why does my A/C only work while driving?",
        a: "Often a cooling fan or low-refrigerant issue. We'll pinpoint it with a proper performance test.",
      },
    ],
    priceNote: "A/C performance check available.",
    related: ["engine-diagnostics", "battery-starting", "oil-change"],
  },
  {
    slug: "suspension-repair",
    name: "Suspension & Steering Repair",
    shortName: "Suspension",
    tagline: "Smooth ride, straight steering.",
    icon: "activity",
    overview:
      "Potholes take a toll. We repair struts, shocks, control arms, ball joints, tie rods, and more — and we offer alignments to protect your tires and keep your Clifton commute smooth and safe.",
    symptoms: [
      "Bouncy or harsh ride",
      "Clunking over bumps",
      "Steering wander or pulling",
      "Uneven tire wear",
      "Nose dive when braking",
    ],
    inspection: [
      "Inspect struts, shocks, and bushings",
      "Check ball joints and tie rods",
      "Evaluate alignment and tire wear",
      "Road test for noise and handling",
    ],
    process: [
      "Identify worn components",
      "Quality parts and proper torque specs",
      "Alignment to manufacturer spec",
      "Road test to confirm the fix",
    ],
    faq: [
      {
        q: "How do I know if I need an alignment?",
        a: "Pulling, an off-center wheel, or uneven tire wear are signs. We recommend an alignment after suspension work.",
      },
    ],
    priceNote: "Suspension inspection with every alignment.",
    related: ["tire-wheel-service", "brake-repair", "pre-purchase-inspection"],
  },
  {
    slug: "transmission-service",
    name: "Transmission Service",
    shortName: "Transmission",
    tagline: "Fluid service, diagnostics & repair.",
    icon: "settings",
    overview:
      "Transmission trouble is stressful. Our Clifton, NJ team performs fluid services, diagnostics, and repairs for automatic and manual transmissions, helping you protect one of your vehicle's most expensive components.",
    symptoms: [
      "Slipping or delayed shifts",
      "Hard or jerky shifting",
      "Whining or grinding noises",
      "Burning smell",
      "Transmission warning light",
    ],
    inspection: [
      "Scan for transmission codes",
      "Check fluid level and condition",
      "Road test under load",
      "Inspect for leaks",
    ],
    process: [
      "Accurate diagnosis before any work",
      "Manufacturer-spec fluid service",
      "Clear repair or rebuild options",
      "Verified road test",
    ],
    faq: [
      {
        q: "How often should transmission fluid be changed?",
        a: "Often every 30,000–60,000 miles depending on the vehicle and driving. We'll check your manufacturer's interval.",
      },
    ],
    priceNote: "Transmission diagnostics available.",
    related: ["engine-diagnostics", "oil-change", "check-engine-light"],
  },
  {
    slug: "battery-starting",
    name: "Battery, Starting & Charging",
    shortName: "Battery & Starting",
    tagline: "No-start? We'll get you going.",
    icon: "battery-charging",
    overview:
      "Dead battery in the cold? Slow crank in the heat? We test and replace batteries, starters, and alternators in Clifton, NJ, and diagnose electrical gremlins that leave you stranded.",
    symptoms: [
      "Slow or no crank when starting",
      "Clicking when you turn the key",
      "Dim lights or electrical glitches",
      "Battery or charging warning light",
      "Frequent jump-starts needed",
    ],
    inspection: [
      "Battery load and health test",
      "Starter and alternator output test",
      "Inspect terminals and grounds",
      "Parasitic draw check as needed",
    ],
    process: [
      "Accurate charging-system diagnosis",
      "Quality battery or component install",
      "Clean and protect connections",
      "Verify proper charging output",
    ],
    faq: [
      {
        q: "How long should a car battery last?",
        a: "Typically 3–5 years in our climate. We'll test yours for free and let you know where it stands.",
      },
    ],
    priceNote: "Free battery test.",
    related: ["check-engine-light", "oil-change", "ac-repair"],
  },
  {
    slug: "tire-wheel-service",
    name: "Tire & Wheel Service",
    shortName: "Tires & Wheels",
    tagline: "Rotations, balancing, repairs & alignment.",
    icon: "circle",
    overview:
      "Keep your tires lasting longer and your ride smoother. We handle rotations, balancing, flat repairs, and alignments — and help you choose the right tires for New Jersey roads and weather.",
    symptoms: [
      "Vibration at highway speed",
      "Uneven or fast tire wear",
      "Pulling to one side",
      "Low tire pressure warnings",
      "Visible damage or slow leak",
    ],
    inspection: [
      "Measure tread depth and wear pattern",
      "Check pressures and TPMS",
      "Inspect for damage and leaks",
      "Alignment check as needed",
    ],
    process: [
      "Rotate and balance for even wear",
      "Repair or replace as appropriate",
      "Alignment to protect new tires",
      "Reset TPMS and set pressures",
    ],
    faq: [
      {
        q: "How often should I rotate my tires?",
        a: "Generally every 5,000–7,500 miles — easy to pair with an oil change.",
      },
    ],
    priceNote: "Tire rotation with most services.",
    related: ["suspension-repair", "brake-repair", "oil-change"],
  },
  {
    slug: "pre-purchase-inspection",
    name: "Pre-Purchase Inspection",
    shortName: "Pre-Purchase Inspection",
    tagline: "Buy with confidence — know before you buy.",
    icon: "clipboard-check",
    overview:
      "Thinking of buying a used car in the Clifton area? Bring it to us first. Our thorough pre-purchase inspection gives you an honest, written assessment of the vehicle's condition so you can negotiate — or walk away — with confidence.",
    symptoms: [
      "Considering a used-car purchase",
      "Want an unbiased expert opinion",
      "Unsure about a vehicle's history",
      "Negotiating price with a seller",
    ],
    inspection: [
      "Full diagnostic scan",
      "Engine, transmission, and fluids",
      "Brakes, suspension, and tires",
      "Body, frame, and leak inspection",
    ],
    process: [
      "Comprehensive multi-point evaluation",
      "Written report with photos",
      "Honest assessment of risks and costs",
      "Recommendations you can act on",
    ],
    faq: [
      {
        q: "How long does a pre-purchase inspection take?",
        a: "Usually about an hour. Call ahead so we can schedule the seller's drop-off window.",
      },
    ],
    priceNote: "Flat-fee inspection with written report.",
    related: ["engine-diagnostics", "suspension-repair", "brake-repair"],
  },
  {
    slug: "fleet-maintenance",
    name: "Fleet Maintenance",
    shortName: "Fleet Maintenance",
    tagline: "Keep your business vehicles on the road.",
    icon: "truck",
    overview:
      "Downtime costs you money. Rudy's Auto Repair offers fleet maintenance programs for local Clifton-area businesses — scheduled service, priority scheduling, detailed records, and one trusted shop for your whole fleet.",
    symptoms: [
      "Multiple vehicles to maintain",
      "Need predictable maintenance scheduling",
      "Want consolidated service records",
      "Minimizing vehicle downtime",
    ],
    inspection: [
      "Customized preventive maintenance plan",
      "Scheduled multi-point inspections",
      "Per-vehicle service history",
      "Priority scheduling and updates",
    ],
    process: [
      "Onboard your fleet and vehicles",
      "Set maintenance intervals per vehicle",
      "Proactive reminders and reporting",
      "Fast turnaround to reduce downtime",
    ],
    faq: [
      {
        q: "Do you offer fleet accounts?",
        a: "Yes. Call us to set up a fleet account with consolidated billing and records for your business.",
      },
    ],
    priceNote: "Custom fleet programs available.",
    related: ["oil-change", "tire-wheel-service", "brake-repair"],
  },
];
