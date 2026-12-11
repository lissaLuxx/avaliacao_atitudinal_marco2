import { cva } from "class-variance-authority";
import type { StudentStatus } from "@/types/domain";

const LABELS: Record<StudentStatus, string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

const badge = cva(
  "inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      status: {
        active: "bg-success-soft text-success",
        inactive: "bg-neutral-soft text-muted",
        transferred: "bg-warning-soft text-warning",
      },
    },
  },
);

export function StatusBadge({ status }: { status: StudentStatus }) {
  return <span className={badge({ status })}>{LABELS[status]}</span>;
}
