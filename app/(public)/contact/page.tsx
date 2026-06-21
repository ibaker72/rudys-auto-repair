import type { Metadata } from "next";
import { RUDYS, telHref, fullAddress } from "@/lib/business/rudys";
import { ContactForm } from "@/components/forms/ContactForm";
import { CTAButton } from "@/components/ui/CTAButton";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact Rudy's Auto Repair in Clifton, NJ. Call ${RUDYS.phone}, visit us at ${fullAddress()}, or send us a message.`,
  alternates: { canonical: "/contact" },
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress())}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink-900 py-14 text-white">
        <div className="container-page">
          <span className="eyebrow text-brand-orange">Get in Touch</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">Contact Rudy&apos;s</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-300">
            Questions, quotes, or ready to book? We&apos;re here to help — call, visit, or send a
            message and we&apos;ll get right back to you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          {/* Info */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-200 bg-white p-6">
                <Icon name="phone" className="h-6 w-6 text-brand-red" />
                <h3 className="mt-3 font-bold text-ink-900">Call Us</h3>
                <a href={telHref()} className="mt-1 block text-ink-700 hover:text-brand-red">{RUDYS.phone}</a>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-white p-6">
                <Icon name="mail" className="h-6 w-6 text-brand-red" />
                <h3 className="mt-3 font-bold text-ink-900">Email</h3>
                <a href={`mailto:${RUDYS.email}`} className="mt-1 block break-words text-ink-700 hover:text-brand-red">{RUDYS.email}</a>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-white p-6">
                <Icon name="map-pin" className="h-6 w-6 text-brand-red" />
                <h3 className="mt-3 font-bold text-ink-900">Visit</h3>
                <p className="mt-1 text-ink-700">{fullAddress()}</p>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-white p-6">
                <Icon name="clock" className="h-6 w-6 text-brand-red" />
                <h3 className="mt-3 font-bold text-ink-900">Hours</h3>
                <ul className="mt-1 space-y-0.5 text-sm text-ink-700">
                  {RUDYS.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-3">
                      <span>{h.day.slice(0, 3)}</span>
                      <span className={h.closed ? "text-ink-400" : ""}>
                        {h.closed ? "Closed" : `${h.open}–${h.close}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-ink-200">
              <iframe
                title="Rudy's Auto Repair location map"
                src={mapSrc}
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
            <CTAButton href={RUDYS.directionsUrl} variant="dark" fullWidth className="mt-4" icon="navigation" external>
              Get Directions
            </CTAButton>
          </div>

          {/* Form */}
          <div>
            <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card sm:p-8">
              <h2 className="text-xl font-bold text-ink-900">Send us a message</h2>
              <p className="mt-1 text-sm text-ink-500">We typically reply the same business day.</p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
