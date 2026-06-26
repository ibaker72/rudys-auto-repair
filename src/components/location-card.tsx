import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Location } from "@/lib/locations";

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <Link
      href={`/locations/${location.slug}`}
      className={cn(
        "group relative flex flex-col gap-4 rounded-lg border border-[#E8E4DE] bg-white p-6 transition-all hover:border-[#FF6B35] hover:shadow-lg"
      )}
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1C1C1E]",
            "transition-colors group-hover:bg-[#FF6B35]"
          )}
        >
          <MapPin className="h-6 w-6 text-white" />
        </div>
        <div className="flex items-center gap-1.5 text-sm text-zinc-500">
          <Clock className="h-4 w-4" />
          <span>{location.driveTime}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-lg font-bold text-[#1C1C1E] transition-colors group-hover:text-[#FF6B35]">
          {location.city}, {location.state}
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600">
          {location.description}
        </p>
      </div>

      <span className="absolute right-4 top-4 mt-12 text-xs font-medium uppercase tracking-widest text-zinc-300 transition-colors group-hover:text-[#FF6B35]">
        &rarr;
      </span>
    </Link>
  );
}
