# Sistema de Avaliação Atitudinal — Modelo de Domínio e Interface Mock

Sistema web para acompanhamento atitudinal de estudantes, integrando avaliação formativa contínua por docentes, autoavaliação estudantil, monitoramento preventivo de clima escolar (níveis MTSS) e diálogo pedagógico entre coordenação, professores e alunos.

## Integrantes da Equipe

- Maria Cecília Campos Freire
- Elise Welazkez
- Samir Marques Souza
- Tayná Ferreira Nascimento

## Pré-requisitos e Execução

- **Node.js:** v20.x ou superior
- **npm:** v10.x ou superior

```bash
# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev
```

Acesse a página de listagem de estudantes em: `http://localhost:3000/lab/students`

Para validar os tipos do Next.js e do TypeScript sem gerar build:

```bash
npx next typegen
npx tsc --noEmit
```

## Estrutura de Arquivos Produzidos

```text
├── public/
│   ├── uml.png                               # Diagrama de classes conceitual (UML)
│   └── der.png                               # Diagrama entidade-relacionamento (PostgreSQL)
├── src/
│   ├── types/
│   │   └── domain.ts                         # Tipos de domínio, uniões literais e ActionResult<T>
│   ├── lib/
│   │   └── data/
│   │       ├── students.ts                   # Dataset mock readonly com 15 estudantes fictícios
│   │       └── index.ts                      # Funções assíncronas de consulta com latência simulada
│   ├── components/
│   │   └── students/
│   │       └── student-card.tsx              # Componente de apresentação individual do estudante
│   └── app/
│       └── lab/
│           └── students/
│               └── page.tsx                  # Página de listagem com estados de loading, erro, vazio e sucesso
└── README.md                                 # Documentação técnica e justificativas de modelagem
```

## Decisões de Modelagem por Artefato

### 1. Diagrama de Classes (`public/uml.png`)
O domínio foi organizado em quatro pacotes em torno da entidade central `Estudante`: **Estrutura Escolar** (`Coordenador`, `Turma`, `Professor`), **Avaliação Formativa** (`CategoriaAtitude`, `AvaliacaoAtitudinal`, `Autoavaliacao`, `CicloLetivo`), **Clima Escolar e Alertas** (`AlertaPrecoce`, `Intervencao`) e **Diálogo Pedagógico** (`MensagemDevolutiva`). O modelo captura tanto registros pontuais dos docentes quanto a autoavaliação do estudante e ações preventivas da coordenação.

![Diagrama de Classes](public/uml.png)

### 2. Diagrama Entidade-Relacionamento (`public/der.png`)
Tradução relacional para PostgreSQL utilizando `UUID` (`DEFAULT gen_random_uuid()`) como chave primária em todas as tabelas e colunas de auditoria `created_at` e `updated_at` em `TIMESTAMPTZ`. Associações N:N foram resolvidas com tabelas associativas (`professor_turma`, `autoavaliacao_categoria`, `intervencao_estudante`, `intervencao_turma`). Campos únicos (`matricula`, `email_institucional`) receberam `UNIQUE`, enumerações foram mapeadas com restrições `CHECK`, e chaves estrangeiras de consulta frequente receberam índices dedicados.

![Diagrama Entidade-Relacionamento](public/der.png)

### 3. Tipos de Domínio (`src/types/domain.ts`)
Todas as entidades e enumerações foram modeladas com `type` e uniões de literais (`StudentStatus`, `AttitudeScore`, `NivelMtss`, etc.), evitando `enum` e `any`. Datas trafegam como strings ISO 8601 UTC (`ISODateString`). O tipo genérico `ActionResult<T>` foi definido para padronizar o contrato de retorno das futuras Server Actions. O alias `Student = Estudante` mantém compatibilidade entre a nomenclatura em português do domínio e a convenção dos componentes.

### 4. Camada Mock de Dados (`src/lib/data/students.ts`)
Contém 15 registros fictícios (em conformidade com a LGPD) exportados como `readonly Student[]`, distribuídos entre três turmas e contemplando os três status possíveis (`active`, `inactive` e `transferred`), com UUIDs válidos e timestamps ISO 8601 com sufixo `Z`.

### 5. Camada Mock de Consultas (`src/lib/data/index.ts`)
Implementa `listStudents()` e `getStudent(id)` de forma assíncrona com atraso simulado de 700 ms, retornando cópias superficiais dos objetos para impedir mutação acidental do array original e `null` quando um identificador não é encontrado.

### 6. Componente de Exibição (`src/components/students/student-card.tsx`)
Componente puramente apresentacional com HTML semântico (`<article>`, `<header>`, `<dl>`), atributos de acessibilidade (`aria-label`), tradução legível de status (`Ativo`, `Inativo`, `Transferido`) e suporte a props opcionais (`averageScore`, `lastEvaluationDate`, `onSelect`), sem efeitos colaterais ou busca interna de dados.

### 7. Página de Listagem (`src/app/lab/students/page.tsx`)
Gerencia o ciclo de vida da requisição mock via `useEffect` com flag `cancelled` no cleanup para evitar atualização de estado após desmontagem. Implementa explicitamente os quatro estados de interface: carregamento (`role="status"`), erro (`role="alert"`), lista vazia (`role="status"`) e sucesso com grade responsiva usando `key={student.id}`.

## Observações e Limitações Conhecidas

- Nesta etapa, os dados são estáticos em memória (`MOCK_STUDENTS`) e restritos à listagem de estudantes; as demais entidades modeladas no UML/DER (avaliações, alertas, intervenções e mensagens) já possuem tipagem definida em `src/types/domain.ts` e serão integradas com banco de dados PostgreSQL/Supabase, autenticação e Server Actions nas etapas seguintes.