/* ============================================================================
   Abertura do Guia da Doçura (proposta aprovada pelo Wilker em 24/12): Dora, da
   equipe, prova o bolo e anota; Téo, o confeiteiro, espera e tenta espiar (8,4 s).
   O motor é o cenaGuia.js; o desenho mora em docs/manual-marca/motion/guia-prova/
   (npm run animacoes). `acao()` = altura do texto e dos botões no celular.
   ========================================================================= */
import { ligarCena } from './cenaGuia'

export const ligarProva = (caixa, { acao, aoTocar }) => ligarCena(caixa, {
  importar: () => import('./guia-prova.gerado.js'), criar: (M, svg) => M.provaGuia(svg, { acao }), aoTocar,
})
