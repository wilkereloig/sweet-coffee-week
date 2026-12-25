<!-- Parte das regras do projeto. Índice e regras absolutas: CLAUDE.md da raiz. Desde 10/11/2026 este arquivo é só índice: a abertura do §7 e o §7.8 ficam aqui; §7.1–7.7 e §7.9 foram movidos sem reescrita para docs/regras/07-*.md. -->

## 7 · As páginas

> ⚠️ **Linguagem de participação desde 03/11/2026** (pedido do Wilker: "pré-cadastro precisa sair… tudo sobre
> participação é para a próxima edição"). A Cartoon já tem as casas confirmadas: o texto público não diz mais
> "pré-cadastro" nem "inscrição aberta"; os botões dizem **"Registrar interesse"** e Participar/Apoiar falam das
> **próximas edições**, sem prometer vaga (§8.4). Onde este capítulo citar "Fazer pré-cadastro" ou "pré-cadastro
> aberto", leia "Registrar interesse" / "registro de interesse". Ficaram como estavam, por serem código: o
> `status: 'pre-cadastro'` de `src/data/proximaEdicao.js`, as âncoras `#pre-cadastro` e a rota `/quero-participar/`.

**Antes de mexer numa página, abra `docs/regras/07-paginas-regras.md`** (regras vivas por página, 76 linhas, com o que muda na fase 3). Mudou a página? Corrija esse arquivo no mesmo commit.

Histórico por página (consulta por grep): `07-1-home.md`, `07-2-edicoes.md`, `07-3-sweet-awards.md`, `07-4-participar.md`, `07-5-07-6-apoiar-contato.md`, `07-7-em-breve.md`, `07-9-documentos-legais.md`. §7.8 (como manter) fica aqui, abaixo.

### 7.8 Como manter — o caminho curto de cada pedido

Desde 12/10/2026 cada página do institucional é uma pasta (`src/pages/<pagina>/`) e
cada página carrega no próprio chunk (`React.lazy` via `src/pages/carregadores.js`).
`src/pages/institutional/*.jsx` só reexporta — **não editar ali**.

| Pedido | Onde mexer |
|---|---|
| Mudar uma seção (layout, ordem interna, peça) | `src/pages/<pagina>/Pagina.jsx` (Edições: `Telas.jsx`; Quero participar: `Casas.jsx` e `Marcas.jsx`), CSS em `src/styles/paginas/`. Título, botão e campo: `src/components/pecas/` |
| Mudar texto | `src/data/conteudo/textos/<pagina>.js` (desde 25/12/2026; o que não estiver ali segue em `src/data/conteudo/<pagina>.js`). JSX não guarda texto (§5.6). Perguntas da central: `src/data/faqCentral.js` |
| Atualizar um número (combos, movimentação, Instagram) | `src/data/festivalFacts.js`: `value`, `unit`, `apurado`, `periodo`, `verificado`. Prefixo e unidade saem do fato; nenhuma página digita "mil", "mi" ou "R$". Guia: `docs/numeros-do-site.md` §7 |
| Publicar resultado (Sweet Awards, Caça, sorteios) | `docs/numeros-do-site.md` §8 — cada resultado tem o próprio estado |
| Trocar foto | `src/data/imageLibrary.js` (`heroPhotos`, `fotosHome`, `fotoGanho`…). ⛔ **Nunca `imageVariants.js`** — é gerado por `scripts/gerar-variantes.mjs` |
| Ligar/desligar o destaque de edição na Home | **Desde 16/11/2026 o destaque está DESLIGADO** (`destaqueEdicao.ativo = false`): a abertura é a do festival. A edição Cartoon encerrada aparece no obrigado logo abaixo (`secoes/UltimaEdicao.jsx`; o Capítulo Cartoon saiu da Home em 12/12/2026). O estado do resultado vem de `src/data/resultadosEdicao.js`; publicar: `docs/numeros-do-site.md` §8. O texto a seguir descreve o modo de anúncio (13/10 a 16/11/2026) e vale para a próxima edição. **Como funciona ligado:** `src/data/destaqueEdicao.js`: `ativo` liga/desliga; tema, período e ano vêm de `proximaEdicao.js` (nunca escritos aqui); lettering, fundo e vídeo de `fotoProximaEdicao()` em `imageLibrary.js`; o link do reel é `REEL_LANCAMENTO`; a ação só existe com pré-cadastro aberto. Obrigatórios: `titulo`, `tema`, `periodo`, `texto`; vídeo, marca e ação são opcionais, mas inteiros. Faltou um campo, `destaqueValido()` devolve `false` e a abertura institucional continua — nunca um bloco pela metade. Conferir com `npm run test:destaque`. Nada liga por data, e não mexe em flag de publicação (sob o gate atual a Home nem aparece). Decisão do Wilker, nunca automática |
| Validar antes de commitar | `npm run test:institucional` (números, estados, Home sem a língua da edição, Awards, destaque) · `npm run build && npm run test:casca-institucional` · `npm run test:motion` (depois de um build) · `node tests/responsive.mjs` — e o build de verificação fora do projeto (§3.2 da raiz) |

---

