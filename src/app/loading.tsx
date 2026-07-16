export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10" aria-busy="true" aria-label="Loading page">
      <div className="skeleton mb-8 h-9 w-64 rounded-xl" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-line-soft">
            <div className="skeleton aspect-square" />
            <div className="space-y-2.5 p-4">
              <div className="skeleton h-3 w-1/2 rounded" />
              <div className="skeleton h-4 w-4/5 rounded" />
              <div className="skeleton h-5 w-2/5 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
