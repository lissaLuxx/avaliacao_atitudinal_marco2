export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Carregando estudantes...</span>
      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <li
            key={i}
            className="h-20 animate-pulse rounded-card border border-border bg-neutral-soft"
          />
        ))}
      </ul>
    </div>
  );
}
