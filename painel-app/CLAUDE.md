<!-- Parte das regras do projeto. Índice e regras absolutas: CLAUDE.md da raiz. Desde 10/11/2026 este arquivo é só índice; desde 11/12/2026 as regras vivas estão em docs/regras/10-4b-painel-regras.md; o texto integral (§10.4-b e as fases) foi movido sem reescrita para docs/regras/10-4b-painel-*.md. -->

# Painel (`painel-app/`) — índice

O painel é o app React em `painel-app/` desde 27/08/2026. Mapa do código:
`docs/PAINEL-REACT-MAPA.md`. Novidades para a equipe: `painel-app/NOVIDADES.txt`.
Testes: `npm run test:organizacao` (todos os `tests/painel-app-*` + `tests/painel-infra`).

**Antes de mexer no painel, leia `docs/regras/10-4b-painel-regras.md`** (~20 KB): as
regras vivas de todas as áreas, uma por linha, com a origem. Regra nova ou mudada entra
lá. Os quatro arquivos abaixo são o **histórico** das fases (~217 KB): não ler inteiros;
`grep` pelo assunto quando precisar do porquê.

## Histórico por área (consulta por grep)

| Assunto | Arquivo (`docs/regras/`) |
|---|---|
| §10.4-b páginas estáticas (histórico), acesso, conta da marca; Fases 5–18: `/marca/` e `/organizacao/` no banco, app instalável, notificações, casca/mesa/vendas/agenda, painel unificado `/painel/`, login + cor por vista, revisão, evolução e reestruturação, acessos + guia da marca, reconstrução visual, contas sem e-mail + Comercial, refinamento, "mesa de trabalho" | `10-4b-painel-01-estaticas-e-fases-5-18.md` |
| Cartoon 2026.2 — organização; cadastro da marca na edição; tudo que o site mostra se edita no painel; ficha geral do participante; início e formulário da marca; a marca só salva; botões só com ícone; Voltar + telas recentes; "Ver como participante"; logos oficiais e logo em todo lugar; pendências; prévia em Arquivos; Press Kit; endereço e localizações; trocas e bloco "O combo"; Social media › Participantes; link de preenchimento | `10-4b-painel-02-cartoon-cadastro-ficha.md` |
| Social media — planejamento, biblioteca, participantes, permissões (`#social/…`) | `10-4b-painel-03-social-media.md` |
| Equipe: foto, Meu perfil e autoria; atualização do painel e convite do aparelho; sincronização em tempo real; combos para aprovar; aviso de alteração com o campo; Operação › QR Codes; preenchimento automático; descrição da troca opcional; descrições sem limite; vouchers virtuais; fotos do combo por link; Arquivos › Links dos combos; Balcão (vouchers e carimbos à mão) | `10-4b-painel-04-equipe-sync-operacao.md` |

Achar um tema: `grep -n "^#### " docs/regras/10-4b-painel-*.md`.
