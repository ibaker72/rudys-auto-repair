import Link from "next/link";
import type { Vehicle } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { vehicleLabel, miles } from "@/lib/format";

export function CustomerVehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link
      href={`/admin/vehicles/${vehicle.id}`}
      className="flex items-center gap-4 rounded-xl border border-ink-200 bg-white p-4 transition hover:border-brand-red/30 hover:shadow-card"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-brand-orange">
        <Icon name="car" className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-ink-900">{vehicleLabel(vehicle)}</p>
        <p className="truncate text-xs text-ink-500">
          {vehicle.plate ? `Plate ${vehicle.plate} · ` : ""}
          {miles(vehicle.mileage)}
          {vehicle.color ? ` · ${vehicle.color}` : ""}
        </p>
      </div>
      <Icon name="chevron-right" className="h-4 w-4 text-ink-300" />
    </Link>
  );
}
