# §3 · Operação

> Movido sem reescrita do `CLAUDE.md` da raiz em 11/12/2026 (enxugar regras). Mesma numeração de seção.

### 3.1 Branch

Trabalhar em **`dev/site-completo`**. Confirmar antes de editar. O conector do GitHub no
Claude Design aponta por padrão para `master`, que está muito atrás — **reapontar sempre
para `dev/site-completo`**. PR de volta vai para `dev/site-completo`, nunca para
`master`.

✅ **Desde 22/08/2026 `dev/site-completo` é superconjunto de `master`** — o merge de
volta foi feito, e tudo que está no ar também está aqui. A branch deixou de ser "o
tronco que está à frente" e passou a ser **a versão do site**, ponto.

| Branch | O que carrega |
|---|---|
| `dev/site-completo` | onde se trabalha — o site institucional inteiro, à frente de `master` até o próximo merge |
| `master` | o publicado (Vercel publica no push). Desde 13/10/2026 = o institucional completo + as páginas estáticas |

⚠️ **Commit que entrar por `master` tem que voltar para `dev/site-completo` na mesma
leva.** Foi a divergência dos dois troncos que gerou duas implementações da área da
marca e o conflito `add/add` da unificação. **Tronco que só recebe e nunca devolve vira
o segundo tronco de novo** — e aí a pergunta "qual é o site?" volta a ter duas
respostas, que é o defeito que o §5.1 descreve, subido um nível: de fonte de verdade
duplicada dentro do código para fonte de verdade duplicada entre branches.

### 3.2 Comandos

| Comando | Papel |
|---|---|
| `npm run dev` | servidor de desenvolvimento (porta = `PORT` ou 5173) |
| `npm run build` | build |
| `npx vite build --outDir "$TEMP/scw_build_$$" --emptyOutDir && rm -rf "$TEMP/scw_build_$$"` | **build de verificação — SEMPRE fora do projeto, uma vez só** |
| `npm run build && npm run test:casca-institucional` | sem `?preview` cada rota abre a própria página, com menu, e baixa só o chunk dela; aviso de cookies não cobre ação principal, anos de Edições nem abas; motor liga em página carregada sob demanda; folha "mais" (Escape/foco/rolagem); movimento reduzido e timers do crossfade |
| `npm run test:edicoes` · `npm run build && npm run test:edicoes-navegador` | Edições: ordem, anos, contagens, vizinhas, rota e teclado (sem navegador); as 16 edições por link direto, voltar/avançar, galeria, foto ampliada, sobreposição e capturas em `tests/capturas-edicoes/` (com navegador) |
| `npm run test:cartoon` (inclui `test:rotas-edicao`) · `npm run build && npm run test:cartoon-navegador` · `npm run qr:edicao` | camada de edição: interruptores do domínio desligados e coerentes, `/cartoon` só com rota pública ou preview, `/` só com entrada + rota pública, endereços Lovers nunca na edição, legais sob todas as chaves, cenas, rewrites, estilo da edição sem vazar · no navegador: link direto, recarregar, hash antigo virando caminho limpo, voltar/avançar, casca própria, 360 e 1440 |
| `npm run test:cartoon-sistema` | vitrine do sistema visual da Cartoon (`/cartoon/sistema`, só no DEV) contra o `vite`: um `<h1>`, Grandstander aplicada, sem rolagem lateral e alvos ≥ 44px em 360/768/1440; capturas em `tests/capturas-sistema/` |
| `npm run test:destaque` | o destaque de edição da Home sai desligado e nunca liga pela metade (`src/data/destaqueEdicao.js`) |
| `npm run test:institucional` | números (fonte, período, unidade, pendente × zero × parcial × erro, nota por apuração), estado dos resultados da Cartoon e publicação futura com base sintética, escopo do módulo Cartoon da Home (`.hm-cap`), Sweet Awards e destaque. Guia: `docs/numeros-do-site.md` |
| `npm run test:consentimento` | preferência de cookies (medição ligada por padrão, recusa, Global Privacy Control, inválida, vencida, storage quebrado, outra aba), endereço limpo do Analytics e documentos legais sob cada gate |
| `npm run test:qr` | QR de contagem por peça (`/q/<código>`, plano `docs/cartoon-2026-2/12-plano-qr-leituras.md`): regra código → destino, `api/q.js` com banco fora/lento/estranho (**nunca pode quebrar o QR impresso**), destino manual só caminho do site, rewrite no `vercel.json`, migration com tabelas fechadas |
| `npm run build && npm run test:privacidade` | pela REDE: primeira visita carrega o Analytics uma vez com endereço limpo; "Recusar", preferências e Global Privacy Control cortam os envios e apagam `_ga`; diálogo (foco, Tab, Escape); documentos por link direto; capturas em `tests/capturas-privacidade/`. ⚠️ O Analytics não liga em `localhost` — o teste liga com `localStorage.scw_ga_local = '1'` |
| `npm run build && npm run test:motion` | 6 páginas × 2 telas; reprova herói ilegível na abertura, reveal preso invisível, rolagem horizontal, erro de console e desrespeito a `prefers-reduced-motion` |
| `npm run build && npm run test:aberturas` | as aberturas desenhadas da Home e de Quero participar em 12 telas (duas com o celular deitado), com e sem o aviso de cookies: título num tamanho e numa cor só, nada cortado ou coberto, botões e pausa recebendo o toque, menos movimento e economia de dados (`-- --so=/participar` roda uma página) |
| `npm run build && npm run test:cenas` | as quatro cenas no meio das páginas: o desenho aparece, a pausa não cobre palavra, o botão ao lado recebe o clique |
| `npm run build && npm run test:enderecos` | endereços antigos e novos na página certa, página não encontrada, menu do celular, rodapé e Voltar |
| `npm run build && npm run test:registro` | registro da casa (`/quero-participar/`): erros, envio respondido no teste (nada chega ao banco) e a confirmação |
| `npm run test:redesign` | reprova cores/`Archivo` da F2 fora do bloco `.f2-realiza*`; reprova se os tetos de medida de linha saírem |
| `npm run test:imagens` | reprova componente que monta caminho de imagem na mão |
| `npm run icones` · `npm run test:icones` | gera o catálogo de ícones a partir de `icones/*.svg` (valida grade, área útil e recorte) · reprova catálogo defasado, nome inexistente, tamanho fora da escala, SVG solto e glifo de texto como ícone |
| `node tests/responsive.mjs` | Playwright contra o **build de produção** via `vite preview`, em 6 viewports; reprova overflow horizontal, marca fora do trilho, barra de abas ausente no celular ou visível acima de 900px, aba abaixo de 44px e folha "mais" que não abre ou não fecha por Esc/véu/link |
| `npm run build && npm run design:snapshot` | snapshot estático das 6 páginas para o Claude Design |

**Nunca disparar dois builds ao mesmo tempo.** Esperar o anterior terminar.

### 3.3 Fluxo ao finalizar uma tarefa

1. **Build local** (`npm run build`). Falhou → parar, mostrar o erro, **não** commitar.
2. `git status` — conferir o que mudou.
3. Commit pequeno e claro: `git add <arquivos da tarefa>` + `git commit -m "tipo: descrição"`.
   Tipos: `fix:` · `feat:` · `style:` · `chore:` · `docs:`.
4. `git push origin dev/site-completo`.
5. Reportar: build, hash e mensagem do commit, push, link de preview se houver.

⚠️ **O repositório pode ter trabalho em andamento não relacionado.** Commitar **só** os
arquivos da tarefa em questão.

### 3.4 Flags de publicação — `src/App.jsx`

⚠️ "Valor atual" = o da `dev/site-completo`. Em `master` (no ar, 11/12/2026) os três da edição seguem `true` / `true` / `'cartoon'` — ver §2.3.

| Flag | Valor atual | O que faz |
|---|---|---|
| `AWARDS_ONLY_PUBLICATION` | `false` | modo "só Awards", desligado |
| `COMING_SOON_PUBLICATION` | `false` | landing `EmBreve` em toda rota — desligada em 26/08/2026 |
| `AGUARDE_ONLY_PUBLICATION` | `false` | página de espera em `/`, Contato e Participar por link — desligada em 18/09/2026 |
| `PARTICIPAR_ONLY_PUBLICATION` | `false` | toda rota renderizava Participar, sem menu — **desligada em 13/10/2026**: institucional completo publicado |
| `CARTOON_PUBLICA` (`src/edicao/config.js`) | `false` (desde 16/11/2026, edição encerrada; foi `true` de 04 a 16/11) | `true` abre `/cartoon` ao público (desde 04/11/2026); `false` deixa a edição só em preview |
| `MAPA_PUBLICO` (`src/edicao/config.js`) | `false` (desde 16/11/2026; foi `true` de 05 a 16/11) | `false`: mapa, Minha rota e Caça aos Carimbos só em preview, e o QR `d1-<casa>` abre a ficha; `true`: tudo no ar e o `d1-` abre o carimbo |
| `ENTRADA_PRINCIPAL` (`src/edicao/config.js`) | `'institucional'` (desde 16/11/2026; foi `'cartoon'` de 04 a 16/11) | `'cartoon'` faz `/` mostrar a entrada da edição e muda a Home institucional para `/festival`. Exige `CARTOON_PUBLICA`. Os outros quatro interruptores da edição (participantes, combos, avaliação, resultados) moram no banco — `docs/cartoon-2026-2/02-arquitetura-rotas-fases.md` §2.6 |
| `INSTITUTIONAL_PREVIEW` | *computado* | `true` em DEV e em previews `*.vercel.app?preview=1`; **sempre `false`** no domínio oficial. É **aditivo** — libera revisão sem mexer nas outras |

⚠️ Com todas as flags desligadas, DEV e produção mostram o mesmo site. Religar um gate
(manutenção, edição ao vivo) é **decisão do Wilker, nunca automática**; o
`INSTITUTIONAL_PREVIEW` continua valendo para revisar atrás de um gate em
`*.vercel.app?preview=1`. **Não alterar flag para "ver a página em produção": use o
preview.**

⚠️ **Endereço limpo desde 14/10/2026** (D-14 do plano da Cartoon): a rota mora no
caminho (`/edicoes/2022`), não no hash. `src/router.js` navega por `pushState`, converte
`#/…` antigo no lugar e trata clique em `<a href="#/…">`. **Todo caminho novo precisa de
rewrite no `vercel.json`** — `tests/rotas-edicao.test.mjs` confere a lista.

### 3.5 Escopo, qualidade e segurança

- Listar os arquivos a modificar **antes** de editar.
- Alterar só o que se relaciona ao pedido.
- Usar `Edit` (não `Write`) em arquivo existente, salvo reconstrução pedida.
- Não reescrever arquivo inteiro se um ajuste local resolve.
- Preservar padrão do projeto, acessibilidade e responsividade.
- Evitar dependência nova sem justificativa.
- Resumo curto após cada conjunto de edições: **arquivos alterados + o que mudou em
  cada um + efeitos de propagação + resultado do build e dos testes**.
- **O repositório é a fonte da verdade.** Buscar contexto em arquivos, docs, commits e
  configs antes de perguntar ao usuário.

### 3.6 Higiene de repositório

- `dist*`, `vite.config.js.timestamp-*` e `**/.impeccable/` já estão no `.gitignore` —
  são clutter de disco do Dropbox, **não** desversionar com `git rm`.
- Gaps do `.gitignore` a fechar: `.devserver.log`, `por.traineddata`, `skills-lock.json`.
- A pasta `public/logos/logo edições/` deve ser renomeada para `logo-editions/` — espaço
  e acento em caminho de asset é armadilha.
- `.gitattributes` normaliza as pontas de linha para LF (texto) e marca binários. Sem
  ele, 105 arquivos aparecem como modificados sem nenhuma mudança real de conteúdo.

---
