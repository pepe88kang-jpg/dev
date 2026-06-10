-- Supabase schema untuk tabel RSVP undangan pernikahan

create extension if not exists pgcrypto;

create table if not exists rsvp (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  status text not null default 'Hadir',
  message text,
  created_at timestamp with time zone default now()
);

-- Index untuk pencarian cepat
create index if not exists idx_rsvp_created_at on rsvp (created_at desc);
