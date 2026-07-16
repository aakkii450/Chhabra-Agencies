"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Field";

const TOPICS = [
  { value: "wholesale", label: "Wholesale enquiry" },
  { value: "price-list", label: "Request price list" },
  { value: "callback", label: "Request a callback" },
  { value: "contact", label: "Order / general support" },
];

function FormInner() {
  const params = useSearchParams();
  const initialTopic = TOPICS.some((t) => t.value === params.get("topic"))
    ? (params.get("topic") as string)
    : "contact";

  const [form, setForm] = useState({
    kind: initialTopic,
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-success/30 bg-charcoal p-8 text-center">
        <p className="text-4xl" aria-hidden>🙏</p>
        <h2 className="mt-3 font-display text-xl font-extrabold">Message received</h2>
        <p className="mt-2 text-sm text-muted">
          Our team responds within one working day — usually much faster on WhatsApp during
          business hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line-soft bg-charcoal p-6">
      <SelectInput label="Topic" value={form.kind} onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value }))}>
        {TOPICS.map((t) => (
          <option key={t.value} value={t.value}>{t.label}</option>
        ))}
      </SelectInput>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Your name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        <TextInput label="Mobile number" inputMode="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
      </div>
      <TextInput label="Email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
      <TextArea label="Message" required rows={5} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} placeholder="Tell us your requirement, district and any timelines…" />
      {state === "error" && (
        <p role="alert" className="text-xs font-semibold text-danger">
          Could not send right now — please retry or use WhatsApp.
        </p>
      )}
      <Button size="lg" type="submit" disabled={state === "busy"}>
        {state === "busy" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense>
      <FormInner />
    </Suspense>
  );
}
