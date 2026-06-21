import Link from "next/link";
import { RUDYS, telHref } from "@/lib/business/rudys";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-red">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink-900">Page not found</h1>
      <p className="mt-2 max-w-md text-ink-600">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on
        the road.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3 font-semibold text-white hover:bg-red-700"
        >
          Back to Home
        </Link>
        <a
          href={telHref()}
          className="inline-flex items-center justify-center rounded-xl border-2 border-ink-200 bg-white px-6 py-3 font-semibold text-ink-900 hover:bg-ink-50"
        >
          Call {RUDYS.phone}
        </a>
      </div>
    </div>
  );
}
