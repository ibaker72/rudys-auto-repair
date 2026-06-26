import Link from "next/link";
import type { Metadata } from "next";
import { generateSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site.config";
import { services } from "@/lib/services";
import { faqSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { cn } from "@/lib/utils";

export function generateMetadata(): Metadata {
  return generateSeo({
    title: "FAQ | Rudy's Auto Repair Houston",
    description: `Frequently asked questions about ${siteConfig.name}. Learn about our services, pricing, warranties, payment options, and more.`,
    path: "/faq",
  });
}

const generalFaqs = [
  {
    question: "Do you work on all makes and models?",
    answer:
      "Yes. Domestic, Japanese, European, Korean — we service all major brands. If we can't handle a specific issue (rare specialty vehicles), we'll tell you upfront.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Appointments are preferred for major repairs, but walk-ins are welcome for oil changes, inspections, and minor services. Call ahead and we'll do our best to fit you in.",
  },
  {
    question: "What forms of payment do you accept?",
    answer:
      "Cash, all major credit cards, and we offer financing on larger repairs. Ask about our payment plans.",
  },
  {
    question: "Do you offer a warranty?",
    answer:
      "24-month / 24,000-mile warranty on all parts and labor. Period.",
  },
  {
    question: "Can I wait while my car is serviced?",
    answer:
      "Yes — we have a waiting area with Wi-Fi and coffee. For longer repairs, we'll call you with updates.",
  },
];

export default function FaqPage() {
  const serviceFaqs = services.flatMap((service) =>
    service.faq.map((faq) => ({
      ...faq,
      category: service.shortTitle,
    }))
  );

  const allFaqItems = [
    ...generalFaqs,
    ...serviceFaqs.map(({ question, answer }) => ({ question, answer })),
  ];

  return (
    <>
      <JsonLd data={faqSchema(allFaqItems)} />

      {/* Breadcrumbs */}
      <section className="bg-[#1C1C1E] border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", url: "/" },
              { name: "FAQ", url: "/faq" },
            ]}
          />
        </div>
      </section>

      {/* Hero */}
      <section className="bg-[#1C1C1E] section-padding">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="badge">FAQ</span>
          <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl">
            Frequently Asked{" "}
            <span className="text-[#FF6B35]">Questions</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Straight answers to common questions. If you don&apos;t see what
            you&apos;re looking for,{" "}
            <Link href="/contact" className="text-[#FF6B35] hover:underline">
              contact us
            </Link>{" "}
            or call{" "}
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="text-[#FF6B35] hover:underline"
            >
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>
      </section>

      {/* General FAQs */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-heading text-[#1C1C1E] md:text-3xl">
            General Questions
          </h2>
          <div className="mt-8 space-y-4">
            {generalFaqs.map((faq, idx) => (
              <details
                key={idx}
                className={cn(
                  "group rounded-lg border border-[#E8E4DE] bg-white"
                )}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#1C1C1E] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-[#FF6B35] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-sm leading-relaxed text-zinc-600">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      <section className="section-padding bg-[#1C1C1E]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-heading text-white-steel md:text-3xl">
            Service-Specific Questions
          </h2>

          {services.map((service) => (
            <div key={service.slug} className="mt-8">
              <h3 className="text-lg font-bold text-[#FF6B35]">
                {service.shortTitle}
              </h3>
              <div className="mt-4 space-y-3">
                {service.faq.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-lg border border-border bg-card"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white-steel [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <span className="shrink-0 text-[#FF6B35] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <div className="px-6 pb-4">
                      <p className="text-sm leading-relaxed text-muted">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#FF6B35]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading text-white md:text-4xl">
            Still Have Questions?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            We&apos;re happy to help. Call us or send a message and we&apos;ll
            get back to you fast.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#1C1C1E] transition-colors hover:bg-[#E8E4DE]"
            >
              Contact Us
            </Link>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
