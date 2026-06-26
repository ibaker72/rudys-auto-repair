import Link from "next/link";
import { siteConfig } from "@/lib/site.config";

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-8xl font-heading text-[#FF6B35]">404</p>

        <h1 className="mt-6 text-4xl font-heading text-white-steel md:text-5xl">
          Wrong Turn?
        </h1>

        <p className="mt-4 text-lg text-muted leading-relaxed">
          Looks like this page has left the shop. No worries — let&apos;s get
          you back on the road.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-muted">
            Popular Pages
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="text-sm text-[#FF6B35] hover:underline"
            >
              Our Services
            </Link>
            <Link
              href="/reviews"
              className="text-sm text-[#FF6B35] hover:underline"
            >
              Customer Reviews
            </Link>
            <Link
              href="/locations"
              className="text-sm text-[#FF6B35] hover:underline"
            >
              Service Areas
            </Link>
            <Link
              href="/faq"
              className="text-sm text-[#FF6B35] hover:underline"
            >
              FAQ
            </Link>
            <Link
              href="/about"
              className="text-sm text-[#FF6B35] hover:underline"
            >
              About Us
            </Link>
          </div>
        </div>

        <p className="mt-10 text-sm text-muted">
          Need immediate help? Call us at{" "}
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="font-semibold text-[#FF6B35] hover:underline"
          >
            {siteConfig.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
