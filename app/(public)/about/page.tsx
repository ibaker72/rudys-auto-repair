import type { Metadata } from "next";
import { RUDYS } from "@/lib/business/rudys";
import { CTAButton } from "@/components/ui/CTAButton";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TrustBadge } from "@/components/site/TrustBadge";

export const metadata: Metadata = {
  title: "About Our Shop",
  description:
    "Rudy's Auto Repair is a family-owned shop in Clifton, NJ built on honest work, fair prices, and treating customers like neighbors. Learn our story.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  { icon: "shield", title: "Honesty First", desc: "We tell you what your vehicle actually needs — and what it doesn't. No upsells, ever." },
  { icon: "users", title: "Community Rooted", desc: "We live and work here. Our customers are our neighbors, and we treat them that way." },
  { icon: "wrench", title: "Quality Work", desc: "Skilled technicians, quality parts, and repairs backed by our workmanship warranty." },
  { icon: "message-square", title: "Real Communication", desc: "Clear estimates, photo updates, and status you can track right from your phone." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink-900 text-white">
        <div className="container-page py-16">
          <span className="eyebrow text-brand-orange">Our Story</span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold sm:text-5xl">
            A neighborhood shop built on trust — not transactions.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-300">
            Since {RUDYS.yearFounded}, Rudy&apos;s Auto Repair has served Clifton and the surrounding
            towns with one promise: honest work at a fair price, explained in a way that makes sense.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Why We Do This"
              title="We got tired of customers being talked down to."
              center={false}
            />
            <div className="prose-trust mt-5 space-y-4">
              <p>
                Too many drivers have walked out of a repair shop feeling confused, pressured, or
                ripped off. We started Rudy&apos;s to be the opposite of that — a place where you get
                straight answers, fair prices, and work that holds up.
              </p>
              <p>
                Every job starts with a real inspection and a written estimate. We&apos;ll show you
                what we found, explain your options, and never start work without your approval. If
                something can wait, we&apos;ll tell you. If it&apos;s a safety issue, we&apos;ll be
                honest about that too.
              </p>
              <p>
                Today we use modern tools — digital inspections, photo updates, online status
                tracking, and maintenance reminders — to make car care easier and more transparent
                than ever. But the heart of it is still the same: take care of people, and they&apos;ll
                keep coming back.
              </p>
            </div>
            <div className="mt-8">
              <CTAButton href="/appointment" variant="primary" size="lg" icon="calendar">
                Experience the Difference
              </CTAButton>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-ink-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Icon name={v.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-ink-900">{v.title}</h3>
                <p className="mt-1 text-sm text-ink-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-900 py-14 text-white">
        <div className="container-page grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {RUDYS.trustPoints.map((t) => (
            <TrustBadge key={t.title} icon={t.icon} title={t.title} description={t.description} variant="dark" />
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-brand-red to-brand-orange">
        <div className="container-page py-14 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold">Come see why neighbors trust Rudy&apos;s</h2>
          <div className="mt-6 flex justify-center">
            <CTAButton href="/appointment" size="lg" className="!bg-white !text-brand-red hover:!bg-ink-100" icon="calendar">
              Request Appointment
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
