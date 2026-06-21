import type { Metadata } from "next";
import { RUDYS, telHref } from "@/lib/business/rudys";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { Icon } from "@/components/ui/Icon";
import { TrustBadge } from "@/components/site/TrustBadge";

export const metadata: Metadata = {
  title: "Request an Appointment",
  description:
    "Request an auto repair appointment with Rudy's Auto Repair in Clifton, NJ. Quick, easy, and no obligation — we'll confirm shortly.",
  alternates: { canonical: "/appointment" },
};

export default function AppointmentPage({
  searchParams,
}: {
  searchParams: { service?: string };
}) {
  return (
    <section className="bg-canvas">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-5 lg:py-16">
        {/* Form */}
        <div className="lg:col-span-3">
          <span className="eyebrow">Request Service</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
            Book your appointment in under 60 seconds
          </h1>
          <p className="mt-3 text-ink-600">
            Tell us about your vehicle and what&apos;s going on. We&apos;ll reach out to confirm a
            time that works for you — no obligation.
          </p>
          <div className="mt-8 rounded-2xl border border-ink-200 bg-white p-6 shadow-card sm:p-8">
            <AppointmentForm defaultService={searchParams.service} />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl bg-ink-900 p-6 text-white">
            <h2 className="text-lg font-bold">Prefer to call?</h2>
            <p className="mt-1 text-sm text-ink-300">We&apos;re happy to help over the phone.</p>
            <a
              href={telHref()}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand-red px-5 py-3 font-semibold text-white hover:bg-red-700"
            >
              <Icon name="phone" className="h-5 w-5" />
              {RUDYS.phone}
            </a>
            <div className="mt-4 flex items-start gap-2 text-sm text-ink-300">
              <Icon name="clock" className="mt-0.5 h-4 w-4 text-brand-orange" />
              <span>Mon–Fri 8AM–6PM · Sat 8AM–2PM · Sun Closed</span>
            </div>
            <div className="mt-3 flex items-start gap-2 text-sm text-ink-300">
              <Icon name="map-pin" className="mt-0.5 h-4 w-4 text-brand-orange" />
              <span>{RUDYS.address.street}, {RUDYS.address.city}, {RUDYS.address.state} {RUDYS.address.zip}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="text-lg font-bold text-ink-900">Why drivers choose Rudy&apos;s</h2>
            <div className="mt-5 space-y-5">
              {RUDYS.trustPoints.map((t) => (
                <TrustBadge key={t.title} icon={t.icon} title={t.title} description={t.description} />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
