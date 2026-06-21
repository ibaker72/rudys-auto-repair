import Link from "next/link";
import { RUDYS, telHref } from "@/lib/business/rudys";
import { Hero } from "@/components/site/Hero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { TrustBadge } from "@/components/site/TrustBadge";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FAQAccordion } from "@/components/site/FAQAccordion";
import { CTAButton } from "@/components/ui/CTAButton";
import { Icon } from "@/components/ui/Icon";

const PROCESS = [
  { icon: "calendar", title: "Request Service", desc: "Book online in under 60 seconds or call us — tell us what's going on." },
  { icon: "gauge", title: "Honest Diagnosis", desc: "We inspect and test, then explain exactly what your vehicle needs." },
  { icon: "file-check", title: "Approve the Estimate", desc: "Review a clear, written estimate and approve right from your phone." },
  { icon: "wrench", title: "Quality Repair", desc: "We fix it right with quality parts — and keep you updated throughout." },
];

const TESTIMONIALS = [
  { name: "Maria G.", city: "Clifton, NJ", text: "Brought my CR-V in for brakes. Fair price, no upsell, and they texted me photos of what was worn. Finally a shop I trust." },
  { name: "James C.", city: "Nutley, NJ", text: "They handle all three of my work vans now. Reliable, fast turnaround, and they keep great records. Saves me real money." },
  { name: "Aisha K.", city: "Passaic, NJ", text: "Check engine light had me worried. Rudy's diagnosed it the same day and it was way less than I feared. Honest people." },
];

const HOME_FAQ = [
  { q: "Do I need an appointment?", a: "Appointments help us serve you faster, but we welcome walk-ins too. The quickest way is to request service online — it takes under a minute." },
  { q: "Will I get an estimate before any work is done?", a: "Always. We provide a clear, written estimate and never start work without your approval." },
  { q: "What types of vehicles do you service?", a: "We service most makes and models — domestic and import, cars, SUVs, and light trucks, plus fleet vehicles." },
  { q: "How will I know the status of my repair?", a: "You'll get a secure link to track your repair status, view your estimate, and approve work right from your phone." },
  { q: "Do you offer a warranty?", a: "Yes. Our repairs are backed by a workmanship warranty and quality parts. Ask us for details on your specific service." },
];

export default function HomePage() {
  const featured = RUDYS.services.slice(0, 8);
  return (
    <>
      <Hero />

      {/* Trust Bar */}
      <section className="border-b border-ink-200 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-3 lg:grid-cols-5">
          {RUDYS.trustPoints.map((t) => (
            <TrustBadge key={t.title} icon={t.icon} title={t.title} description={t.description} />
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Do"
            title="Complete auto repair & maintenance"
            description="From routine maintenance to complex diagnostics, our technicians keep your vehicle safe and reliable on New Jersey roads."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <CTAButton href="/services" variant="dark" size="lg" iconRight="arrow-right">
              View All Services
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Why Choose Rudy's */}
      <section className="section bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Why Rudy's"
              title="The shop that treats you like a neighbor — because you are."
              description="We built Rudy's on a simple idea: explain things honestly, do quality work, and stand behind it. That's why Clifton-area drivers keep coming back."
              center={false}
            />
            <ul className="mt-8 space-y-4">
              {RUDYS.guarantees.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span className="text-ink-700">{g}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/appointment" variant="primary" icon="calendar">
                Request Appointment
              </CTAButton>
              <CTAButton href="/about" variant="outline">
                About Our Shop
              </CTAButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {RUDYS.trustPoints.map((t, i) => (
              <div
                key={t.title}
                className={`rounded-2xl border border-ink-200 bg-canvas p-6 ${i % 2 ? "sm:mt-8" : ""}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-brand-orange">
                  <Icon name={t.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-ink-900">{t.title}</h3>
                <p className="mt-1 text-sm text-ink-600">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Repair Process */}
      <section className="section bg-ink-900 text-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="How It Works"
            title="Simple, transparent, and on your schedule"
            description="No mystery, no pressure. Here's exactly what to expect when you bring your vehicle to Rudy's."
            dark
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="font-display text-5xl font-extrabold text-white/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red text-white">
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-1.5 text-sm text-ink-300">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Reviews"
            title="Trusted by drivers across Passaic County"
            description="Real feedback from the neighbors we're proud to serve."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-2xl border border-ink-200 bg-canvas p-6">
                <Icon name="quote" className="h-8 w-8 text-brand-red/30" />
                <blockquote className="mt-3 flex-1 text-ink-700">{t.text}</blockquote>
                <div className="mt-4 flex items-center gap-1 text-brand-orange">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <figcaption className="mt-2 text-sm font-semibold text-ink-900">
                  {t.name} <span className="font-normal text-ink-500">· {t.city}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center">
            <CTAButton href={RUDYS.reviewUrl} variant="outline" icon="star" external>
              Read & Leave Reviews
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Service Areas"
            title="Proudly serving Clifton & the surrounding towns"
            description="Conveniently located on Clifton Ave — an easy trip from across Passaic and Essex County."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {RUDYS.serviceAreas.map((a) => (
              <Link
                key={a.slug}
                href={`/areas/${a.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-700 transition hover:border-brand-red/40 hover:text-brand-red"
              >
                <Icon name="map-pin" className="h-4 w-4 text-brand-red" />
                {a.city}, {a.state}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="FAQ" title="Questions? We've got answers." />
          <div className="mt-12">
            <FAQAccordion faq={HOME_FAQ} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-brand-red to-brand-orange">
        <div className="container-page py-16 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Ready to get back on the road?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/90">
            Request your appointment online in under a minute, or call and talk to a real person.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CTAButton href="/appointment" size="lg" className="!bg-white !text-brand-red hover:!bg-ink-100" icon="calendar">
              Request Appointment
            </CTAButton>
            <CTAButton href={telHref()} size="lg" className="!bg-ink-900 !text-white hover:!bg-ink-800" icon="phone">
              Call {RUDYS.phone}
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
