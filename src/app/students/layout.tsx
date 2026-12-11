import { ThemeToggle } from "@/components/theme/theme-toggle";

export default function StudentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-page px-4 py-6 sm:px-6 md:py-8 lg:px-8">
      <header className="mb-6 flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between md:mb-8">
        <div>
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
            Estudantes — Avaliação Atitudinal
          </h1>
          <p className="mt-1 text-sm text-muted">
            Acompanhamento formativo e registros atitudinais
          </p>
        </div>
        <ThemeToggle />
      </header>
      {children}
    </main>
  );
}
