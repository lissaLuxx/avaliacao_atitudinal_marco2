import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";

export default async function StudentPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const s = await getStudent(studentId);
  if (!s) notFound();

  const rows: [string, string | number][] = [
    ["Nome", s.nome],
    ["Matrícula", s.matricula],
    ["Status", s.status],
    ["Nº de chamada", s.numeroChamada],
    ["E-mail institucional", s.emailInstitucional],
    ["Turma", s.turmaId],
    ["Criado em", new Date(s.criadoEm).toLocaleString("pt-BR")],
    ["Atualizado em", new Date(s.atualizadoEm).toLocaleString("pt-BR")],
  ];

  return (
    <dl className="grid gap-4">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs font-medium text-slate-500">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
