"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect, useTransition } from "react";
import { Icon } from "@/components/ui/Icon";

/** Debounced search box that syncs a `q` URL param for server-side filtering. */
export function SearchBox({ placeholder = "Search…" }: { placeholder?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [value, setValue] = useState(params.get("q") ?? "");
  const [, startTransition] = useTransition();

  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(Array.from(params.entries()));
      if (value) next.set("q", value);
      else next.delete("q");
      startTransition(() => router.replace(`${pathname}?${next.toString()}`));
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div className="relative w-full sm:w-72">
      <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/30"
      />
    </div>
  );
}

/** Status filter pills driven by the `status` URL param. */
export function FilterPills({
  options,
  param = "status",
}: {
  options: { label: string; value: string }[];
  param?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const current = params.get(param) ?? "";

  const set = (value: string) => {
    const next = new URLSearchParams(Array.from(params.entries()));
    if (value) next.set(param, value);
    else next.delete(param);
    router.replace(`${pathname}?${next.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      {[{ label: "All", value: "" }, ...options].map((o) => (
        <button
          key={o.value}
          onClick={() => set(o.value)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            current === o.value
              ? "bg-ink-900 text-white"
              : "bg-white text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
