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
  active: "bg-success-soft text-success border-transparent",
  inactive: "bg-neutral-soft text-muted border-transparent",
  transferred: "bg-warning-soft text-warning border-transparent",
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
      className={`rounded-card border border-border bg-surface p-5 shadow-sm transition-shadow hover:shadow-md ${
        onSelect ? "cursor-pointer" : ""
      }`}
    >
      <header className="mb-4 flex items-start justify-between gap-3 border-b border-border pb-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            {student.nome}
          </h2>
          <p className="mt-0.5 text-xs text-muted">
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
          <dt className="text-xs font-medium text-muted">Matrícula</dt>
          <dd className="mt-0.5 font-mono text-foreground">
            {student.matricula}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-muted">
            E-mail Institucional
          </dt>
          <dd className="mt-0.5 truncate text-muted" title={student.emailInstitucional}>
            {student.emailInstitucional}
          </dd>
        </div>

        {averageScore !== undefined && (
          <div>
            <dt className="text-xs font-medium text-muted">
              Média Atitudinal
            </dt>
            <dd className="mt-0.5 font-medium text-foreground">
              {averageScore.toFixed(1)}
            </dd>
          </div>
        )}

        {lastEvaluationDate && (
          <div>
            <dt className="text-xs font-medium text-muted">
              Última Avaliação
            </dt>
            <dd className="mt-0.5 text-foreground">
              {new Date(lastEvaluationDate).toLocaleDateString("pt-BR")}
            </dd>
          </div>
        )}
      </dl>
    </article>
  );
}