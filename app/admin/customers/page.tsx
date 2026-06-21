import Link from "next/link";
import { listCustomers } from "@/lib/data/queries";
import { PageHeader } from "@/components/admin/PageHeader";
import { SearchBox } from "@/components/admin/SearchBox";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { initials } from "@/lib/format";

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const all = await listCustomers();
  const q = (searchParams.q ?? "").toLowerCase();
  const rows = all.filter((c) =>
    !q
      ? true
      : [c.firstName, c.lastName, c.phone, c.email]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q))
  );

  return (
    <>
      <PageHeader title="Customers" subtitle={`${all.length} total`} />
      <div className="mb-4">
        <SearchBox placeholder="Search name, phone, email…" />
      </div>

      {rows.length === 0 ? (
        <EmptyState icon="users" title="No customers found" />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((c) => (
            <Link
              key={c.id}
              href={`/admin/customers/${c.id}`}
              className="flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-4 transition hover:border-brand-red/30 hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 font-bold text-brand-red">
                {initials(c.firstName, c.lastName)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-ink-900">{c.firstName} {c.lastName}</p>
                <p className="flex items-center gap-1 truncate text-xs text-ink-500">
                  <Icon name="phone" className="h-3 w-3" /> {c.phone || "—"}
                </p>
              </div>
              <Icon name="chevron-right" className="h-4 w-4 text-ink-300" />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
