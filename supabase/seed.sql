-- =============================================================================
-- Örnek hizmet verisi — `/admin/services` üzerinden de eklenebilir.
-- Aynı başlıkla tekrar çalıştırmak güvenlidir (zaten varsa atlanır).
-- =============================================================================

insert into public.services (title, description, duration_minutes, price, is_active)
select * from (
  values
    (
      'İlk Değerlendirme Görüşmesi',
      'Beslenme alışkanlıklarınızı ve hedeflerinizi birlikte değerlendirdiğimiz ilk adım.',
      45,
      750.00,
      true
    ),
    (
      'Online Beslenme Danışmanlığı',
      'Görüntülü görüşme ile her yerden düzenli takip ve destek.',
      30,
      500.00,
      true
    ),
    (
      'Kilo Yönetimi Paketi',
      '4 haftalık düzenli takip ve size özel beslenme programı.',
      40,
      2400.00,
      true
    )
) as v(title, description, duration_minutes, price, is_active)
where not exists (
  select 1 from public.services s where s.title = v.title
);
