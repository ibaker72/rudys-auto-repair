import type { Metadata } from "next";
import { RUDYS } from "@/lib/business/rudys";
import { ServiceCard } from "@/components/site/ServiceCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { BreadcrumbJsonLd } from "@/components/seo/SEOJsonLd";

export const metadata: Metadata = {
  title: "Auto Repair Services",
  description:
    "Explore Rudy's Auto Repair services in Clifton, NJ — brakes, oil changes, check engine light diagnostics, A/C, suspension, transmission, tires, and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />
      <section className="bg-ink-900 py-16 text-white">
        <div className="container-page">
          <span className="eyebrow text-brand-orange">Our Services</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">
            Auto repair & maintenance, done right
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-300">
            Quality work, honest estimates, and clear communication on every job — for drivers
            across Clifton and Passaic County.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RUDYS.services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page py-14 text-center">
          <SectionHeading
            title="Not sure what you need?"
            description="Tell us the symptoms and we'll figure it out. Request service online or give us a call."
          />
          <div className="mt-8 flex justify-center gap-3">
            <CTAButton href="/appointment" variant="primary" size="lg" icon="calendar">
              Request Appointment
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
