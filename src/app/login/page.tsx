"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/account";
  const [form, setForm] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Login failed.");
        return;
      }
      router.push(data.role === "admin" ? "/admin" : next);
      router.refresh();
    } catch {
      setError("Network problem — please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <TextInput label="Email" type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
      <TextInput label="Password" type="password" required autoComplete="current-password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
      {error && (
        <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2.5 text-xs font-semibold text-danger">
          {error}
        </p>
      )}
      <Button size="lg" type="submit" className="w-full" disabled={busy}>
        {busy ? "Signing in…" : "Sign In"}
      </Button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-3xl font-extrabold">Sign In</h1>
      <p className="mt-2 text-sm text-muted">
        Retail customers, wholesale buyers and administrators sign in here.
      </p>

      <div className="mt-8 rounded-2xl border border-line-soft bg-charcoal p-6">
        <Suspense>
          <LoginForm />
        </Suspense>
        <p className="mt-5 text-center text-sm text-muted">
          New here?{" "}
          <Link href="/register" className="font-semibold text-ember hover:underline">
            Create a retail account
          </Link>{" "}
          or{" "}
          <Link href="/wholesale/register" className="font-semibold text-gold hover:underline">
            apply for wholesale
          </Link>
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-line p-4 text-xs leading-relaxed text-muted">
        <p className="mb-1 font-bold text-cream-dim">Demo accounts (placeholder data):</p>
        <p>Admin — admin@chhabraagencies.example / Admin@1990</p>
        <p>Retail — retail@example.com / Retail@123</p>
        <p>Wholesale (approved) — wholesale@example.com / Wholesale@123</p>
        <p>Wholesale (pending) — applicant@example.com / Applicant@123</p>
      </div>
    </div>
  );
}
