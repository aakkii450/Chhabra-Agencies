"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Registration failed.");
        return;
      }
      router.push("/account");
      router.refresh();
    } catch {
      setError("Network problem — please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-extrabold">Create Retail Account</h1>
      <p className="mt-2 text-sm text-muted">
        Track orders, save addresses and wishlists, reorder in one click and download GST
        invoices.
      </p>

      <div className="mt-8 rounded-2xl border border-line-soft bg-charcoal p-6">
        <form onSubmit={submit} className="space-y-4">
          <TextInput label="Full name" required autoComplete="name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <TextInput label="Email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <TextInput label="Mobile number" required inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <TextInput label="Password" type="password" required minLength={8} autoComplete="new-password" hint="Minimum 8 characters" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
          {error && (
            <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2.5 text-xs font-semibold text-danger">
              {error}
            </p>
          )}
          <Button size="lg" type="submit" className="w-full" disabled={busy}>
            {busy ? "Creating account…" : "Create Account"}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Buying for a shop or events business?{" "}
          <Link href="/wholesale/register" className="font-semibold text-gold hover:underline">
            Apply for a wholesale account
          </Link>
        </p>
        <p className="mt-2 text-center text-sm text-muted">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-ember hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
