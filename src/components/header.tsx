"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site.config";
import { services } from "@/lib/services";

const navLinks = [
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const handleDropdownEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 150);
  };

  const closeMobile = () => setIsMobileOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-header)] transition-all duration-250",
        isScrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-[var(--shadow-header)]"
          : "bg-charcoal"
      )}
    >
      {/* Top bar with phone */}
      <div className="hidden md:block border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-1.5 text-sm text-muted">
            <span>{siteConfig.hours.weekday} Mon-Fri | {siteConfig.hours.saturday} Sat</span>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center gap-1.5 text-white-steel hover:text-safety-orange transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-1.5 group" onClick={closeMobile}>
            <span className="font-heading text-2xl tracking-tight text-white-steel group-hover:text-safety-orange transition-colors">
              RUDY&apos;S
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted group-hover:text-white-steel transition-colors">
              Auto Repair
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isServicesOpen
                    ? "text-safety-orange"
                    : "text-white-steel hover:text-safety-orange"
                )}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                Services
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    isServicesOpen && "rotate-180"
                  )}
                />
              </button>

              {/* Dropdown Panel */}
              <div
                className={cn(
                  "absolute left-0 top-full mt-1 w-72 rounded-lg bg-card border border-border shadow-xl transition-all duration-200 origin-top-left",
                  isServicesOpen
                    ? "opacity-100 scale-100 pointer-events-auto"
                    : "opacity-0 scale-95 pointer-events-none"
                )}
                role="menu"
              >
                <div className="p-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-white-steel rounded-md hover:bg-white-steel/5 hover:text-safety-orange transition-colors"
                      role="menuitem"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                  <div className="border-t border-border mt-1 pt-1">
                    <Link
                      href="/services"
                      className="flex items-center px-3 py-2.5 text-sm font-semibold text-safety-orange rounded-md hover:bg-white-steel/5 transition-colors"
                      role="menuitem"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      All Services
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-white-steel rounded-md hover:text-safety-orange transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Desktop CTA */}
            <Link href="/contact" className="btn-primary ml-3 text-xs py-2 px-4">
              Book Service
            </Link>
          </nav>

          {/* Mobile: Phone + Hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="p-2 text-white-steel hover:text-safety-orange transition-colors"
              aria-label={`Call ${siteConfig.phone}`}
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 text-white-steel hover:text-safety-orange transition-colors"
              aria-expanded={isMobileOpen}
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-in nav */}
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[var(--z-overlay)] bg-black/50 transition-opacity duration-300 md:hidden",
          isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Panel */}
      <nav
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[var(--z-overlay)] w-72 bg-charcoal border-l border-border overflow-y-auto transition-transform duration-300 md:hidden",
          isMobileOpen ? "translate-x-0" : "translate-x-full"
        )}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-heading text-lg text-white-steel">Menu</span>
          <button
            type="button"
            onClick={closeMobile}
            className="p-2 text-white-steel hover:text-safety-orange transition-colors"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-1">
          {/* Services section */}
          <div className="pb-2">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
              Services
            </p>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block px-3 py-2 text-sm text-white-steel rounded-md hover:bg-white-steel/5 hover:text-safety-orange transition-colors"
                onClick={closeMobile}
              >
                {service.shortTitle}
              </Link>
            ))}
          </div>

          <div className="border-t border-border pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-sm font-medium text-white-steel rounded-md hover:bg-white-steel/5 hover:text-safety-orange transition-colors"
                onClick={closeMobile}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-border pt-4 mt-2">
            <Link
              href="/contact"
              className="btn-primary w-full justify-center"
              onClick={closeMobile}
            >
              Book Service
            </Link>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="btn-secondary w-full justify-center mt-3"
              onClick={closeMobile}
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
