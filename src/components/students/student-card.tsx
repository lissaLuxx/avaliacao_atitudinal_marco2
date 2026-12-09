"use client";

import type { Student, StudentStatus } from "@/types/domain";

type StudentCardProps = {
  student: Student;
  averageScore?: number;
  lastEvaluationDate?: string;
  onSelect?: (student: Student) => void;
};

const STATUS_LABELS: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

const STATUS_STYLES: Record<StudentStatus, string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  inactive: "bg-slate-100 text-slate-700 border-slate-200",
  transferred: "bg-amber-50 text-amber-700 border-amber-200",
};

export function StudentCard({
  student,
  averageScore,
  lastEvaluationDate,
  onSelect,
}: StudentCardProps) {
  const readableStatus = STATUS_LABELS[student.status];
  const badgeStyle = STATUS_STYLES[student.status];

  return (
    <article
      aria-label={`Cartão do estudante ${student.nome}`}
      onClick={onSelect ? () => onSelect(student) : undefined}
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${
        onSelect ? "cursor-pointer" : ""
      }`}
    >
      <header className="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {student.nome}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Chamada nº {student.numeroChamada}
          </p>
        </div>

        <span
          aria-label={`Status do estudante: ${readableStatus}`}
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeStyle}`}
        >
          {readableStatus}
        </span>
      </header>

      <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium text-slate-500">Matrícula</dt>
          <dd className="mt-0.5 font-mono text-slate-900">
            {student.matricula}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-slate-500">
            E-mail Institucional
          </dt>
          <dd className="mt-0.5 truncate text-slate-700" title={student.emailInstitucional}>
            {student.emailInstitucional}
          </dd>
        </div>

        {averageScore !== undefined && (
          <div>
            <dt className="text-xs font-medium text-slate-500">
              Média Atitudinal
            </dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {averageScore.toFixed(1)}
            </dd>
          </div>
        )}

        {lastEvaluationDate && (
          <div>
            <dt className="text-xs font-medium text-slate-500">
              Última Avaliação
            </dt>
            <dd className="mt-0.5 text-slate-900">
              {new Date(lastEvaluationDate).toLocaleDateString("pt-BR")}
            </dd>
          </div>
        )}
      </dl>
    </article>
  );
}