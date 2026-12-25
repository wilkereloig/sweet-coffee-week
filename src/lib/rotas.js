/*
 * Resolução de rota do site institucional — função pura (13/10/2026).
 *
 * Saiu de dentro do App.jsx para poder ser testada com cada flag de
 * publicação ligada (tests/consentimento.test.mjs). Os VALORES das flags
 * continuam no App.jsx; aqui só a regra.
 *
 * Os documentos legais vêm ANTES de qualquer gate: com o site restrito a uma
 * página (só Participar, só Awards, em breve, aguarde), /privacidade, /cookies,
 * /termos e /uso-de-imagem seguem abrindo. Só eles — nenhuma outra rota passa por aqui.
 */

export const DOCUMENTOS_LEGAIS = ['privacidade', 'cookies', 'termos', 'uso-de-imagem']

/* Primeiro pedaço do endereço → página. Os endereços antigos (mapas impressos, Lovers,
   atalhos) seguem na Home; o que não está aqui é a página não encontrada. */
const PAGINAS_DO_SITE = {
  festival: 'home', edicoes: 'edicoes', 'sweet-awards': 'historico-awards', 'historico-sweet-awards': 'historico-awards',
  curiosidades: 'curiosidades', 'guia-da-docura': 'guia', participar: 'participar', apoiar: 'apoiar', contato: 'contato',
  'index.html': 'home', home: 'home', mapa: 'home', rota: 'home', participantes: 'home', lovers: 'home', vencedores: 'home', premiacao: 'home',
}

/** 'privacidade' | 'cookies' | 'termos' | 'uso-de-imagem' | null, para um caminho (sem '#'). */
export function documentoLegal (path = '') {
  const m = /^\/(privacidade|cookies|termos|uso-de-imagem)\/?$/.exec(String(path).split(/[?#]/)[0])
  return m ? m[1] : null
}

/**
 * @param {string} path  caminho cru (hash sem '#', ou pathname)
 * @param {object} f     { awardsOnly, comingSoon, soParticipar, aguarde, preview,
 *                         edicaoPublica, entradaEdicao }
 *
 * Camada de edição (14/10/2026, docs/cartoon-2026-2/): `/cartoon` só vira a
 * rota 'cartoon' com `edicaoPublica` (flag pública OU preview); fora disso cai
 * na Home (há QR impresso com ele). `/` só mostra a edição com
 * `entradaEdicao` E `edicaoPublica`. `/festival` é sempre a Home institucional.
 * Os endereços Lovers (/mapa, /rota, /participantes, /lovers/*) nunca chegam
 * à edição: o App os manda para `/` antes.
 */
export function resolverRota (path, f = {}) {
  if (documentoLegal(path)) return 'legal'
  const pagina = String(path).split(/[?#]/)[0].split('/')[1] || ''
  // O registro da casa (/quero-participar/) abre com qualquer publicação, como sempre abriu.
  if (pagina === 'quero-participar') return 'registro'
  // Modo Awards-only: qualquer rota pública renderiza a página de vencedores.
  if (f.awardsOnly && !f.preview) return 'historico-awards'
  // Modo "em breve": toda rota pública renderiza a landing.
  if (f.comingSoon && !f.preview) return 'em-breve'
  // Modo "só Participar": toda rota pública renderiza Participar.
  if (f.soParticipar) return 'participar'
  // Rota direta p/ revisar a landing em DEV/preview.
  if (path.startsWith('/em-breve')) return 'em-breve'
  // Lançamento parcial: Contato e Participar (link direto) saem livres;
  // qualquer outra rota pública vira a espera (inclusive a home).
  if (
    f.aguarde && !f.preview &&
    !path.startsWith('/contato') && !path.startsWith('/participar')
  ) return 'aguarde'
  if (pagina === 'cartoon') return f.edicaoPublica ? 'cartoon' : 'home'
  if (pagina === '') return f.entradaEdicao && f.edicaoPublica ? 'cartoon' : 'home'
  return PAGINAS_DO_SITE[pagina] || 'nao-encontrada'
}
