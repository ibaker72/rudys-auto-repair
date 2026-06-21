import Link from "next/link";
import { RUDYS, telHref } from "@/lib/business/rudys";
import { Icon } from "@/components/ui/Icon";

export default function StatusLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <header className="border-b border-ink-200 bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red text-white">
              <Icon name="wrench" className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold text-ink-900">
              Rudy&apos;s Auto Repair
            </span>
          </Link>
          <a href={telHref()} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
            <Icon name="phone" className="h-4 w-4" />
            {RUDYS.phone}
          </a>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-ink-200 bg-white py-6 text-center text-xs text-ink-400">
        © {new Date().getFullYear()} {RUDYS.legalName} · {RUDYS.address.street}, {RUDYS.address.city},{" "}
        {RUDYS.address.state}
      </footer>
    </div>
  );
}
