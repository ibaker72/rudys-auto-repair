import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site.config";
import { generateSeo } from "@/lib/seo";
import { services } from "@/lib/services";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "./contact-form";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return generateSeo({
    title: "Contact Rudy's Auto Repair | Schedule Service in Houston, TX",
    description: `Schedule auto repair service at ${siteConfig.name}. Call ${siteConfig.phone} or fill out our online form. Located at ${siteConfig.address.full}.`,
    path: "/contact",
  });
}

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ];

  const serviceOptions = services.map((s) => ({
    value: s.slug,
    label: s.shortTitle,
  }));

  return (
    <>
      {/* Breadcrumbs */}
      <section className="bg-[#1C1C1E] border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </section>

      {/* Hero */}
      <section className="bg-[#1C1C1E] section-padding">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="badge">Get in Touch</span>
          <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl">
            Schedule Your <span className="text-[#FF6B35]">Service</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Fill out the form below or give us a call. We&apos;ll get back to
            you within 1 business hour.
          </p>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Left: Contact Form */}
            <div className="lg:col-span-3">
              <div className="rounded-lg border border-[#E8E4DE] bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-heading text-[#1C1C1E]">
                  Request an Appointment
                </h2>
                <p className="mt-2 text-sm text-zinc-500">
                  Fields marked with * are required
                </p>
                <ContactForm serviceOptions={serviceOptions} />
              </div>
            </div>

            {/* Right: Business Info */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                {/* NAP */}
                <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                  <h3 className="text-lg font-bold text-[#1C1C1E]">
                    {siteConfig.name}
                  </h3>

                  <div className="mt-4 space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B35]" />
                      <p className="text-sm text-zinc-700">
                        {siteConfig.address.full}
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B35]" />
                      <a
                        href={`tel:${siteConfig.phoneRaw}`}
                        className="text-sm font-medium text-[#1C1C1E] hover:text-[#FF6B35] transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B35]" />
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-sm font-medium text-[#1C1C1E] hover:text-[#FF6B35] transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="rounded-lg border border-[#E8E4DE] bg-white p-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-[#FF6B35]" />
                    <h3 className="text-lg font-bold text-[#1C1C1E]">
                      Business Hours
                    </h3>
                  </div>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-zinc-600">Monday – Friday</dt>
                      <dd className="font-medium text-[#1C1C1E]">
                        {siteConfig.hours.weekday}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-zinc-600">Saturday</dt>
                      <dd className="font-medium text-[#1C1C1E]">
                        {siteConfig.hours.saturday}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-zinc-600">Sunday</dt>
                      <dd className="font-medium text-[#1C1C1E]">
                        {siteConfig.hours.sunday}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Google Maps */}
                <div className="overflow-hidden rounded-lg border border-[#E8E4DE]">
                  {/* TODO: Replace with actual Google Maps embed URL */}
                  <iframe
                    title={`${siteConfig.name} location`}
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3465.5!2d-95.3208!3d29.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQxJzE4LjYiTiA5NcKwMTknMTQuOSJX!5e0!3m2!1sen!2sus!4v1"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
