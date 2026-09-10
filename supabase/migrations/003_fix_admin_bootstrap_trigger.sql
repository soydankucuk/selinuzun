-- =============================================================================
-- Migration 003 — Admin bootstrap bug'ını düzeltir
--
-- Sorun: `profiles_prevent_role_change` trigger'ı, `service_role` anahtarıyla
-- (veya Supabase SQL Editor'dan doğrudan) yapılan `UPDATE ... SET role =
-- 'admin'` çağrılarını sessizce geri alıyordu — çünkü bu bağlamlarda
-- `auth.uid()` NULL döner ve eski kontrol bunu "admin olmayan kullanıcı"
-- olarak yorumluyordu. Bu, schema.sql'in kendi belgelediği "ilk admin
-- hesabı oluşturma" adımını da kırıyordu.
--
-- Zaten schema.sql'i çalıştırmış olan LIVE veritabanına uygulamak için bunu
-- Supabase SQL Editor'a yapıştırıp çalıştır. Idempotent'tir.
-- =============================================================================

begin;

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

commit;
