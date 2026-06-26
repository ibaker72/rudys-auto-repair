import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site.config";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="bg-charcoal border-t border-border" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* About Column */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-heading text-xl tracking-tight text-white-steel">
                RUDY&apos;S
              </span>
              <span className="ml-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
                Auto Repair
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed mb-4">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {siteConfig.certifications.map((cert) => (
                <span key={cert} className="badge">
                  {cert}
                </span>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href={siteConfig.social.google}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted hover:text-safety-orange transition-colors"
                aria-label="Google Maps"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted hover:text-safety-orange transition-colors"
                aria-label="Facebook"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.yelp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted hover:text-safety-orange transition-colors"
                aria-label="Yelp"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted hover:text-safety-orange transition-colors"
                aria-label="Instagram"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-heading text-sm text-white-steel mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-muted hover:text-safety-orange transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas Column */}
          <div>
            <h3 className="font-heading text-sm text-white-steel mb-4">Service Areas</h3>
            <ul className="space-y-2">
              {siteConfig.serviceAreas.map((area) => (
                <li key={area}>
                  <Link
                    href={`/locations/${area.toLowerCase().replace(/ /g, "-")}`}
                    className="text-sm text-muted hover:text-safety-orange transition-colors"
                  >
                    {area}, TX
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="font-heading text-sm text-white-steel mb-4">Contact</h3>
            <address className="not-italic space-y-3 text-sm text-muted">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-safety-orange" />
                <a
                  href={siteConfig.social.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white-steel transition-colors"
                >
                  {siteConfig.address.full}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-safety-orange" />
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="hover:text-white-steel transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-safety-orange" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white-steel transition-colors"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-safety-orange" />
                <div>
                  <p>Mon-Fri: {siteConfig.hours.weekday}</p>
                  <p>Saturday: {siteConfig.hours.saturday}</p>
                  <p>Sunday: {siteConfig.hours.sunday}</p>
                </div>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="hover:text-white-steel transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/sitemap.xml"
                className="hover:text-white-steel transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
