-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ENUM types
create type user_role   as enum ('viewer', 'analyst', 'admin');
create type user_status as enum ('active', 'inactive');
create type record_type as enum ('income', 'expense');

-- Users table
create table users (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  full_name   text not null,
  role        user_role   not null default 'viewer',
  status      user_status not null default 'active',
  created_at  timestamptz not null default now()
);

-- Financial records table
create table financial_records (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references users(id) on delete cascade,
  amount      numeric(12, 2) not null check (amount > 0),
  type        record_type not null,
  category    text not null,
  record_date date not null,
  notes       text,
  is_deleted  boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Auto update updated_at on record change
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_records_updated_at
  before update on financial_records
  for each row execute function update_updated_at();

-- Indexes
create index idx_records_user_id    on financial_records(user_id);
create index idx_records_type       on financial_records(type);
create index idx_records_category   on financial_records(category);
create index idx_records_date       on financial_records(record_date);
create index idx_records_is_deleted on financial_records(is_deleted);