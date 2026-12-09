// ============================================================================
// Tipos utilitários de domínio
// ============================================================================

/** Identificador único no formato UUID v4 (chave primária no PostgreSQL). */
export type UUID = string;

/** Timestamp ou data serializada em formato ISO 8601 UTC (ex.: "2026-03-15T10:30:00Z"). */
export type ISODateString = string;

/**
 * Contrato padrão de retorno das Server Actions do sistema.
 * Obriga o consumidor a verificar `result.ok` antes de acessar `data` ou `error`.
 */
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

// ============================================================================
// Enumerações como uniões de literais
// ============================================================================

export type StudentStatus = "active" | "inactive" | "transferred";

export type AttitudeScore = 1 | 2 | 3 | 4 | 5;

export type Turno = "morning" | "afternoon" | "evening";

export type TurmaStatus = "active" | "archived";

export type CicloStatus = "planned" | "active" | "closed";

export type NaturezaAvaliacao = "positive" | "neutral" | "attention";

export type PrioridadeAlerta = "low" | "medium" | "high" | "critical";

export type NivelMtss = "tier_1" | "tier_2" | "tier_3";

export type AlertaStatus =
  | "open"
  | "triaged"
  | "in_progress"
  | "resolved"
  | "dismissed";

export type TipoIntervencao =
  | "individual_talk"
  | "family_meeting"
  | "group_mediation"
  | "pedagogical_plan"
  | "referral";

export type IntervencaoStatus =
  | "scheduled"
  | "in_progress"
  | "completed"
  | "cancelled";

export type PapelRemetente = "coordinator" | "teacher" | "student";

export type AutoavaliacaoStatus = "draft" | "submitted" | "reviewed";

// ============================================================================
// Tipos base (compartilhamento via interseção, sem classes)
// ============================================================================

type Timestamps = {
  criadoEm: ISODateString;
  atualizadoEm: ISODateString;
};

type PessoaBase = {
  id: UUID;
  nome: string;
  documentoIdentificacao: string;
  emailInstitucional: string;
};

// ============================================================================
// Pacote: Estrutura Escolar
// ============================================================================

export type Coordenador = PessoaBase &
  Timestamps & {
    segmento: string;
  };

export type Professor = PessoaBase &
  Timestamps & {
    disciplina: string;
  };

export type Turma = Timestamps & {
  id: UUID;
  coordenadorId: UUID;
  nome: string;
  serie: string;
  segmento: string;
  turno: Turno;
  anoLetivo: number;
  status: TurmaStatus;
};

/** Tabela associativa para a relação N:N entre Professor e Turma (leciona em). */
export type ProfessorTurma = {
  id: UUID;
  professorId: UUID;
  turmaId: UUID;
  disciplina: string;
  criadoEm: ISODateString;
};

// ============================================================================
// Entidade Central: Estudante (Student)
// ============================================================================

export type Estudante = Timestamps & {
  id: UUID;
  turmaId: UUID;
  nome: string;
  matricula: string;
  numeroChamada: number;
  emailInstitucional: string;
  status: StudentStatus;
};

/**
 * Alias em inglês para compatibilidade direta com os artefatos 4, 5, 6 e 7
 * (mocks em `students.ts`, `StudentCard` e `StudentsPage`).
 */
export type Student = Estudante;

// ============================================================================
// Pacote: Avaliação Formativa
// ============================================================================

export type CategoriaAtitude = Timestamps & {
  id: UUID;
  nome: string;
  descricao: string;
  referenciaMatriz: string;
};

export type CicloLetivo = Timestamps & {
  id: UUID;
  nome: string;
  dataInicio: ISODateString;
  dataFim: ISODateString;
  status: CicloStatus;
};

export type AvaliacaoAtitudinal = Timestamps & {
  id: UUID;
  estudanteId: UUID;
  professorId: UUID;
  categoriaAtitudeId: UUID;
  cicloLetivoId: UUID;
  nome: string;
  dataAvaliacao: ISODateString;
  contextoAtividade: string;
  natureza: NaturezaAvaliacao;
  notaConceito: AttitudeScore;
  observacaoEvidencia: string | null;
};

export type Autoavaliacao = Timestamps & {
  id: UUID;
  estudanteId: UUID;
  cicloLetivoId: UUID;
  categoriaAtitudeIds: UUID[];
  dataEnvio: ISODateString;
  nivelEngajamento: AttitudeScore;
  nivelGestaoTempo: AttitudeScore;
  nivelColaboracao: AttitudeScore;
  metaPessoal: string;
  status: AutoavaliacaoStatus;
};

// ============================================================================
// Pacote: Clima Escolar e Alertas
// ============================================================================

export type AlertaPrecoce = Timestamps & {
  id: UUID;
  coordenadorId: UUID;
  cicloLetivoId: UUID;
  estudanteId: UUID | null;
  turmaId: UUID | null;
  dataDeteccao: ISODateString;
  prioridade: PrioridadeAlerta;
  nivelMtss: NivelMtss;
  descricaoPadrao: string;
  status: AlertaStatus;
};

export type Intervencao = Timestamps & {
  id: UUID;
  coordenadorId: UUID;
  alertaPrecoceId: UUID | null;
  estudanteIds: UUID[];
  turmaIds: UUID[];
  titulo: string;
  tipo: TipoIntervencao;
  nivelMtss: NivelMtss;
  dataAgendada: ISODateString;
  descricao: string;
  impactoRegistrado: string | null;
  status: IntervencaoStatus;
};

// ============================================================================
// Pacote: Diálogo Pedagógico
// ============================================================================

export type MensagemDevolutiva = {
  id: UUID;
  estudanteId: UUID;
  coordenadorId: UUID | null;
  professorId: UUID | null;
  avaliacaoAtitudinalId: UUID | null;
  conteudo: string;
  enviadaEm: ISODateString;
  papelRemetente: PapelRemetente;
  topico: string;
  criadoEm: ISODateString;
};
