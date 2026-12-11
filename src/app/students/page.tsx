import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { TextField } from "@/components/ui/text-field";
import { listStudents } from "@/lib/data";

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const all = await listStudents();
  const students = query
    ? all.filter(
        (s) =>
          s.nome.toLowerCase().includes(query) ||
          s.matricula.includes(query),
      )
    : all;

  return (
    <>
      <form
        action="/students"
        className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="sm:w-80">
          <TextField
            label="Buscar por nome ou matrícula"
            name="q"
            type="search"
            defaultValue={q}
          />
        </div>
        <Button type="submit">Buscar</Button>
      </form>

      {students.length === 0 ? (
        <p className="text-muted">Nenhum estudante encontrado.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {students.map((s) => (
            <li key={s.id}>
              <Link
                href={`/students/${s.id}`}
                className="flex h-full flex-col gap-2 rounded-card border border-border bg-surface p-4 transition-colors hover:bg-neutral-soft"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm text-muted">
                    {s.matricula}
                  </span>
                  <StatusBadge status={s.status} />
                </span>
                <span className="font-medium">{s.nome}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
