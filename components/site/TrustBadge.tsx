import { Icon } from "@/components/ui/Icon";

export function TrustBadge({
  icon,
  title,
  description,
  variant = "light",
}: {
  icon: string;
  title: string;
  description?: string;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  return (
    <div className="flex items-start gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          dark ? "bg-white/10 text-brand-orange" : "bg-brand-red/10 text-brand-red"
        }`}
      >
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div>
        <p className={`text-sm font-bold ${dark ? "text-white" : "text-ink-900"}`}>{title}</p>
        {description && (
          <p className={`mt-0.5 text-sm ${dark ? "text-ink-300" : "text-ink-600"}`}>{description}</p>
        )}
      </div>
    </div>
  );
}
