"use client";

import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-6xl" aria-hidden>🎆</p>
      <h1 className="mt-6 font-display text-2xl font-extrabold">
        That one didn&apos;t light properly
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Something went wrong loading this page. Please try again — if it keeps happening, message
        us on WhatsApp and we&apos;ll sort it out.
      </p>
      {error.digest && <p className="mt-2 text-xs text-faint">Reference: {error.digest}</p>}
      <div className="mt-7 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button variant="secondary" href="/">
          Go home
        </Button>
      </div>
    </div>
  );
}
