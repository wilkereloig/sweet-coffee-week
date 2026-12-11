-- Brevo: lista mestre "Sweet & Coffee Week" com TODO e-mail que aceitou receber novidades.
-- Fonte única do consentimento: public.brevo_contatos_consentidos(). Fonte nova de aceite
-- (mapa, formulários do site) entra AQUI, num union a mais — a edge function não muda.
-- Agendador: scw-brevo-sincronizar chama a edge function sync-brevo-contacts a cada 30 min.
-- Reverter: supabase/reverter/20270130_brevo_sincronizar_consentidos.sql

create table if not exists public.brevo_sincronizacao (
  id bigint generated always as identity primary key,
  em timestamptz not null default now(),
  resultado jsonb
);
alter table public.brevo_sincronizacao enable row level security; -- sem policy: só service role

create or replace function public.brevo_contatos_consentidos()
returns table (email text, nome text, origem text)
language sql stable security definer set search_path = public as $$
  with b as (
    select lower(trim(v.email)) email, nullif(trim(v.nome), '') nome, 'Lovers 2026.1' origem
      from public.votos v where v.aceita_comunicacao
    union all
    select lower(trim(a.email_norm)), nullif(trim(a.nome), ''), 'Cartoon avaliação'
      from public.avaliacoes a where a.aceita_novidades
  )
  select b.email, (array_agg(b.nome) filter (where b.nome is not null))[1],
         string_agg(distinct b.origem, ', ' order by b.origem)
    from b
   where b.email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
   group by b.email
$$;
revoke all on function public.brevo_contatos_consentidos() from public, anon, authenticated;

select cron.schedule('scw-brevo-sincronizar', '*/30 * * * *', $$
  select net.http_post(url := 'https://dgfmoibynftadsyjcclg.supabase.co/functions/v1/sync-brevo-contacts',
    body := jsonb_build_object('ciclo', true), headers := jsonb_build_object('Content-Type', 'application/json'))
$$);
