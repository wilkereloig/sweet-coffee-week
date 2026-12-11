# §13 · Checklist antes de finalizar

> Movido sem reescrita do `CLAUDE.md` da raiz em 11/12/2026 (enxugar regras). Mesma numeração de seção.

1. Home não alterada sem necessidade.
2. Flags de publicação em `App.jsx` não alteradas sem pedido explícito.
3. Nenhuma cor fora da tabela do §6.1. Nunca `#E52C4B`.
4. Nenhum elemento decorativo sem função (elemento funcional é permitido).
5. Margens no trilho único `--scw-trilho`.
6. Tetos de medida de linha respeitados.
7. Placeholders honestos — reserva editorial, nunca área vazia.
8. Desktop e mobile funcionam (1000 · 900 · 820 · 760 · 420; sem rolagem horizontal).
9. Build de verificação **fora do projeto**, uma vez só.
10. Mexeu em movimento? `npm run build && npm run test:motion`.
11. Mexeu em ícone? `npm run icones && npm run test:icones` e conferir na galeria (`/icones/galeria.html`).
12. Mexeu em cor de página? `PAGE_COLORS`/`MENU_ESCURO` no mesmo commit.
13. **Acessibilidade:** um `<h1>` por página e hierarquia coerente; contraste ≥ 4,5:1;
    label real (`<span>`) + placeholder, nunca placeholder-como-label; ação de navegação é
    `<button>`/`<a>`, nunca `onClick` em elemento morto; alvo de toque ≥ 44px.
14. **Não regressão visual:** em mudança de token ou global, varrer todas as rotas
    comparando antes e depois. **Refatoração ≠ redesign.**
15. Commit só com os arquivos da tarefa.

---

