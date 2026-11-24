-- Opinião da casa por link, sem login (24/11/2026, pedido do Wilker).
-- Cada casa recebe no relatório de avaliações em PDF um link único /opiniao/#<código>.
-- A resposta cai na mesma feedback_casa da tela "Sua opinião" do painel (migration 20270208),
-- então a organização lê tudo no mesmo lugar (org_opinioes_casas). O código (128 bits) é a única chave.

create table if not exists public.opiniao_links (
  participacao_id uuid primary key references public.participacoes(id) on delete cascade,
  codigo text not null unique default replace(gen_random_uuid()::text, '-', '') check (codigo ~ '^[0-9a-f]{32}$'),
  criado_em timestamptz not null default now(),
  ultimo_acesso timestamptz
);
alter table public.opiniao_links enable row level security;
revoke all on public.opiniao_links from anon, authenticated;

-- Gravação única: usada pela tela do painel (sessão) e pelo link (código).
create or replace function public.opiniao_gravar(v_pa uuid, p jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_temas text[];
begin
  select coalesce(array_agg(t), '{}') into v_temas
    from jsonb_array_elements_text(coalesce(p->'melhorar_temas', '[]'::jsonb)) t
   where t = any(public.feedback_casa_temas());
  insert into public.feedback_casa as f (participacao_id, recomendacao, funcionou, melhorar, melhorar_temas, interesse, tema_sugerido, livre)
  values (v_pa,
          (p->>'recomendacao')::smallint,
          nullif(btrim(p->>'funcionou'), ''),
          nullif(btrim(p->>'melhorar'), ''),
          v_temas,
          nullif(p->>'interesse', ''),
          nullif(btrim(p->>'tema_sugerido'), ''),
          nullif(btrim(p->>'livre'), ''))
  on conflict (participacao_id) do update set
    recomendacao = excluded.recomendacao, funcionou = excluded.funcionou, melhorar = excluded.melhorar,
    melhorar_temas = excluded.melhorar_temas, interesse = excluded.interesse,
    tema_sugerido = excluded.tema_sugerido, livre = excluded.livre,
    autor_user_id = auth.uid(), atualizado_em = now();
end $$;
revoke all on function public.opiniao_gravar(uuid, jsonb) from public, anon, authenticated;

create or replace function public.marca_salvar_opiniao(p jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_pa uuid;
begin
  select pa.id into v_pa from public.participacoes pa
   where pa.participante_id = public.meu_participante() and pa.edicao_codigo = public.edicao_atual();
  if v_pa is null then raise exception 'sem_participacao'; end if;
  perform public.opiniao_gravar(v_pa, p);
end $$;

create or replace function public.opiniao_ler(p_codigo text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_pa uuid;
begin
  update public.opiniao_links set ultimo_acesso = now()
   where codigo = lower(btrim(p_codigo)) returning participacao_id into v_pa;
  if v_pa is null then raise exception 'link_invalido'; end if;
  return jsonb_build_object(
    'casa', (select p.nome_marca from public.participacoes pa join public.participantes p on p.id = pa.participante_id where pa.id = v_pa),
    'resposta', (select to_jsonb(f) - 'autor_user_id' - 'participacao_id' from public.feedback_casa f where f.participacao_id = v_pa));
end $$;

create or replace function public.opiniao_salvar(p_codigo text, p jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare v_pa uuid;
begin
  select participacao_id into v_pa from public.opiniao_links where codigo = lower(btrim(p_codigo));
  if v_pa is null then raise exception 'link_invalido'; end if;
  perform public.opiniao_gravar(v_pa, p);
end $$;

revoke all on function public.opiniao_ler(text) from public;
revoke all on function public.opiniao_salvar(text, jsonb) from public;
grant execute on function public.opiniao_ler(text) to anon, authenticated;
grant execute on function public.opiniao_salvar(text, jsonb) to anon, authenticated;

-- Um link por casa avaliada na edição Cartoon (2026.2).
insert into public.opiniao_links (participacao_id)
select distinct participacao_id from public.avaliacoes where edicao_codigo = '2026.2'
on conflict (participacao_id) do nothing;
