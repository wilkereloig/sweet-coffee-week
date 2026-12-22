/*
 * PARTICIPAR: o que a página Quero participar (`/participar`) divide com outras:
 * as falas dos depoimentos (também na Home), o endereço do registro de interesse
 * e `semRepetir` (usado por Apoiar). O texto da página mora em queroParticipar.js
 * (14/12/2026: a página antiga, de seis seções, saiu).
 */
import { FALA_DEPOIMENTOS } from './depoimentosFala.js'
import { proximaEdicao as PROX } from '../proximaEdicao.js'
import { logoCartoon } from '../cartoonParticipantes.js'

/** O `mede` de festivalFacts sem repetir o rótulo que vem antes dele
    ("movimentação direta" + "movimentação direta no caixa…" → "no caixa…"). */
export const semRepetir = (rotulo, mede) =>
  mede.toLowerCase().startsWith(rotulo.toLowerCase()) ? mede.slice(rotulo.length).trim() : mede

/* 02 Depoimentos REAIS (transcritos do protótipo — não editar o sentido). */
export const DEPOIMENTOS = [
  { frase: '“Para a Jolie, foi um divisor de águas. Foi quando a nossa coxinha realmente passou a ser conhecida em Natal, e isso mudou até a nossa história de faturamento.”', pessoa: 'Carol Barreto', marca: 'Jolie Café Pâtisserie', slug: 'jolie-cafe-patisserie', cor: 'var(--scw-amarelo)', tinta: 'var(--scw-choco)' },
  { frase: '“É uma coisa avassaladora. Uma demanda que a gente não imaginava, essa avalanche de Sweet Lovers. O festival é uma grande vitrine para mostrar quem somos.”', pessoa: 'João Dantas', marca: 'O Maestro Café', slug: 'o-maestro-cafe', cor: 'var(--scw-marrom)', tinta: 'var(--scw-creme)' },
  { frase: '“O Sweet & Coffee Week hoje é como um carnaval das docerias de Natal. É uma oportunidade de negócio, de fazer novos amigos e conquistar novos clientes.”', pessoa: 'Fernando Gurgel', marca: 'Paneer Pâtisserie', slug: 'paneer-patisserie', cor: 'var(--scw-cyan)', tinta: 'var(--scw-choco)' },
  { frase: '“O festival abriu uma janela incrível para a gente. Ficamos mais conhecidos na cidade, ganhamos fôlego e o movimento permaneceu depois da participação.”', pessoa: 'César e Tiago', marca: 'Mr. Cupcake Confeitaria', slug: 'mr-cupcake-confeitaria', cor: 'var(--scw-roxo)', tinta: 'var(--scw-creme)' },
  { frase: '“Foi além das expectativas. Foram onze dias extremamente exaustivos e satisfatórios, trazendo um público diferenciado para a casa.”', pessoa: 'Edvan Barreto', marca: 'Casa 1190 - Restaurant e Coffee', slug: 'casa-1190', cor: 'var(--scw-choco)', tinta: 'var(--scw-creme)' },
]

/* Os cinco depoimentos têm vídeo, com o mesmo slug do participante. */
export const depoVideoSrc = (slug) => `/videos/depoimentos/${slug}.mp4`
/* Capa: quadro de 1,5 s de cada vídeo (ffmpeg, 640 px, webp). */
export const depoCapaSrc = (slug) => `/videos/depoimentos/${slug}.webp`

/* As falas no bloco B11 (Conversa): logo de quem fala, cor do balão e o vídeo.
   Começa pelas duas do site cinza (Paneer e Mr. Cupcake), depois as outras. */
const ARQUIVO_LOGO = { 'mr-cupcake-confeitaria': 'mr-cupcake' } // arquivo da logo quando difere do slug
const BALOES = [
  ['var(--scw-ciano)', '#3D1308'], ['var(--scw-amarelo)', '#3D1308'], ['var(--scw-roxo)', '#FEF0DD'],
  ['var(--scw-magenta)', '#3D1308'], ['var(--scw-laranja)', '#3D1308'],
]
const ORDEM_FALAS = ['paneer-patisserie', 'mr-cupcake-confeitaria', 'jolie-cafe-patisserie', 'o-maestro-cafe', 'casa-1190']
export const FALAS = ORDEM_FALAS.map((slug) => DEPOIMENTOS.find((d) => d.slug === slug)).filter(Boolean)
  .map((d, i) => ({ ...d, logo: logoCartoon(ARQUIVO_LOGO[d.slug] || d.slug), cor: BALOES[i % BALOES.length], video: depoVideoSrc(d.slug), capa: depoCapaSrc(d.slug), texto: FALA_DEPOIMENTOS[d.slug], foco: d.slug === 'mr-cupcake-confeitaria' ? '12% center' : undefined }))

/* ⛔ Barra final obrigatória (§10.4-b): sem ela a rota cai no fallback do SPA. */
export const PRE_CADASTRO = PROX.preCadastro || '/quero-participar/'
