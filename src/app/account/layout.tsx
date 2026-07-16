import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { AccountNav } from "@/components/account/AccountNav";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/account");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold">My Account</h1>
        <p className="mt-1 text-sm text-muted">
          Signed in as <span className="font-semibold text-cream-dim">{user.name}</span> ({user.email})
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <AccountNav role={user.role} />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
