import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { env } from "@/lib/env";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Staff Login", robots: { index: false } };

async function login(formData: FormData) {
  "use server";
  const token = String(formData.get("token") || "");
  const next = String(formData.get("next") || "/admin");
  if (env.adminAccessToken && token === env.adminAccessToken) {
    cookies().set("rudys_admin", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    redirect(next.startsWith("/admin") ? next : "/admin");
  }
  redirect("/admin-login?error=1");
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { error?: string; next?: string };
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-card-lg">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-red text-white">
            <Icon name="wrench" className="h-5 w-5" />
          </span>
          <div className="leading-none">
            <p className="font-display text-lg font-extrabold text-ink-900">Rudy&apos;s OS</p>
            <p className="text-xs uppercase tracking-wider text-ink-400">Admin Console</p>
          </div>
        </div>
        <h1 className="mt-6 text-xl font-bold text-ink-900">Staff login</h1>
        <p className="mt-1 text-sm text-ink-500">Enter your access token to continue.</p>
        {searchParams.error && (
          <p className="mt-4 rounded-lg bg-brand-red/10 px-3 py-2 text-sm text-brand-red">
            Invalid token. Please try again.
          </p>
        )}
        <form action={login} className="mt-6 space-y-4">
          <input type="hidden" name="next" value={searchParams.next ?? "/admin"} />
          <input
            type="password"
            name="token"
            placeholder="Access token"
            className="input"
            autoFocus
            required
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-brand-red px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
