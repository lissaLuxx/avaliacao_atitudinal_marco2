import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/ui/status-badge";
import { getStudent } from "@/lib/data";

export default async function StudentPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const s = await getStudent(studentId);
  if (!s) notFound();

  const rows: [string, React.ReactNode][] = [
    ["Nome", s.nome],
    ["Matrícula", s.matricula],
    ["Status", <StatusBadge key="status" status={s.status} />],
    ["Nº de chamada", s.numeroChamada],
    ["E-mail institucional", s.emailInstitucional],
    ["Turma", s.turmaId],
    ["Criado em", new Date(s.criadoEm).toLocaleString("pt-BR")],
    ["Atualizado em", new Date(s.atualizadoEm).toLocaleString("pt-BR")],
  ];

  return (
    <dl className="grid grid-cols-1 gap-4 rounded-card border border-border bg-surface p-4 sm:grid-cols-2 sm:p-6">
      {rows.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-xs font-medium text-muted">{k}</dt>
          <dd className="mt-1 break-words">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
