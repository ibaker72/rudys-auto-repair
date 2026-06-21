import Link from "next/link";
import { RUDYS, telHref, fullAddress } from "@/lib/business/rudys";
import { Icon } from "@/components/ui/Icon";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const topServices = RUDYS.services.slice(0, 6);
  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red text-white">
              <Icon name="wrench" className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold text-white">
              Rudy&apos;s Auto Repair
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{RUDYS.tagline}</p>
          <div className="mt-4 flex gap-3">
            {RUDYS.social.facebook && (
              <a href={RUDYS.social.facebook} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-ink-800 p-2 hover:bg-ink-700" aria-label="Facebook">
                <Icon name="users" className="h-4 w-4" />
              </a>
            )}
            <a href={RUDYS.reviewUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-ink-800 p-2 hover:bg-ink-700" aria-label="Reviews">
              <Icon name="star" className="h-4 w-4" />
            </a>
            <a href={RUDYS.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-ink-800 p-2 hover:bg-ink-700" aria-label="Map">
              <Icon name="map-pin" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {topServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.shortName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-semibold text-brand-orange hover:text-orange-400">
                View all services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Service Areas</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {RUDYS.serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="hover:text-white">
                  {a.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Visit Us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <Icon name="map-pin" className="mt-0.5 h-4 w-4 text-brand-orange" />
              <span>{fullAddress()}</span>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="phone" className="h-4 w-4 text-brand-orange" />
              <a href={telHref()} className="font-semibold text-white hover:text-brand-orange">
                {RUDYS.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="mail" className="h-4 w-4 text-brand-orange" />
              <a href={`mailto:${RUDYS.email}`} className="hover:text-white">
                {RUDYS.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Icon name="clock" className="mt-0.5 h-4 w-4 text-brand-orange" />
              <span>
                Mon–Fri: 8AM–6PM
                <br />
                Sat: 8AM–2PM · Sun: Closed
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-400 sm:flex-row">
          <p>
            © {year} {RUDYS.legalName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            <Link href="/admin" className="hover:text-white">
              Staff Login
            </Link>
            <span>·</span>
            <span>Built on Rudy&apos;s Auto Repair OS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
