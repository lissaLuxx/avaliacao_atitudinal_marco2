export default function StudentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-8 sm:px-6">
      <header className="mb-8 border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold tracking-tight">
          Estudantes — Avaliação Atitudinal
        </h1>
      </header>
      {children}
    </main>
  );
}
