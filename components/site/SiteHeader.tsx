"use client";

import { useState } from "react";
import Link from "next/link";
import { RUDYS, telHref } from "@/lib/business/rudys";
import { Icon } from "@/components/ui/Icon";
import { CTAButton } from "@/components/ui/CTAButton";

const NAV = [
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/areas/clifton-nj" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/95 backdrop-blur">
      {/* Top utility bar */}
      <div className="hidden bg-ink-900 text-white md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <span className="flex items-center gap-2">
            <Icon name="map-pin" className="h-3.5 w-3.5 text-brand-orange" />
            {RUDYS.address.street}, {RUDYS.address.city}, {RUDYS.address.state}
          </span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Icon name="clock" className="h-3.5 w-3.5 text-brand-orange" />
              Mon–Fri 8–6 · Sat 8–2
            </span>
            <a href={telHref()} className="flex items-center gap-1.5 font-semibold hover:text-brand-orange">
              <Icon name="phone" className="h-3.5 w-3.5 text-brand-orange" />
              {RUDYS.phone}
            </a>
          </span>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red text-white">
            <Icon name="wrench" className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-ink-900">
              Rudy&apos;s Auto Repair
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-ink-500">
              Clifton, New Jersey
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 transition hover:bg-ink-100 hover:text-ink-900"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <CTAButton href={telHref()} variant="outline" size="sm" icon="phone">
            Call Now
          </CTAButton>
          <CTAButton href="/appointment" variant="primary" size="sm" icon="calendar">
            Book Now
          </CTAButton>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-200 bg-white lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-ink-800 hover:bg-ink-100"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <CTAButton href={telHref()} variant="outline" size="md" icon="phone" fullWidth>
                Call
              </CTAButton>
              <CTAButton href="/appointment" variant="primary" size="md" icon="calendar" fullWidth>
                Book Now
              </CTAButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
