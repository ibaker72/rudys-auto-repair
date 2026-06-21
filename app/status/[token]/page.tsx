import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRepairOrderByToken } from "@/lib/data/queries";
import { RUDYS, telHref } from "@/lib/business/rudys";
import { Icon } from "@/components/ui/Icon";
import { RepairOrderStatusStepper } from "@/components/repair/RepairOrderStatusStepper";
import { EstimateTable } from "@/components/repair/EstimateTable";
import { EstimateApproval } from "@/components/repair/EstimateApproval";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { REPAIR_STATUS } from "@/lib/repair-status";
import { vehicleLabel, dateTime, shortDate, miles } from "@/lib/format";

export const metadata: Metadata = {
  title: "Repair Status",
  robots: { index: false, follow: false },
};

export default async function StatusPage({ params }: { params: { token: string } }) {
  const ro = await getRepairOrderByToken(params.token);
  if (!ro) notFound();

  const visibleUpdates = (ro.updates ?? [])
    .filter((u) => u.customerVisible)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const needsApproval = ro.status === "waiting_approval" || ro.status === "estimate_ready";

  return (
    <div className="container-page max-w-4xl py-10">
      {/* Header */}
      <div className="rounded-2xl bg-ink-900 p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-ink-400">Repair Order #{ro.roNumber}</p>
            <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
              {vehicleLabel(ro.vehicle)}
            </h1>
            {ro.customer && (
              <p className="mt-1 text-sm text-ink-300">
                {ro.customer.firstName} {ro.customer.lastName}
                {ro.vehicle?.plate ? ` · Plate ${ro.vehicle.plate}` : ""}
                {ro.mileageIn ? ` · ${miles(ro.mileageIn)}` : ""}
              </p>
            )}
          </div>
          <StatusBadge kind="repair" status={ro.status} />
        </div>
        <p className="mt-4 rounded-xl bg-white/5 p-4 text-sm text-ink-200">
          {REPAIR_STATUS[ro.status].customer}
        </p>
        {ro.promisedAt && (
          <p className="mt-3 flex items-center gap-2 text-sm text-ink-300">
            <Icon name="clock" className="h-4 w-4 text-brand-orange" />
            Estimated ready: {dateTime(ro.promisedAt)}
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Progress */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-ink-500">Progress</h2>
            <RepairOrderStatusStepper status={ro.status} />
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-2">
          {ro.customerNotes && (
            <div className="rounded-2xl border border-ink-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
                <Icon name="message-square" className="h-4 w-4 text-brand-red" /> Note from the shop
              </h2>
              <p className="mt-3 text-ink-700">{ro.customerNotes}</p>
            </div>
          )}

          {/* Estimate */}
          {ro.items && ro.items.length > 0 && (
            <div className="rounded-2xl border border-ink-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
                <Icon name="wallet" className="h-4 w-4 text-brand-red" /> Your Estimate
              </h2>
              <div className="mt-4">
                <EstimateTable items={ro.items} />
              </div>
              {needsApproval && (
                <div className="mt-5">
                  <p className="mb-3 text-sm text-ink-600">
                    Review the estimate above and let us know how you&apos;d like to proceed.
                  </p>
                  <EstimateApproval token={ro.statusToken} />
                </div>
              )}
            </div>
          )}

          {/* Timeline */}
          <div className="rounded-2xl border border-ink-200 bg-white p-6">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-500">
              <Icon name="clock" className="h-4 w-4 text-brand-red" /> Recent Updates
            </h2>
            {visibleUpdates.length === 0 ? (
              <p className="mt-3 text-sm text-ink-500">No updates yet — check back soon.</p>
            ) : (
              <ul className="mt-4 space-y-4">
                {visibleUpdates.map((u) => (
                  <li key={u.id} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-red" />
                    <div>
                      <p className="text-sm text-ink-800">{u.message}</p>
                      <p className="text-xs text-ink-400">{dateTime(u.createdAt)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ink-200 bg-white p-6 sm:flex-row">
        <div>
          <h2 className="font-bold text-ink-900">Questions about your repair?</h2>
          <p className="text-sm text-ink-500">We&apos;re here to help — give us a call anytime.</p>
        </div>
        <a
          href={telHref()}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3 font-semibold text-white hover:bg-red-700"
        >
          <Icon name="phone" className="h-5 w-5" />
          {RUDYS.phone}
        </a>
      </div>
      <p className="mt-4 text-center text-xs text-ink-400">
        Started {shortDate(ro.createdAt)} · This is a secure, private link for your repair.
      </p>
    </div>
  );
}
