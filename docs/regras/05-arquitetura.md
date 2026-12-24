# §5 · Arquitetura

> Movido sem reescrita do `CLAUDE.md` da raiz em 11/12/2026 (enxugar regras). Mesma numeração de seção.

### 5.1 A causa-raiz da dor do projeto

*"Mudo algo global — heróis, cor — e não propaga."* **A causa não é bug: é múltiplas
fontes de verdade para o mesmo conceito.**

> Se você precisa editar "todos os X" e isso obriga a tocar N arquivos, **pare**. É sinal
> de fonte duplicada. A correção é colapsar em uma, não repetir a edição N vezes.

### 5.2 Uma fonte de verdade por conceito

⚠️ **A armadilha desta família é o "snapshot derivado".** `handoff/awardsData.js` e
`handoff/edicoesData.js` nasceram como cópias congeladas da fonte, mantidas à mão — e
foram elas que mantiveram o Hall com número errado e o campo `preco` vivo, meses depois
de a fonte estar certa. **Em 07/08/2026 os dois viraram derivação de verdade**, que roda
a cada import. **Não recongelar.** Se um dado precisa aparecer em duas telas, ele deriva
duas vezes da mesma fonte — não vira dois arquivos.

| Conceito | Fonte |
|---|---|
| Cor, tipografia, espaçamento | tokens em `src/styles/scw-2026.css` |
| Movimento | tokens `--mo-*` em `src/styles/scw-motion.css` + `useSiteMotion.js` |
| Estrutura de herói / seção | um componente, não uma cópia por página |
| Caminho de imagem | `src/data/imageLibrary.js` |
| Variante responsiva de foto | `src/data/imageVariants.js` — **gerado**, ver §4.2 |
| Largura pedida ao navegador | `SIZES` em `src/data/imageLibrary.js` (3 papéis, fechados) |
| Dado histórico | `src/data/sweetCoffeeHistory.js` |
| Número do festival (contagem, comercial, Instagram) e sua formatação | `src/data/festivalFacts.js` (`textoDoFato`, `partesDoFato`, `notasDeApuracao`) — guia em `docs/numeros-do-site.md` |
| Estado dos resultados da edição em destaque (Sweet Awards, Caça, sorteios) | `src/data/resultadosEdicao.js` |
| Pódios da edição 2026.1 | `src/data/loversAwardsResults.js` |
| Perguntas frequentes | `src/data/faqCentral.js` |
| Ícones | `icones/*.svg` → `npm run icones` → `src/components/scw-icons/gerado/` (§6.11, `icones/README.md`) |
| Cor por página em JS | `PAGE_COLORS` / `MENU_ESCURO` em `src/components/nav.jsx` |

### 5.3 Duplicação

- **`grep` no `src/` antes de criar** qualquer componente ou constante.
- **Proibido copiar-colar** bloco de JSX, `<style>` inline ou lógica entre páginas.
- **Ao ver a 2ª cópia de qualquer coisa, extraia.** Nunca a 3ª.
- **Mas:** se o padrão existente não resolve a experiência pedida, **criar variação
  justificada é o certo**. Reutilizar ≠ recusar-se a evoluir o padrão.

### 5.4 Mudança global

**Nunca aplicar ajuste global página-a-página.** Mudança global vai na fonte única; se
ela não existe, **criá-la é o caminho — não travar**. Mudança específica de uma página
pode ser local, documentada.

> Nunca usar "a fonte única não existe" como motivo para não entregar.

**Explicitar sempre o alcance da propagação:** *"isto altera todos os heróis
institucionais"*, *"isto muda a cor base do site inteiro"*. Nunca deixar efeito global
implícito.

### 5.5 Antes de uma mudança grande

Mudança que toca fonte única, múltiplas páginas ou uma decisão de design em aberto:
listar os arquivos, apresentar o plano, obter a decisão do usuário por escrito, executar
em etapas pequenas, isoladas e reversíveis — **um subcommit por item lógico**.

### 5.6 Conteúdo separado da camada visual

Dados e textos moram em `src/data/`. JSX é composição e layout, **não depósito de
conteúdo**.

### 5.7 CSS

**Não introduzir regras que se sobrescrevem** via especificidade ou `!important` para a
mesma propriedade. Estilo estrutural pertence ao componente + tokens. **Não "esconder via
CSS"** — remover markup e estilo.

### 5.8 As seis páginas são grandes demais

`Edicoes.jsx` 43 KB · `Home.jsx` 34 KB · `Participar.jsx` 33 KB · `HistoricoAwards.jsx`
27 KB · `Contato.jsx` 25 KB · `Apoiar.jsx` 25 KB. **Alvo: uma pasta por página, um
arquivo por seção.** A Home vira oito arquivos de seção mais um que os monta — assim
"mexe na seção 03" vira abrir um arquivo de 3 KB. Começar pela Home, que é a que mais
recebe pedido de alteração.

---

### Tela a tela (24/12/2026)

Navegação seção a seção: `src/hooks/useTelas.js` (ligado em `App.jsx`), `src/styles/scw-telas.css`, `src/components/ControleFaixa.jsx` e um CSS por área em `src/styles/telas/`. "Voltar" do navegador devolve à seção de onde a pessoa saiu (`src/router.js`). Regras em `06-sistema-visual-regras.md`.

### Busca: Google e IAs (23/12/2026)

- `scripts/busca/paginas.mjs` grava, no fim do build, um HTML por endereço público (`dist/_p/`), o `sitemap.xml` e o `llms.txt`, com os mesmos dados do site. Título e descrição moram em `src/lib/pageMeta.js`.
- Página ou edição nova: entra na lista de `paginas()` e nos `rewrites` do `vercel.json`; `tests/busca.test.mjs` acusa o que faltar. Mudou texto ou dado: atualizar `REVISTO`.
- Link interno leva o endereço real (`/edicoes`), nunca `#/edicoes`: buscador não segue `#`. O `router.js` cuida do clique.
- `public/<chave>.txt` é a chave do IndexNow (pública por natureza) e `google0088e94cad6087b7.html` é a do Search Console: não remover.
