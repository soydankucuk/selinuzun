-- =============================================================================
-- Migration 002 — Hesapsız (guest) randevu desteği + müsait saat sorgusu
-- Zaten schema.sql'i çalıştırmış olan LIVE veritabanına uygulamak için bunu
-- Supabase SQL Editor'a yapıştırıp çalıştır. Idempotent'tir (tekrar çalıştırmak
-- güvenlidir).
-- =============================================================================

begin;

-- 1) client_id artık zorunlu değil (guest randevu için null olabilir).
alter table public.appointments
  alter column client_id drop not null;

-- 2) Guest bilgisi için yeni kolonlar.
alter table public.appointments
  add column if not exists guest_name text,
  add column if not exists guest_phone text;

-- 3) En az biri dolu olmalı: ya hesaplı client_id, ya da guest_name + guest_phone.
alter table public.appointments
  drop constraint if exists appointments_client_or_guest_chk;

alter table public.appointments
  add constraint appointments_client_or_guest_chk
  check (client_id is not null or (guest_name is not null and guest_phone is not null));

-- 4) INSERT politikasını guest randevusuna izin verecek şekilde değiştir.
drop policy if exists "appointments_insert_own_pending_or_admin" on public.appointments;
drop policy if exists "appointments_insert_own_or_guest_or_admin" on public.appointments;

create policy "appointments_insert_own_or_guest_or_admin"
  on public.appointments for insert
  with check (
    public.is_admin()
    or (
      status = 'pending'
      and (
        (client_id = auth.uid())
        or (client_id is null and guest_name is not null and guest_phone is not null)
      )
    )
  );

-- 5) Müsait/dolu saatleri PII sızdırmadan döndüren yardımcı fonksiyon.
create or replace function public.get_taken_slots(p_service_id uuid, p_date date)
returns table (start_time time)
language sql
security definer
set search_path = public
stable
as $$
  select a.start_time
  from public.appointments a
  where a.service_id = p_service_id
    and a.appointment_date = p_date
    and a.status in ('pending', 'approved');
$$;

grant execute on function public.get_taken_slots(uuid, date) to anon, authenticated;

commit;
