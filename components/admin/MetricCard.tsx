import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function MetricCard({
  label,
  value,
  icon,
  href,
  accent = "ink",
  hint,
}: {
  label: string;
  value: number | string;
  icon: string;
  href?: string;
  accent?: "ink" | "red" | "orange" | "green" | "blue";
  hint?: string;
}) {
  const accents: Record<string, string> = {
    ink: "bg-ink-900 text-white",
    red: "bg-brand-red/10 text-brand-red",
    orange: "bg-brand-orange/10 text-brand-orange",
    green: "bg-success/10 text-success",
    blue: "bg-blue-100 text-blue-700",
  };
  const body = (
    <div className="flex items-start justify-between rounded-2xl border border-ink-200 bg-white p-5 shadow-card transition hover:shadow-card-lg">
      <div>
        <p className="text-sm font-medium text-ink-500">{label}</p>
        <p className="mt-1 font-display text-3xl font-extrabold text-ink-900">{value}</p>
        {hint && <p className="mt-1 text-xs text-ink-400">{hint}</p>}
      </div>
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accents[accent]}`}>
        <Icon name={icon} className="h-5 w-5" />
      </span>
    </div>
  );
  if (href) return <Link href={href}>{body}</Link>;
  return body;
}
