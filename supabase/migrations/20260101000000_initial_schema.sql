create extension if not exists pgcrypto;

create table public.students (
  id uuid primary key default gen_random_uuid(),
  turma_id uuid not null,
  name text not null check (char_length(name) between 2 and 120),
  registration text not null unique,
  call_number integer not null check (call_number > 0),
  institutional_email text not null,
  status text not null default 'active'
    check (status in ('active', 'inactive', 'transferred')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
