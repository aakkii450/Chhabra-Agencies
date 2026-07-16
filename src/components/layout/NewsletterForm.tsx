"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "newsletter", name: "Newsletter signup", email, message: "Newsletter subscription" }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="rounded-full border border-success/40 bg-success/10 px-5 py-2.5 text-sm font-semibold text-success">
        Subscribed — see you before the season!
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-md gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full rounded-full border border-line bg-charcoal px-4 py-2.5 text-sm text-cream placeholder:text-faint focus:border-ember focus:outline-none"
      />
      <button
        type="submit"
        disabled={state === "busy"}
        className="shrink-0 rounded-full bg-ember px-5 py-2.5 text-sm font-bold text-night hover:bg-gold disabled:opacity-50"
      >
        {state === "busy" ? "…" : "Subscribe"}
      </button>
      {state === "error" && (
        <span role="alert" className="sr-only">
          Subscription failed, please retry.
        </span>
      )}
    </form>
  );
}
