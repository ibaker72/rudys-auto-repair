# Rudy's Auto Repair — Website

Production website for Rudy's Auto Repair, an independent auto repair shop in Houston, TX. Built with Next.js 16, Tailwind CSS v4, and TypeScript.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Icons**: Lucide React
- **Email**: Resend (for booking notifications)
- **Deployment**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | API key from resend.com for booking emails | Yes (for form) |
| `BOOKING_EMAIL` | Email address that receives booking notifications | Yes (for form) |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── about/page.tsx        # About page
│   ├── contact/page.tsx      # Contact + booking form
│   ├── reviews/page.tsx      # Customer reviews
│   ├── faq/page.tsx          # FAQ page
│   ├── services/
│   │   ├── page.tsx          # Services index
│   │   └── [slug]/page.tsx   # Individual service pages
│   ├── locations/
│   │   ├── page.tsx          # Service areas index
│   │   └── [slug]/page.tsx   # Individual location pages
│   ├── actions/
│   │   └── booking.ts        # Server action for booking form
│   ├── sitemap.ts            # Dynamic sitemap
│   ├── robots.ts             # Robots.txt
│   └── manifest.ts           # PWA manifest
├── components/
│   ├── header.tsx            # Site header with nav
│   ├── footer.tsx            # Site footer
│   ├── sticky-mobile-cta.tsx # Mobile call/book bar
│   ├── json-ld.tsx           # JSON-LD renderer
│   ├── breadcrumbs.tsx       # Breadcrumb navigation
│   ├── service-card.tsx      # Service card component
│   ├── review-card.tsx       # Review card component
│   ├── location-card.tsx     # Location card component
│   └── status-bar.tsx        # Open/closed status bar
└── lib/
    ├── site.config.ts        # All business data (NAP, hours, etc.)
    ├── services.ts           # Service definitions
    ├── locations.ts          # Location/service area data
    ├── reviews.ts            # Customer reviews
    ├── schema.ts             # JSON-LD structured data generators
    ├── seo.ts                # SEO metadata helpers
    └── utils.ts              # Utility functions
```

## Adding a New Service Page

1. Add the service to `src/lib/services.ts`:
   ```ts
   {
     slug: "your-service",
     title: "Your Service in Houston, TX",
     shortTitle: "Your Service",
     description: "...",
     longDescription: "...",
     priceRange: "$XX – $XX",
     duration: "X hours",
     icon: "LucideIconName",
     features: ["..."],
     faq: [{ question: "...", answer: "..." }],
   }
   ```
2. The page is automatically generated at `/services/your-service`.
3. Add the service to the keyword research in `KeywordResearch.md`.

## Adding a New Location Page

1. Add the location to `src/lib/locations.ts`:
   ```ts
   {
     slug: "city-name",
     city: "City Name",
     state: "TX",
     description: "...",
     landmarks: ["..."],
     neighborhoods: ["..."],
     directions: "...",
     driveTime: "~XX min",
   }
   ```
2. The page is automatically generated at `/locations/city-name`.
3. Add the city to `siteConfig.serviceAreas` in `site.config.ts`.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Manual

```bash
npm run build
npm start
```

## Post-Launch

See `LAUNCH_CHECKLIST.md` for the complete post-deployment checklist including Google Business Profile setup, analytics, directory listings, and review strategy.

## SEO

See `KeywordResearch.md` for the target keyword strategy for every page.

Every page includes:
- Unique meta title and description
- Canonical URL
- Open Graph + Twitter Card meta tags
- JSON-LD structured data (AutoRepair, Service, FAQPage, BreadcrumbList, etc.)
- Geo meta tags for local SEO
- Breadcrumbs with BreadcrumbList schema
