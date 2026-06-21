"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: "dashboard" },
  { label: "Appointments", href: "/admin/appointments", icon: "calendar" },
  { label: "Repair Orders", href: "/admin/repair-orders", icon: "clipboard-list" },
  { label: "Customers", href: "/admin/customers", icon: "users" },
  { label: "Vehicles", href: "/admin/vehicles", icon: "car" },
  { label: "Reviews", href: "/admin/reviews", icon: "star" },
  { label: "Reminders", href: "/admin/reminders", icon: "bell" },
  { label: "Settings", href: "/admin/settings", icon: "settings" },
];

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex h-full flex-col gap-1 p-3">
      <Link href="/admin" className="mb-3 flex items-center gap-2.5 px-2 py-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red text-white">
          <Icon name="wrench" className="h-5 w-5" />
        </span>
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-extrabold text-white">Rudy&apos;s OS</span>
          <span className="text-[10px] uppercase tracking-wider text-ink-400">Admin Console</span>
        </span>
      </Link>
      {NAV.map((n) => {
        const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              active
                ? "bg-brand-red text-white"
                : "text-ink-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Icon name={n.icon} className="h-4 w-4" />
            {n.label}
          </Link>
        );
      })}
      <div className="mt-auto px-2 pt-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink-400 hover:text-white"
        >
          <Icon name="external-link" className="h-3.5 w-3.5" />
          View public site
        </Link>
      </div>
    </nav>
  );
}
