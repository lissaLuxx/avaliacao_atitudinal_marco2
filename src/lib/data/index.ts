import type { Student, StudentStatus, UUID } from "@/types/domain";
import type { Database } from "@/types/database.types";
import { createClient } from "@/lib/supabase/server";
import { MOCK_STUDENTS } from "./students";

// Modo demonstração: sem variáveis do Supabase, usa os dados mock em memória.
const DEMO_MODE =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

type StudentRow = Database["public"]["Tables"]["students"]["Row"];

function toStudent(row: StudentRow): Student {
  return {
    id: row.id,
    turmaId: row.turma_id,
    nome: row.name,
    matricula: row.registration,
    numeroChamada: row.call_number,
    emailInstitucional: row.institutional_email,
    status: row.status as StudentStatus,
    criadoEm: row.created_at,
    atualizadoEm: row.updated_at,
  };
}

export async function listStudents(): Promise<Student[]> {
  if (DEMO_MODE) return MOCK_STUDENTS.map((s) => ({ ...s }));
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("registration");
  if (error) throw new Error(error.message);
  return data.map(toStudent);
}

/** Retorna `null` caso o identificador não exista. */
export async function getStudent(id: UUID): Promise<Student | null> {
  if (DEMO_MODE) {
    const found = MOCK_STUDENTS.find((s) => s.id === id);
    return found ? { ...found } : null;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error?.code === "22P02") return null; // id fora do formato UUID
  if (error) throw new Error(error.message);
  return data ? toStudent(data) : null;
}
