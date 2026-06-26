import Link from "next/link";
import {
  Droplets,
  CircleDot,
  Activity,
  Snowflake,
  Cog,
  Circle,
  ClipboardCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/services";

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  CircleDot,
  Activity,
  Snowflake,
  Cog,
  Circle,
  ClipboardCheck,
  Zap,
};

interface ServiceCardProps {
  service: Service;
  featured?: boolean;
}

export function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Circle;

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex flex-col gap-4 rounded-lg border border-[#E8E4DE] bg-white p-6 transition-all hover:border-[#FF6B35] hover:shadow-lg",
        featured && "md:col-span-2 md:flex-row md:items-start md:gap-8"
      )}
    >
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1C1C1E]",
          "transition-colors group-hover:bg-[#FF6B35]"
        )}
      >
        <Icon className="h-6 w-6 text-white" />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-lg font-bold text-[#1C1C1E] group-hover:text-[#FF6B35] transition-colors">
          {service.shortTitle}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-600">
          {service.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-3 text-sm">
          <span className="font-semibold text-[#1C1C1E]">
            {service.priceRange}
          </span>
          <span className="text-zinc-400">|</span>
          <span className="text-zinc-500">{service.duration}</span>
        </div>
      </div>

      <span className="absolute right-4 top-4 text-xs font-medium uppercase tracking-widest text-zinc-300 transition-colors group-hover:text-[#FF6B35]">
        &rarr;
      </span>
    </Link>
  );
}
