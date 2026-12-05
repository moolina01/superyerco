export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 pt-6">
      <div className="h-4 w-48 rounded bg-linea" />
      <div className="mt-4 h-28 rounded-3xl bg-linea" />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] rounded-3xl bg-linea/70" />
        ))}
      </div>
    </div>
  );
}
