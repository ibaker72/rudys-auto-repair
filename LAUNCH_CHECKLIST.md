# Launch Checklist — Rudy's Auto Repair

Everything you need to do before, during, and after deploying the site.

---

## Pre-Launch (Before Going Live)

### Content
- [ ] Replace all `// TODO: REPLACE WITH REAL SHOP PHOTO` placeholders with actual photos
- [ ] Take photos: shop exterior, bays, team headshots, equipment, waiting area, signage
- [ ] Verify all business info in `src/lib/site.config.ts` is correct (phone, address, hours)
- [ ] Update team bios in `/about` page with real info and photos
- [ ] Confirm pricing ranges are accurate across all service pages
- [ ] Review all copy for accuracy — have Rudy read every service page

### Technical
- [ ] Register domain: `rudysautorepair.com` (or your chosen domain)
- [ ] Set up Vercel account and connect GitHub repo
- [ ] Configure environment variables in Vercel:
  - `RESEND_API_KEY` — sign up at resend.com
  - `BOOKING_EMAIL` — email address that receives booking notifications
- [ ] Update `siteConfig.url` to your actual domain
- [ ] Generate and add favicon files (use realfavicongenerator.net)
- [ ] Create OG image (1200x630px) and save as `public/og-default.jpg`
- [ ] Set up custom domain in Vercel
- [ ] Configure SSL (automatic with Vercel)
- [ ] Test contact form — submit a test booking and verify email arrives

### Google Maps Embed
- [ ] Go to Google Maps → search your business address → Share → Embed → copy iframe URL
- [ ] Replace all `// TODO: Replace with actual Google Maps embed URL` in the codebase

---

## Launch Day

### Deploy
- [ ] Push to main branch → Vercel auto-deploys
- [ ] Verify site loads on custom domain
- [ ] Test every page on mobile and desktop
- [ ] Test contact form submission
- [ ] Test click-to-call on mobile
- [ ] Verify Google Maps embeds load
- [ ] Check all internal links work (no 404s)

### Domain & DNS
- [ ] Point domain DNS to Vercel nameservers
- [ ] Verify SSL certificate is active
- [ ] Set up email forwarding for service@ and bookings@ addresses
- [ ] Set up 301 redirect from www to non-www (or vice versa) in Vercel

---

## Post-Launch (First Week)

### Google Business Profile (CRITICAL — this is #1 priority)
- [ ] Claim or create Google Business Profile at business.google.com
- [ ] Verify the business (postcard, phone, or instant verification)
- [ ] Add ALL info: name, address, phone (must match website exactly)
- [ ] Add business hours (must match website exactly)
- [ ] Add services with descriptions and price ranges
- [ ] Upload 10+ photos: exterior, interior, team, work in progress
- [ ] Add website URL
- [ ] Set service area to include all target cities
- [ ] Write the business description (200+ words, mention key services)
- [ ] Enable messaging
- [ ] Enable booking link (point to /contact page)

### Google Search Console
- [ ] Go to search.google.com/search-console
- [ ] Add and verify your domain
- [ ] Submit sitemap: `https://rudysautorepair.com/sitemap.xml`
- [ ] Check for crawl errors
- [ ] Request indexing of homepage

### Google Analytics (GA4)
- [ ] Create GA4 property at analytics.google.com
- [ ] Add measurement ID to the site (add `<Script>` tag in layout.tsx)
- [ ] Set up conversion events:
  - `click_to_call` — phone number clicks
  - `form_submit` — contact form submissions
  - `click_directions` — Google Maps direction clicks
- [ ] Set up a conversion goal for form submissions
- [ ] Link to Google Search Console

### Directory Listings (NAP Consistency is CRITICAL)
- [ ] Yelp — claim/create business page (yelp.com/biz)
- [ ] Facebook — create business page
- [ ] Apple Maps — submit at mapsconnect.apple.com
- [ ] Bing Places — claim at bingplaces.com
- [ ] Yellow Pages — yp.com
- [ ] BBB — apply for listing at bbb.org
- [ ] Nextdoor — claim business page
- [ ] Angi (Angie's List) — create listing

**IMPORTANT**: Name, Address, and Phone number must be IDENTICAL on every listing. Copy/paste from the website. Even small differences (St vs Street, different phone format) hurt local SEO.

### Reviews Strategy (Start Immediately)
- [ ] Set up a QR code that links to your Google review page
- [ ] Print QR code and place at checkout counter
- [ ] Create a simple text message template:
  > "Thanks for choosing Rudy's! If you had a good experience, a Google review helps us a lot: [Google Review Link]. Thanks, Rudy"
- [ ] Ask every satisfied customer for a review for the first 30 days
- [ ] Goal: 10+ reviews in the first month, 25+ by month 3
- [ ] NEVER offer incentives for reviews (violates Google ToS)
- [ ] Respond to every review — positive and negative — within 24 hours

---

## Post-Launch (First Month)

### Monitor
- [ ] Check Google Search Console weekly for indexing issues
- [ ] Monitor GA4 for traffic patterns and conversion rates
- [ ] Track which pages get the most organic traffic
- [ ] Monitor Google Business Profile insights

### Content
- [ ] Write first blog post (target a long-tail keyword from KeywordResearch.md)
- [ ] Add any new services that come up
- [ ] Update pricing if anything changes

### Technical
- [ ] Run Lighthouse audit on every page — target 90+ on all scores
- [ ] Check Core Web Vitals in Search Console
- [ ] Fix any crawl errors that appear
- [ ] Test site speed on 3G mobile connection

---

## Ongoing (Monthly)

- [ ] Publish 1-2 blog posts targeting keywords from KeywordResearch.md
- [ ] Keep asking for and responding to reviews
- [ ] Update hours for holidays (on website AND Google Business Profile)
- [ ] Monitor competitor rankings
- [ ] Update photos quarterly (fresh content signals)
- [ ] Review and update pricing pages as needed
- [ ] Check all forms are working
- [ ] Review GA4 conversion data and adjust CTAs if needed

---

## What NOT to Do

- **Don't buy reviews** — Google will catch you and penalize the listing
- **Don't keyword-stuff** — write for humans, Google will follow
- **Don't pay for "SEO services" that promise #1 rankings** — nobody can guarantee that
- **Don't neglect the Google Business Profile** — it matters more than the website for local search
- **Don't change your NAP** without updating it everywhere simultaneously
- **Don't ignore negative reviews** — respond professionally within 24 hours
