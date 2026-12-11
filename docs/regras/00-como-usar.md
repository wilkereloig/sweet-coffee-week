# §0 · Como usar as regras (origem e hierarquia)

> Movido sem reescrita do `CLAUDE.md` da raiz em 11/12/2026 (enxugar regras). Mesma numeração de seção.

**Regras do projeto.** Versão 1.0 — 07/08/2026. Desde 03/10/2026 dividido em
arquivos por área (índice em "Onde está o resto das regras", antes do §13):
este arquivo carrega em toda conversa e guarda só o que vale sempre.
Substitui e aposenta `AGENTS.md`, `AI_RULES.md`, `DESIGN.md`, `docs/GUIA-VISUAL.md`,
`docs/DEV_GUIDE.md`, `docs/SITEMAP.md`, `docs/SITE_DIRECTION.md` e a versão anterior
deste arquivo. O que sobreviveu deles está aqui; o que não está aqui foi descartado de
propósito — o Anexo A diz o quê e por quê.

**Fontes deste documento:** `acervo/ACERVO-OFICIAL.md` (o dado do festival),
`acervo/decisoes-acervo-2026-08.md` (as decisões), `acervo/plano-site-institucional.md`
(o alvo) e a leitura integral dos 8 documentos de regra anteriores (4.082 linhas /
229 KB), filtrada contra o código real.

---

## 0 · Como usar este documento

### 0.1 Hierarquia de autoridade — só existem três degraus

| Degrau | Fonte | Vale para |
|---|---|---|
| 1 | **O código** em `src/` | Valor visual, dado, comportamento. Se este documento divergir do código, **vale o código** — e o documento é corrigido no mesmo commit |
| 2 | **Este documento e os arquivos do índice** | Processo, arquitetura, direção visual, tom, o que é proibido |
| 3 | **O acervo** (`acervo/*.md` no projeto) | Dado histórico do festival: edições, marcas, pódios, números |

Não há quarto degrau. Fora deste arquivo e dos listados no índice, nenhum `.md`
do repositório carrega regra ativa.

### 0.2 Como classificar uma regra antes de responder

1. **Absoluta de segurança/operação** (§1) — respeitar sempre, sem exceção.
2. **Regra de marca/conteúdo** (§8) — respeitar, adaptando a execução.
3. **Preferência visual** (§6) — manter coerência; se o usuário pedir direção nova, seguir e registrar aqui.
4. **Orientação técnica** (§5, §10) — base para construir, **não parede**.

**"Evitar" ≠ "proibir".** Evitar decoração não proíbe elemento visual com função. Evitar
duplicação não proíbe variação justificada. Evitar animação decorativa não proíbe
transição e microinteração. Evitar mudança global página-a-página não proíbe refatorar a
fonte única.

**Toda resposta leva a uma execução ou a um plano objetivo.** Nunca usar regra como
justificativa para não fazer nada.

**Se este documento contradisser o código, parar e avisar:** dizer qual regra conflita,
qual é o estado real, qual atualização será feita — e então seguir.

---

