import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { ServiceCategory } from "@/lib/business/types";

export function ServiceCard({ service }: { service: ServiceCategory }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-red/30 hover:shadow-card-lg"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-brand-orange transition group-hover:bg-brand-red group-hover:text-white">
        <Icon name={service.icon} className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-ink-900">{service.shortName}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-600">{service.tagline}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
        Learn more
        <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
      {service.popular && (
        <span className="absolute right-4 top-4 rounded-full bg-brand-orange/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-orange">
          Popular
        </span>
      )}
    </Link>
  );
}
