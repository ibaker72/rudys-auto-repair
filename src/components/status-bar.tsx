import { siteConfig } from "@/lib/site.config";

export function StatusBar() {
  return (
    <div className="bg-[#FF6B35] text-white py-2 px-4">
      <div className="mx-auto max-w-7xl flex items-center justify-center gap-2 text-sm font-medium tracking-wide">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
        </span>
        <span>
          NOW OPEN — Mon–Fri {siteConfig.hours.weekday} | Sat{" "}
          {siteConfig.hours.saturday}
        </span>
      </div>
    </div>
  );
}
