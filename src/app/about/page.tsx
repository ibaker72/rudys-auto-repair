import Link from "next/link";
import { Shield, Award, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site.config";
import { generateSeo } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return generateSeo({
    title: "About Rudy's Auto Repair | Our Story & Team",
    description:
      "Family-owned auto repair in Houston, TX since 2024. ASE Master Certified mechanics, transparent pricing, and honest service. Meet the team behind the shop.",
    path: "/about",
  });
}

const team = [
  {
    name: "Rudy",
    role: "Owner / Lead Mechanic",
    bio: "ASE Master Certified with 15+ years turning wrenches. Rudy started this shop because he was tired of watching friends and family get overcharged for basic repairs. He believes every customer deserves a straight answer and a fair price.",
  },
  {
    name: "Baker",
    role: "Operations / Co-Owner",
    bio: "Keeps the business running smooth so the techs can focus on cars. From scheduling to parts sourcing to making sure the coffee pot is full — Baker handles the details that keep the shop moving.",
  },
  {
    name: "Carlos Mendez",
    role: "Senior Technician",
    bio: "ASE Certified with a specialty in diagnostics and electrical systems. Carlos can trace a wiring fault faster than most people can find their fuse box. 10+ years experience across domestic and import vehicles.",
  },
  {
    name: "DeShawn Harris",
    role: "Technician",
    bio: "Brakes, suspension, and tires are DeShawn's wheelhouse. Factory-trained on multiple platforms and always expanding his certifications. Customers appreciate his thorough explanations.",
  },
];

const certifications = [
  {
    icon: Shield,
    title: "ASE Certified",
    description: "National Institute for Automotive Service Excellence",
  },
  {
    icon: Award,
    title: "State Inspection Station",
    description: "Licensed Texas state vehicle inspection facility",
  },
  {
    icon: Star,
    title: "AAA Approved",
    description: "Meeting AAA's high standards for auto repair",
  },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ];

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
          <span className="badge">Our Story</span>
          <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl lg:text-6xl">
            Built on Handshakes,{" "}
            <span className="text-[#FF6B35]">Not Upsells</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
            We opened {siteConfig.name} because Houston deserves a shop where
            the price on the estimate is the price on the invoice.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-heading text-[#1C1C1E] md:text-4xl">
              Our Story
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-zinc-700">
              <p>
                Rudy and his family started {siteConfig.name} in{" "}
                {siteConfig.established} after years of watching people they cared
                about get overcharged at dealers and chain shops. The upsells, the
                mystery fees, the &ldquo;recommended services&rdquo; that weren&apos;t
                actually needed — it had to stop.
              </p>
              <p>
                So Rudy hung his own shingle at{" "}
                <strong>{siteConfig.address.full}</strong>. The idea was simple:
                do honest work, charge fair prices, and treat every customer like a
                neighbor — because most of them are. No corporate playbook. No
                commission-driven service advisors. Just ASE-certified mechanics
                who tell you what your car actually needs.
              </p>
              <p>
                That approach has earned us a{" "}
                <strong>4.9-star rating across 127+ reviews</strong> and a growing
                base of repeat customers who drive from Pasadena, Pearland,
                Bellaire, and across the Houston metro. We plan to keep earning
                that trust — one handshake at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[#1C1C1E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="badge">The Crew</span>
            <h2 className="mt-4 text-3xl font-heading text-white-steel md:text-4xl">
              Meet the Team
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Every person in this shop has one job: get your car fixed right the
              first time, at a fair price, with zero runaround.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="card flex flex-col gap-4 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B35]/15">
                  <span className="text-2xl font-heading text-[#FF6B35]">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white-steel">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#FF6B35]">
                    {member.role}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-white-steel">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-heading text-[#1C1C1E] md:text-4xl">
            Certifications & Credentials
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {certifications.map((cert) => {
              const Icon = cert.icon;
              return (
                <div
                  key={cert.title}
                  className={cn(
                    "flex flex-col items-center gap-4 rounded-lg border border-[#E8E4DE] bg-white p-8 text-center"
                  )}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1C1C1E]">
                    <Icon className="h-8 w-8 text-[#FF6B35]" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1C1C1E]">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-zinc-600">{cert.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#FF6B35]">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading text-white md:text-4xl">
            Ready to Work With a Shop You Can Trust?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Schedule your appointment or give us a call. No pressure, no
            gimmicks — just honest answers.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#1C1C1E] transition-colors hover:bg-[#E8E4DE]"
            >
              Schedule Service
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
