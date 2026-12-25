/*
 * Google Analytics 4 — controlado pela preferência (13/10/2026).
 *
 * Quem decide é `analisePermitida()` (consentimento.js): ligado por padrão,
 * desligado com a recusa salva ou com Global Privacy Control. O gtag.js NÃO
 * mora no index.html: entra por aqui, uma vez.
 *
 *   recusa → nenhum script do Google Analytics, nenhum dataLayer, nenhum
 *     evento guardado para depois, cookies _ga removidos;
 *   permitido → o script entra uma vez, o estado de consentimento é declarado
 *     ANTES do config (análise sim; anúncio, dados de anúncio e personalização
 *     não), e a página atual é registrada uma vez;
 *   revogação → `ga-disable-<ID>` (opt-out oficial do gtag) corta qualquer envio
 *     na hora, o script pendente é descartado e os cookies _ga saem. Preferência
 *     e sessões do painel ficam intactas.
 *
 * O que vai ao Google: endereço da página reduzido à rota conhecida (sem
 * consulta, sem fragmento livre) + utm_* de campanha, e o título da página.
 * O endereço limpo é fixado com `gtag('set')` a cada troca, então vale também
 * para os eventos automáticos da ferramenta (rolagem, clique de saída), que
 * sem isso levariam o endereço cru. Nenhum evento próprio com dado de
 * formulário, nome, e-mail, telefone ou token.
 *
 * Os cookies _ga duram VALIDADE_DIAS (a mesma validade da escolha).
 */
import { analisePermitida, aoMudar, VALIDADE_DIAS } from './consentimento.js'

export const GA_ID = 'G-FM5ZJXL3MV'
const SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
const DESLIGA = `ga-disable-${GA_ID}`

/* Rotas que existem. Qualquer outra coisa vira "/" — um caminho estranho pode
   carregar texto digitado por alguém, e não vai para relatório nenhum. */
const ROTAS = ['festival', 'cartoon', 'edicoes', 'curiosidades', 'guia-da-docura', 'quero-participar', 'sweet-awards', 'historico-sweet-awards', 'participar', 'apoiar', 'contato', 'privacidade', 'cookies', 'termos', 'uso-de-imagem']
/* Segundo nível que é página própria: lista fechada. */
const SEGUNDOS = { participar: ['casas', 'marcas'], curiosidades: ['teste', 'casas'] }
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

/* O registro das casas não é medido: a ferramenta registra interação com formulário, e ali a pessoa escreve nome,
   WhatsApp e e-mail. Entrar nele corta o envio; sair religa. */
const SEM_MEDIDA = '/quero-participar'

let ativo = false
let script = null
let ultimaRota = null
const ESPERA_TITULO_MS = 700

function gtag () {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag(...arguments)
}

/* Páginas da edição (/cartoon/<página>) que contam como rota própria no relatório. Só o PRIMEIRO nível, e só estes nomes:
   o que vem depois (casa, código de carimbo, token de voucher, convite) nunca sai do navegador. Sem isto toda a edição
   era "/cartoon" e a navegação interna (Mapa → Caça → campanha) nem gerava page_view, porque a rota não mudava. */
const PAGINAS_CARTOON = ['participantes', 'combos', 'mapa', 'minha-rota', 'avaliar', 'premiacao', 'caca', 'regulamento', 'ter-com-quem-contar']

/* Segundo nível que É dado público e vale relatório (11/11/2026, pedido do Wilker: "registrando todos os dados"):
   a casa na ficha (/cartoon/participantes|combos/<slug>, slug público do site), a seção da Caça (lista fechada) e a edição
   do acervo (/edicoes/2019.1). Código de carimbo, token de voucher, grupo e convite continuam fora. */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const SECOES_CACA = ['recuperar', 'mapa', 'ranking', 'grupos', 'metas', 'compartilhar', 'delivery', 'visita-anterior']
const EDICAO = /^\d{4}(?:\.\d)?$/

/** Rota limpa a partir do hash ou do caminho. Pura, testada. */
export function rotaLimpa (hash = '', pathname = '/') {
  const bruto = (hash.replace(/^#/, '') || pathname || '/').split(/[?#]/)[0]
  const [primeiro = '', segundo = '', terceiro = '', ...resto] = bruto.split('/').filter(Boolean)
  if (primeiro === 'cartoon' && PAGINAS_CARTOON.includes(segundo)) {
    const fica = !resto.length && terceiro && (
      ((segundo === 'participantes' || segundo === 'combos') && SLUG.test(terceiro)) || (segundo === 'caca' && SECOES_CACA.includes(terceiro)))
    return fica ? `/cartoon/${segundo}/${terceiro}` : `/cartoon/${segundo}`
  }
  if (primeiro === 'edicoes' && !terceiro && EDICAO.test(segundo)) return `/edicoes/${segundo}`
  if (primeiro === 'sweet-awards' && !terceiro && EDICAO.test(segundo)) return `/sweet-awards/${segundo}`
  if (SEGUNDOS[primeiro]?.includes(segundo)) return `/${primeiro}/${segundo}`
  return ROTAS.includes(primeiro) ? `/${primeiro}` : '/'
}

/** page_location só com origem, rota conhecida e utm_* permitidos. Pura. */
export function enderecoLimpo (origem, rota, search = '') {
  const q = new URLSearchParams(search)
  const fica = new URLSearchParams()
  for (const k of UTM) {
    const v = q.get(k)
    if (v && /^[\w.\- ]{1,60}$/.test(v)) fica.set(k, v)
  }
  const qs = fica.toString()
  return `${origem}${rota}${qs ? `?${qs}` : ''}`
}

function rotaAtual () {
  return rotaLimpa(window.location.hash, window.location.pathname)
}

function enderecoAtual () {
  return {
    page_location: enderecoLimpo(window.location.origin, rotaAtual(), window.location.search),
    page_title: document.title,
  }
}

/* Em localhost (servidor de desenvolvimento, testes contra o build) o
   Analytics não liga: senão cada teste viraria visita na propriedade real.
   tests/privacidade-navegador.mjs liga de propósito com `scw_ga_local = 1`. */
function localSemPermissao () {
  if (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)) return false
  try { return window.localStorage.getItem('scw_ga_local') !== '1' } catch { return true }
}

function ativar () {
  if (typeof window === 'undefined' || !analisePermitida() || localSemPermissao() || rotaAtual() === SEM_MEDIDA) return
  window[DESLIGA] = false
  if (ativo) return
  ativo = true

  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || []
    window.gtag = function () { window.dataLayer.push(arguments) }
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    })
    gtag('js', new Date())
    gtag('set', enderecoAtual())
    gtag('config', GA_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: VALIDADE_DIAS * 24 * 60 * 60,
    })
  } else {
    gtag('consent', 'update', { analytics_storage: 'granted' })
  }

  if (!script && !document.querySelector(`script[src="${SRC}"]`)) {
    const el = document.createElement('script')
    el.async = true
    el.src = SRC
    el.onload = () => { el.dataset.carregado = '1' }
    document.head.appendChild(el)
    script = el
  }

  ultimaRota = null
  trackPageView()
}

function desativar () {
  if (typeof window === 'undefined') return
  window[DESLIGA] = true
  if (ativo) gtag('consent', 'update', { analytics_storage: 'denied' })
  ativo = false
  // Script pedido e ainda não executado: sai da página antes de rodar.
  if (script && !script.dataset.carregado) {
    script.remove()
    script = null
    // A fila também sai: o próximo aceite começa limpo, sem nada acumulado.
    delete window.gtag
    window.dataLayer = []
  }
  removerCookiesAnalise()
}

/** Apaga só os cookies do Google Analytics (_ga, _ga_<contêiner>, _gid, _gat*). */
export function removerCookiesAnalise () {
  if (typeof document === 'undefined') return
  const nomes = document.cookie.split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => /^(_ga(_[A-Z0-9]+)?|_gid|_gat(_.*)?)$/.test(n))
  if (!nomes.length) return
  const partes = window.location.hostname.split('.')
  const dominios = ['']
  for (let i = 0; i < partes.length - 1; i++) dominios.push(`; domain=.${partes.slice(i).join('.')}`)
  for (const n of nomes) {
    for (const d of dominios) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
  }
}

export function trackPageView () {
  if (iniciado && analisePermitida() && !localSemPermissao()) {
    if (rotaAtual() === SEM_MEDIDA) { window[DESLIGA] = true; ultimaRota = SEM_MEDIDA; return }
    if (!ativo) { ativar(); return }
    window[DESLIGA] = false
  }
  if (!ativo || !analisePermitida()) return
  const rota = rotaAtual()
  if (rota === ultimaRota) return // hashchange + popstate na mesma troca
  ultimaRota = rota
  gtag('set', enderecoAtual()) // eventos automáticos já saem com o endereço limpo
  // O título das páginas da edição só chega depois (a página é carregada sob demanda e escreve o próprio título).
  // ponytail: espera curta e fixa; se a rota mudou nesse meio-tempo, quem envia é a troca seguinte.
  setTimeout(() => {
    if (!ativo || !analisePermitida() || rotaAtual() !== rota) return
    const endereco = enderecoAtual()
    gtag('set', endereco)
    gtag('event', 'page_view', endereco)
  }, ESPERA_TITULO_MS)
}

/**
 * Evento de interação (11/11/2026, venda de combo): mesma regra do page_view — só com a análise permitida, nunca
 * dado pessoal. Hoje: `combo_acao` { acao, casa } (delivery, como_chegar, whatsapp, ver_combo…).
 */
export function trackEvento (nome, params = {}) {
  if (!ativo || !analisePermitida()) return
  gtag('event', nome, params)
}

/** Chamado uma vez pelo App: liga se a análise estiver permitida e segue a escolha. */
let iniciado = false
export function iniciarAnalytics () {
  if (iniciado || typeof window === 'undefined') return
  iniciado = true
  if (analisePermitida()) ativar()
  else desativar()
  aoMudar(() => (analisePermitida() ? ativar() : desativar()))
}
