/*
 * RESOLVEDOR DE MARCAS DE EDIÇÃO → ASSETS (regra global de acervo).
 * As marcas/logos por edição AINDA NÃO existem no acervo do projeto
 * (não há /public/images/marcas-edicoes/<id>/logo.png). Então este resolvedor:
 *   - reserva o espaço da marca no layout;
 *   - devolve fallback editorial (tema/label) quando não há logo;
 *   - documenta o caminho esperado do asset para quando as marcas forem criadas;
 *   - NUNCA inventa logo nem usa imagem aleatória.
 * Quando os arquivos chegarem, basta preencher EXISTING_MARKS[code] = caminho.
 */
import { sweetEditions } from './sweetEditionsCompat.js'

// Selo dos 10 anos — único asset de "marca de edição" que existe hoje (Lovers).
export const TEN_YEARS_SEAL = '/images/selo-10anos.svg'

// code da edição → caminho da logo/marca real (acervo, entregue jun/2026).
// Logos oficiais por edição, mapeadas por tema/período. object-fit: contain no layout.
// `-480.webp`: versão leve do `logo.png` original, que fica na mesma pasta.
const EXISTING_MARKS = {
  '2016':   '/images/marcas-edicoes/2016/logo-480.webp',
  '2017.1': '/images/marcas-edicoes/2017.1/logo-480.webp',
  '2017.2': '/images/marcas-edicoes/2017.2/logo-480.webp',
  '2018.1': '/images/marcas-edicoes/2018.1/logo-480.webp',
  '2018.2': '/images/marcas-edicoes/2018.2/logo-480.webp',
  '2019.1': '/images/marcas-edicoes/2019.1/logo-480.webp',
  '2019.2': '/images/marcas-edicoes/2019.2/logo-480.webp',
  '2020.1': '/images/marcas-edicoes/2020.1/logo-480.webp',
  '2020.2': '/images/marcas-edicoes/2020.2/logo-480.webp',
  // Séries: no site claro, "WEEK", "SÉRIES" e a moldura vão em preto (Wilker 22/12); a original, clara, fica para fundo escuro.
  '2021.1': '/images/marcas-edicoes/2021.1/logo-preta-480.webp',
  '2021.2': '/images/marcas-edicoes/2021.2/logo-480.webp',
  '2022':   '/images/marcas-edicoes/2022/logo-480.webp',
  '2023':   '/images/marcas-edicoes/2023/logo-480.webp',
  '2024':   '/images/marcas-edicoes/2024/logo-480.webp',
  '2025':   '/images/marcas-edicoes/2025/logo-480.webp',
  '2026.1': '/images/marcas-edicoes/2026.1/logo-480.webp',
  // Cartoon: o selo oficial da edição já vive no repositório (camada de edição). A página usa
  // <img src> direto, então aponta para a versão de 960px (115 KB), no peso das outras marcas.
  '2026.2': '/images/marcas-edicoes/2026.2/selo/selo-cartoon-960.webp',
}

// Versão para fundo escuro, só de quem precisa.
const MARCA_NO_ESCURO = { '2021.1': '/images/marcas-edicoes/2021.1/logo-480.webp' }

/* Apresentação de cada marca quando ela aparece em lista (histórico do Sweet
   Awards, 14/10/2026). A caixa é igual para todas, mas a presença óptica não:
   - `escala` (0–1, nunca acima de 1 — ampliar cortaria a arte): os selos
     redondos que enchem o arquivo inteiro descem para 0,9, para não parecerem
     maiores que os selos com ornamentos em volta (2017.2, 2018.x, 2024),
     cujo disco ocupa só ~70% do arquivo. A 2022 é um quadrado opaco de cor
     cheia — a mais pesada de todas — e desce para 0,86.
   - `alto`: o enfeite sai por cima do disco (orelhas, castelo); em lista, o
     disco fica do tamanho dos outros e o enfeite passa da caixa.
   Sem entrada = escala 1. Hoje só o Awards lê este campo;
   Edições usa apenas `logo`. */
const APRESENTACAO = {
  '2016':   { escala: 0.9 },
  '2017.1': { alto: true },
  '2019.1': { escala: 0.9 },
  '2019.2': { alto: true },
  '2020.1': { escala: 0.9 },
  '2021.2': { escala: 0.9 },
  '2022':   { escala: 0.86 },
  '2025':   { escala: 0.9 },
  '2026.1': { escala: 0.9 },
}

const BY_CODE = Object.fromEntries(sweetEditions.map((e) => [e.code, e]))

export function editionMark(code) {
  const e = BY_CODE[code]
  return {
    code,
    title: e ? e.label : code,
    theme: e ? e.theme : code,
    logo: EXISTING_MARKS[code] || null,
    logoNoEscuro: MARCA_NO_ESCURO[code] || EXISTING_MARKS[code] || null,
    fallback: e ? e.theme : code,
    expectedPath: `/images/marcas-edicoes/${code}/logo.png`,
    apresentacao: { escala: 1, ...APRESENTACAO[code] },
  }
}
