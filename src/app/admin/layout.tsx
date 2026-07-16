import Link from "next/link";
import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireRole("admin");
  if (!admin) redirect("/login?next=/admin");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Admin Dashboard</h1>
          <p className="text-xs text-muted">
            Signed in as {admin.email} • All admin changes are audit-logged
          </p>
        </div>
        <Link href="/" className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-cream-dim hover:border-ember hover:text-ember">
          ← Back to storefront
        </Link>
      </div>
      <AdminNav />
      <div className="mt-6">{children}</div>
    </div>
  );
}
