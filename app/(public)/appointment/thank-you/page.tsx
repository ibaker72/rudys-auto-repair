import type { Metadata } from "next";
import { RUDYS, telHref } from "@/lib/business/rudys";
import { CTAButton } from "@/components/ui/CTAButton";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Request Received",
  description: "Thanks for your appointment request. We'll be in touch shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="section">
      <div className="container-page max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
          <Icon name="check" className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
          Thanks — we&apos;ve got your request!
        </h1>
        <p className="mt-4 text-lg text-ink-600">
          A member of the Rudy&apos;s Auto Repair team will reach out shortly to confirm your
          appointment. If it&apos;s urgent, give us a call and we&apos;ll take care of you.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <CTAButton href={telHref()} variant="primary" size="lg" icon="phone">
            Call {RUDYS.phone}
          </CTAButton>
          <CTAButton href="/" variant="outline" size="lg">
            Back to Home
          </CTAButton>
        </div>

        <div className="mt-10 rounded-2xl border border-ink-200 bg-white p-6 text-left">
          <h2 className="font-bold text-ink-900">What happens next?</h2>
          <ol className="mt-4 space-y-3 text-sm text-ink-700">
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">1</span>
              We review your request and confirm a time that works for you.
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">2</span>
              You drop off your vehicle — we inspect and send a clear estimate.
            </li>
            <li className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">3</span>
              You approve from your phone, and we keep you updated until it&apos;s ready.
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
