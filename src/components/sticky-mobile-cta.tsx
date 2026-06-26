"use client";

import { Phone, Calendar } from "lucide-react";
import { siteConfig } from "@/lib/site.config";

export function StickyMobileCTA() {
  return (
    <div className="mobile-cta-bar md:hidden" role="complementary" aria-label="Quick actions">
      <a href={`tel:${siteConfig.phoneRaw}`} aria-label={`Call ${siteConfig.phone}`}>
        <Phone className="h-4 w-4" />
        Call Now
      </a>
      <a href="/contact">
        <Calendar className="h-4 w-4" />
        Book Service
      </a>
    </div>
  );
}
