import Link from "next/link";
import { listStudents } from "@/lib/data";

export default async function StudentsPage() {
  const students = await listStudents();

  if (students.length === 0) {
    return <p>Nenhum estudante cadastrado no momento.</p>;
  }

  return (
    <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200">
      {students.map((s) => (
        <li key={s.id}>
          <Link
            href={`/students/${s.id}`}
            className="flex items-center justify-between gap-4 p-4 hover:bg-slate-50"
          >
            <span className="font-mono text-sm">{s.matricula}</span>
            <span className="flex-1 font-medium">{s.nome}</span>
            <span className="text-xs text-slate-600">{s.status}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
