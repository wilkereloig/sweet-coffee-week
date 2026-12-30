# Sweet & Coffee Week — Regras do projeto

Este arquivo carrega em toda conversa e guarda só o incontestável. O resto das regras
mora em `docs/regras/`, com a mesma numeração de seção (§2, §3…); o índice no fim diz
quando abrir cada arquivo. Enxugado em 11/12/2026: nada foi apagado, só movido.

**Hierarquia:** (1) o código em `src/` vence para valor visual, dado e comportamento —
documento divergente se corrige no mesmo commit; (2) este arquivo e `docs/regras/`;
(3) o acervo (`acervo/*.md`, `src/data/sweetCoffeeHistory.js`) para dado histórico.
Regra é base para construir, não parede: toda resposta leva a execução ou plano.

## 1 · Absolutas

| # | Regra |
|---|---|
| A1 | **Nunca alterar `master`/`main`.** Trabalhar em **`dev/site-completo`** (`git branch --show-current` antes de tocar em qualquer coisa). Em `master`: parar e avisar |
| A2 | **Nenhum deploy de produção.** Nunca `vercel --prod`, nunca promover Preview, nunca merge para `master` sem autorização explícita por escrito do Wilker |
| A3 | **Não alterar as flags de publicação** (`src/App.jsx`, `src/edicao/config.js`) sem pedido explícito |
| A4 | **Não inventar dado** — histórico, ranking, vencedor, logo, pessoa, veículo, e-mail, telefone, canal |
| A5 | **Não ler, exibir ou versionar** `.env`, secrets, tokens, chaves ou credenciais |
| A6 | **Não alterar a Home** (`/`) sem solicitação explícita |
| A7 | **Confirmar antes de ação destrutiva:** apagar arquivo, `reset`, `force-push`, remover dependência principal, mexer em configuração de produção |
| A8 | **Nunca fingir ter usado uma ferramenta** |

**O repositório é PÚBLICO:** nada da edição (fotos, dado por casa, segredos) nem plano
comercial (Guia da Doçura) entra no git.

## 2 · O que está no ar (conferido em 30/12/2026)

- **`master` = publicado** (Vercel publica no push): site institucional novo em `/`
  (`CARTOON_PUBLICA=false`, `MAPA_PUBLICO=false`, `ENTRADA_PRINCIPAL='institucional'`),
  painel em `/painel/`. Publicado em 30/12 (`0272ea0a`: a abertura da Home com cenários novos e o Guia `?demo` refeito; em 26/12, `3fd8ae36`: a rolagem refeita em todas as páginas e o botão da edição sempre à vista no Sweet Awards do celular; antes, `a5b2036e`: a parede com as placas em Quero patrocinar e a cena do balcão com duas clientes; `57cd7e4a`: a Home em três cenários, Edições uma por vez, sugestão sem cadastro, Curiosidades refeita e o Sweet Awards em galeria) com ordem escrita do Wilker.
- **Sweet Quest** (pesquisa da F2) em `/sweet-quest/` desde 29/12 (no ar: `f4d70be8`): `public/sweet-quest/` é cópia gerada, nunca editar; a fonte fica fora do git.
- **`dev/site-completo`** segue sendo o lugar do trabalho; cada nova publicação pede
  nova ordem escrita. Histórico: `docs/regras/02-o-que-o-site-e.md`.
- Duas camadas: **institucional** (o ano inteiro, o acervo é o produto) e **edição**
  (KV próprio, temporária, `src/edicao/`). Nunca confundir.

## 3 · Como trabalhar

- Branch: `dev/site-completo`. Commit que entrar por `master` volta para a dev na mesma leva.
- Build de verificação **fora do projeto, uma vez só, nunca dois ao mesmo tempo:**
  `npx vite build --outDir "$TEMP/scw_build_$$" --emptyOutDir && rm -rf "$TEMP/scw_build_$$"`
- **Ao finalizar** (o pedido de commit já está dado): build → `git status` →
  `git add <só os arquivos da tarefa>` → `git commit -m "tipo: descrição"`
  (`fix` `feat` `style` `chore` `docs`) → `git push origin dev/site-completo` → reportar hash.
- Listar os arquivos antes de editar; `Edit` em vez de reescrever; mudança global vai na
  fonte única (uma fonte de verdade por conceito, nunca editar "todos os X" um a um).
- Testes por área, flags e comandos: `docs/regras/03-operacao.md`.

## 8 · Nomes (o resto do tom em `docs/regras/08-conteudo-e-tom.md`)

- **Sweet & Coffee Week** · **SCW** (só depois do nome completo; nunca "SWC") · nunca
  "o Sweet" sozinho. Exceções: Sweet Awards, Sweet Lovers, Sweet Gift.
- Realizadora: **F2 Experience**. Categoria: **"Encantamento em Loja"**.
  Nome de edição = só o tema (Lovers, Cartoon…). Sem prefixo "S&C".
- Público **avalia**, não "vota". **"+130 marcas"**. Edições nunca competem entre si:
  nenhum número comparando edições.
- **Rota da Doçura** = rota do mapa. **Guia da Doçura** = outro produto (anúncio de casas).

## Onde mora cada dado

| O quê | Onde |
|---|---|
| Participantes, combos, avaliações, Caça | o banco (Supabase `supabase-scw`) via painel — não documento |
| Dado histórico do festival | `src/data/sweetCoffeeHistory.js` · `acervo/` |
| Números do site | `src/data/festivalFacts.js` (guia `docs/numeros-do-site.md`) |
| Tokens de cor/tipo/movimento | `src/styles/scw-2026.css`, `scw-motion.css` |
| Caminho de imagem | `src/data/imageLibrary.js` |
| Ícones | `icones/*.svg` → `npm run icones` |
| Painel | `painel-app/` |
| Edição 2026.2 (peças, artes) | Dropbox `SWEET&COFFEE WEEK/2026.2 SCW CARTOONS/` |
| Backups do banco e Storage | `../sweet-coffee-week-dados/backups-supabase/` (fora do repo) |

## Índice: abrir antes de mexer

| Vai mexer em… | Abrir |
|---|---|
| Publicação, páginas, camadas | `docs/regras/02-o-que-o-site-e.md` |
| Testes, flags, branch, higiene do repo | `docs/regras/03-operacao.md` |
| Componente, fonte única, CSS, tamanho das páginas | `docs/regras/05-arquitetura.md` |
| Texto do site | `docs/regras/08-conteudo-e-tom.md` |
| Visual (`src/`) | `docs/regras/06-sistema-visual-regras.md` (o resto é histórico) |
| Página nova ou bloco do site | `docs/manual-marca/SISTEMA.md` (design system: tokens, blocos, receita por página) |
| Uma página (`src/pages/`) | `docs/regras/07-paginas-regras.md` (o resto é histórico) |
| Painel (`painel-app/`) | `docs/regras/10-4b-painel-regras.md` (o resto é histórico) |
| Banco, Supabase, dependência, estrutura | `docs/regras/04-stack-e-estrutura.md` |
| Exibir ou alterar número/dado | `docs/regras/09-dado-do-festival.md` |
| Teste novo ou acervo | `docs/regras/10-testes-e-acervo.md` |
| Propor layout ou aplicar patch do Design | `docs/regras/11-12-reprovadas-e-fluxo-design.md` |
| Reintroduzir algo antigo | `docs/regras/anexos-descartados.md` |
| Antes de entregar | `docs/regras/13-checklist.md` |
| Origem e hierarquia completas | `docs/regras/00-como-usar.md` |
