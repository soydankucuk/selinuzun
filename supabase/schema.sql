-- =============================================================================
-- Diyetisyen Selin Uzun — Randevu Sistemi Veritabanı Şeması
-- Supabase SQL Editor'a yapıştırıp tek seferde çalıştırılabilir.
-- =============================================================================

begin;

create extension if not exists pgcrypto;

-- =============================================================================
-- 1. TABLOLAR
-- =============================================================================

-- ---------------------------------------------------------------------------
-- profiles — auth.users'ı genişletir (ad, telefon, rol)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

comment on table public.profiles is
  'auth.users tablosunu genişleten kullanıcı profili. Satırlar auth.users''a bir kullanıcı kaydolduğunda otomatik olarak (trigger ile) oluşturulur.';

-- ---------------------------------------------------------------------------
-- services — diyetisyenin sunduğu hizmet/paketler
-- ---------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  duration_minutes integer not null check (duration_minutes > 0),
  price numeric(10, 2) not null check (price >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.services is
  'Diyetisyenin sunduğu danışmanlık hizmetleri. is_active = false olanlar herkese açık listede gösterilmez.';

-- ---------------------------------------------------------------------------
-- appointments — randevu talepleri ("talep et & onayla" akışı)
-- ---------------------------------------------------------------------------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  -- Hesaplı client: profiles'a işaret eder. Hesapsız (guest) randevu: null
  -- bırakılır, kimlik bilgisi guest_name/guest_phone ile tutulur.
  client_id uuid references public.profiles (id) on delete cascade,
  guest_name text,
  guest_phone text,
  service_id uuid not null references public.services (id) on delete restrict,
  appointment_date date not null,
  start_time time not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'completed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint appointments_client_or_guest_chk
    check (client_id is not null or (guest_name is not null and guest_phone is not null))
);

comment on table public.appointments is
  'Randevu talepleri. Client "pending" olarak oluşturur; sadece admin "approved"/"rejected"/"completed" durumuna geçirebilir. Hesabı olmayan ziyaretçiler guest_name/guest_phone ile randevu alabilir.';

create index if not exists appointments_client_id_idx on public.appointments (client_id);
create index if not exists appointments_service_id_idx on public.appointments (service_id);
create index if not exists appointments_date_idx on public.appointments (appointment_date);

-- Aynı hizmet için aynı tarih/saatte birden fazla aktif (pending/approved)
-- randevu oluşmasını veritabanı seviyesinde engelle (çifte rezervasyonu önler).
create unique index if not exists appointments_no_double_booking_idx
  on public.appointments (service_id, appointment_date, start_time)
  where status in ('pending', 'approved');

-- =============================================================================
-- 2. YARDIMCI FONKSİYONLAR & TRIGGER'LAR
-- =============================================================================

-- `updated_at` kolonunu her UPDATE'te otomatik güncelle.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

-- Yeni bir auth.users kaydı oluşunca otomatik olarak public.profiles satırı aç.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'phone'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Bir client kendi profilini güncelleyebilir ama `role` alanını KENDİSİ
-- değiştiremez (admin'e self-promote etmesini engeller). Sadece zaten admin
-- olan biri role değiştirebilir.
--
-- `auth.uid() is not null` şartı ÖNEMLİ: PostgREST üzerinden `service_role`
-- anahtarıyla (veya SQL Editor'dan doğrudan) yapılan çağrılarda kullanıcıya
-- ait bir JWT olmadığından `auth.uid()` NULL döner — bu, gerçek bir "son
-- kullanıcı" isteği değil, zaten RLS'yi tamamen atlatabilen güvenilir bir
-- bağlamdır (ör. ilk admin hesabını oluşturma). Bu şart olmadan, dosyanın
-- sonundaki "ilk admin hesabı oluşturma" UPDATE'i bile sessizce başarısız
-- olurdu.
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_admin() then
    new.role := old.role;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_prevent_role_change on public.profiles;
create trigger profiles_prevent_role_change
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- Geçerli kullanıcının admin olup olmadığını kontrol eden yardımcı fonksiyon.
-- RLS politikalarında tekrar tekrar alt sorgu yazmamak için kullanılır.
-- `security definer` + sabit `search_path`, arama yolu (search_path)
-- manipülasyonu gibi güvenlik açıklarını önler.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Bir hizmet + tarih için dolu (pending/approved) saatleri döndürür.
-- Sadece `start_time` döner — guest_name/guest_phone/notes gibi kişisel
-- veriler sızdırılmaz. Booking formunun "müsait saatler" adımı bunu anon
-- key ile `supabase.rpc('get_taken_slots', ...)` olarak çağırır.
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

-- =============================================================================
-- 3. ROW LEVEL SECURITY (RLS)
-- =============================================================================

alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.appointments enable row level security;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------

-- Herkes kendi profilini görebilir; admin herkesinkini görebilir.
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

-- Herkes kendi profilini güncelleyebilir (role değişikliği trigger ile
-- engellenir); admin herhangi bir profili güncelleyebilir.
create policy "profiles_update_own_or_admin"
  on public.profiles for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- INSERT/DELETE politikası yok: satırlar sadece `handle_new_user` trigger'ı
-- (security definer) ile oluşturulur, doğrudan insert/delete kapalıdır.

-- ---------------------------------------------------------------------------
-- services
-- ---------------------------------------------------------------------------

-- Aktif hizmetler herkese (giriş yapmamış ziyaretçiler dahil) açık;
-- admin pasif olanları da görebilir.
create policy "services_select_active_or_admin"
  on public.services for select
  using (is_active = true or public.is_admin());

create policy "services_insert_admin"
  on public.services for insert
  with check (public.is_admin());

create policy "services_update_admin"
  on public.services for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "services_delete_admin"
  on public.services for delete
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- appointments
-- ---------------------------------------------------------------------------

-- Client sadece kendi randevularını görür; admin tümünü görür.
create policy "appointments_select_own_or_admin"
  on public.appointments for select
  using (client_id = auth.uid() or public.is_admin());

-- Talep oluşturma üç yoldan biriyle mümkündür (üçü de "pending" zorunlu):
-- 1) Giriş yapmış client kendi adına (client_id = auth.uid()).
-- 2) Hesabı olmayan ziyaretçi (guest): client_id null, guest_name +
--    guest_phone dolu olmalı.
-- Admin ise durumu ne olursa olsun, herkes adına talep açabilir.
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

-- Sadece admin randevu günceller (onayla/reddet/tamamlandı işaretle/not
-- ekle). Client, talebini gönderdikten sonra durumunu kendisi değiştiremez —
-- bu, "talep et & onayla" iş akışının temelidir.
create policy "appointments_update_admin_only"
  on public.appointments for update
  using (public.is_admin())
  with check (public.is_admin());

-- DELETE politikası yok: hiç kimse randevu silemez (varsayılan: reddet).
-- Geçmiş kaydı korumak için "rejected" durumu kullanılır, satır silinmez.

commit;

-- =============================================================================
-- 4. İLK ADMIN HESABINI OLUŞTURMA (manuel, bir kereye mahsus)
-- =============================================================================
-- 1) Siteye normal kayıt akışıyla (Supabase Auth) bir hesap aç (örn. Selin'in
--    kendi e-postasıyla).
-- 2) Supabase Dashboard > Authentication > Users kısmından bu kullanıcının
--    UUID'sini kopyala.
-- 3) Aşağıdaki satırın başındaki `--` işaretlerini kaldırıp UUID'yi yapıştır,
--    SQL Editor'da çalıştır:
--
-- update public.profiles set role = 'admin' where id = 'BURAYA-UUID-YAPISTIR';
