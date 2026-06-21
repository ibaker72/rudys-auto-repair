import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { RUDYS, fullAddress } from "@/lib/business/rudys";
import { hasDatabase, hasEmail, hasSms, hasAutoFiveStar } from "@/lib/env";
import { PageHeader } from "@/components/admin/PageHeader";
import { Icon } from "@/components/ui/Icon";

async function logout() {
  "use server";
  cookies().delete("rudys_admin");
  redirect("/admin-login");
}

function StatusRow({ label, active, detail }: { label: string; active: boolean; detail: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div>
        <p className="font-semibold text-ink-900">{label}</p>
        <p className="text-xs text-ink-500">{detail}</p>
      </div>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
          active ? "bg-success/10 text-success" : "bg-ink-100 text-ink-500"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-success" : "bg-ink-400"}`} />
        {active ? "Connected" : "Inactive"}
      </span>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Business configuration & integrations" />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Business */}
        <div className="rounded-2xl border border-ink-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
            <Icon name="wrench" className="h-4 w-4 text-brand-red" /> Business Profile
          </h2>
          <dl className="mt-4 space-y-2.5 text-sm">
            <Row label="Name">{RUDYS.legalName}</Row>
            <Row label="Phone">{RUDYS.phone}</Row>
            <Row label="Email">{RUDYS.email}</Row>
            <Row label="Address">{fullAddress()}</Row>
            <Row label="Vertical">{RUDYS.vertical}</Row>
            <Row label="Services">{RUDYS.services.length} configured</Row>
            <Row label="Service Areas">{RUDYS.serviceAreas.length} configured</Row>
          </dl>
          <p className="mt-4 rounded-xl bg-ink-50 p-3 text-xs text-ink-500">
            Business details are managed in <code>lib/business/rudys.ts</code> (and overridable via
            environment variables) — the single source of truth for the whole platform.
          </p>
        </div>

        {/* Integrations */}
        <div className="rounded-2xl border border-ink-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
            <Icon name="settings" className="h-4 w-4 text-brand-red" /> Integrations
          </h2>
          <div className="mt-2 divide-y divide-ink-100">
            <StatusRow label="Supabase Database" active={hasDatabase} detail="Customer, vehicle & repair data" />
            <StatusRow label="Resend Email" active={hasEmail} detail="Transactional & marketing email" />
            <StatusRow label="Twilio SMS" active={hasSms} detail="Text updates & review requests" />
            <StatusRow label="AutoFiveStar" active={hasAutoFiveStar} detail="Reputation management sync" />
          </div>
          <p className="mt-4 rounded-xl bg-ink-50 p-3 text-xs text-ink-500">
            Add the corresponding environment variables to activate each integration. The platform
            runs fully in demo mode until then.
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <form action={logout}>
          <button className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50">
            <Icon name="external-link" className="h-4 w-4" /> Sign Out
          </button>
        </form>
      </div>
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-ink-400">{label}</dt>
      <dd className="text-right font-medium text-ink-700">{children}</dd>
    </div>
  );
}
