import type { Student, StudentStatus, UUID } from "@/types/domain";
import type { Database } from "@/types/database.types";
import { createClient } from "@/lib/supabase/server";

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
