import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-gradient-fire" aria-hidden>
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-extrabold">This page fizzled out</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved. The celebration
        continues on our homepage and in the full product range.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button href="/">Go home</Button>
        <Button variant="secondary" href="/products">
          Browse products
        </Button>
        <Button variant="outline" href="/help">
          Help Centre
        </Button>
      </div>
    </div>
  );
}
