import { redirect } from "next/navigation";
import { MapPin } from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import { getDb } from "@/lib/server/store";
import { EmptyState } from "@/components/ui/misc";
import { AddressForm } from "@/components/account/AddressForm";

export default async function AddressesPage() {
  const session = await getSessionUser();
  if (!session) redirect("/login");
  const user = getDb().users.get(session.id);
  const addresses = user?.addresses ?? [];

  return (
    <div className="space-y-6">
      {addresses.length === 0 ? (
        <EmptyState
          title="No saved addresses"
          detail="Save your delivery or shop address below to speed up checkout."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((addr) => (
            <div key={addr.id} className="rounded-2xl border border-line-soft bg-charcoal p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gold">
                <MapPin size={13} aria-hidden /> {addr.label}
                {addr.isDefault && <span className="rounded-full bg-ember/15 px-2 py-0.5 text-[10px] text-ember">Default</span>}
              </p>
              <p className="mt-2.5 text-sm font-bold">{addr.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-cream-dim">
                {addr.line1}
                {addr.line2 && <>, {addr.line2}</>}
                <br />
                {addr.district}, {addr.stateName} — {addr.pin}
              </p>
              <p className="mt-1.5 text-xs text-muted">{addr.phone}</p>
              {addr.gstin && <p className="mt-1 text-xs text-muted">GSTIN: {addr.gstin}</p>}
            </div>
          ))}
        </div>
      )}
      <AddressForm />
    </div>
  );
}
