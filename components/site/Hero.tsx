import { RUDYS, telHref } from "@/lib/business/rudys";
import { Icon } from "@/components/ui/Icon";
import { CTAButton } from "@/components/ui/CTAButton";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-red blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-brand-orange blur-3xl" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
            <Icon name="map-pin" className="h-3.5 w-3.5" />
            Serving Clifton & Passaic County since {RUDYS.yearFounded}
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Honest auto repair,
            <span className="block text-brand-orange">done right the first time.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-300">
            From brakes and oil changes to check engine lights and diagnostics — Rudy&apos;s Auto
            Repair gives you clear estimates, real updates, and repairs you can trust.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/appointment" variant="primary" size="lg" icon="calendar">
              Request Appointment
            </CTAButton>
            <CTAButton href={telHref()} variant="outline" size="lg" icon="phone" className="!bg-white/5 !text-white !border-white/20 hover:!bg-white/10">
              Call {RUDYS.phone}
            </CTAButton>
          </div>

          <a
            href={RUDYS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-300 hover:text-white"
          >
            <Icon name="navigation" className="h-4 w-4 text-brand-orange" />
            Get directions to {RUDYS.address.street}
          </a>
        </div>

        {/* Trust card */}
        <div className="relative animate-fade-up rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8">
          <div className="flex items-center gap-1 text-brand-orange">
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} name="star" className="h-5 w-5 fill-current" />
            ))}
            <span className="ml-2 text-sm font-semibold text-white">Trusted by your neighbors</span>
          </div>
          <p className="mt-4 text-lg font-medium leading-relaxed text-ink-100">
            &ldquo;Rudy&apos;s found the real problem when two other shops just guessed. Fair price,
            kept me updated the whole time. My go-to shop now.&rdquo;
          </p>
          <p className="mt-3 text-sm text-ink-400">— Local Clifton customer</p>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-center">
            <div>
              <p className="font-display text-2xl font-extrabold text-white">15+</p>
              <p className="text-xs text-ink-400">Years serving Clifton</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-white">60s</p>
              <p className="text-xs text-ink-400">To request service</p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-white">100%</p>
              <p className="text-xs text-ink-400">Upfront estimates</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
