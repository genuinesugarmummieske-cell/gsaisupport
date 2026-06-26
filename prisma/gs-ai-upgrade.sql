-- GS AI production upgrade for Supabase/Postgres.
-- Run this in the Supabase SQL editor before deploying the updated app.

alter table if exists public."User"
  add column if not exists "aiPlan" text not null default 'FREE',
  add column if not exists "aiPlanStatus" text not null default 'ACTIVE',
  add column if not exists "aiPlanExpiresAt" timestamptz,
  add column if not exists "aiDailyLimit" integer not null default 20,
  add column if not exists "aiUsedToday" integer not null default 0,
  add column if not exists "aiLastUsageReset" timestamptz;

create table if not exists public."PasswordResetToken" (
  "id" text primary key default gen_random_uuid()::text,
  "userId" text not null references public."User"("id") on delete cascade,
  "email" text not null,
  "codeHash" text not null,
  "expiresAt" timestamptz not null,
  "usedAt" timestamptz,
  "createdAt" timestamptz not null default now()
);

create index if not exists "PasswordResetToken_email_idx"
  on public."PasswordResetToken" ("email");

create index if not exists "PasswordResetToken_userId_idx"
  on public."PasswordResetToken" ("userId");

create table if not exists public."AiPackage" (
  "id" text primary key default gen_random_uuid()::text,
  "code" text not null unique,
  "name" text not null,
  "priceKes" integer not null default 0,
  "modelAccess" text[] not null default array[]::text[],
  "dailyLimit" integer not null default 20,
  "features" jsonb not null default '[]'::jsonb,
  "isActive" boolean not null default true,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

insert into public."AiPackage" ("code", "name", "priceKes", "modelAccess", "dailyLimit", "features")
values
  ('FREE', 'Free GS AI', 0, array['owner-4.1','mary-g-4.0'], 20, '["Official GS support answers","Basic scam guidance","App download links"]'::jsonb),
  ('PRO', 'GS AI Pro', 650, array['owner-4.1','mary-g-4.0','gs-5.1'], 150, '["GS 5.1 model","Profile coaching","Connection planning","Scam review"]'::jsonb),
  ('ULTRA', 'GS AI Ultra', 1200, array['owner-4.1','mary-g-4.0','gs-5.1','gs-5.2'], 500, '["GS 5.2 model","Priority guidance","Detailed safety strategy","Premium Admin Mary G support routing"]'::jsonb)
on conflict ("code") do update set
  "name" = excluded."name",
  "priceKes" = excluded."priceKes",
  "modelAccess" = excluded."modelAccess",
  "dailyLimit" = excluded."dailyLimit",
  "features" = excluded."features",
  "isActive" = true,
  "updatedAt" = now();
