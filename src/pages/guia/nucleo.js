/* Núcleo do Guia: endereço das telas, dados (real × demonstração), "Quero ir", carimbos,
   distância e busca. Sem DOM além do necessário; as telas importam daqui. */
import React from 'react'
import { flushSync } from 'react-dom'
import { guardarAltura } from '../../router'

export const BASE = '/guia-da-docura'
/* tela → aba que fica acesa. As que não são aba abrem por cima dela e têm "Voltar". */
const ABA = {
  inicio: 'inicio', mapa: 'mapa', 'quero-ir': 'quero-ir', carimbos: 'carimbos',
  explorar: 'inicio', casa: 'inicio', roteiro: 'inicio', temporada: 'inicio', carimbado: 'carimbos', 'como-avaliamos': 'inicio', pedir: 'inicio', 'pedido-recebido': 'inicio',
}
/* No computador as abas são outras (lista e mapa são uma tela só). */
const TOPO = { explorar: 'explorar', mapa: 'explorar', casa: 'explorar', roteiro: 'explorar', temporada: 'explorar', 'quero-ir': 'quero-ir', carimbos: 'carimbos', carimbado: 'carimbos', 'como-avaliamos': 'como-avaliamos', pedir: 'como-avaliamos', 'pedido-recebido': 'como-avaliamos' }
export const topoDe = (tela) => TOPO[tela]
const ANTIGAS = { sobre: 'como-avaliamos', natal: 'temporada' } // endereços de 15/12
export const abaDe = (tela) => ABA[tela]
export const ehAba = (tela) => ABA[tela] === tela

const temDemo = () => new URLSearchParams(window.location.search).has('demo')

/** Lê a tela do endereço: /guia-da-docura[/tela[/id]]?parâmetros. */
export function lerEndereco() {
  const [nome, id] = window.location.pathname.slice(BASE.length).split('/').filter(Boolean)
  const tela = ANTIGAS[nome] || (ABA[nome] ? nome : 'inicio')
  return { tela, id: id || null, q: new URLSearchParams(window.location.search) }
}

/** Endereço de uma tela do Guia, mantendo a demonstração ligada. */
export function link(tela = 'inicio', { id, ...params } = {}) {
  const q = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => { if (v != null && v !== '') q.set(k, v) })
  const partes = [temDemo() && 'demo', q.toString()].filter(Boolean)
  const caminho = tela === 'inicio' ? BASE : `${BASE}/${tela}${id ? `/${id}` : ''}`
  return caminho + (partes.length ? `?${partes.join('&')}` : '')
}

/** Navega dentro do Guia. `gd` na entrada do histórico conta quantas telas há atrás desta. */
export function irAte(href, trocar = false) {
  const gd = window.history.state?.gd || 0
  if (!trocar) guardarAltura()
  window.history[trocar ? 'replaceState' : 'pushState']({ gd: trocar ? gd : gd + 1 }, '', href)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
export const ir = (tela, opcoes) => irAte(link(tela, opcoes))
/** Volta como o navegador: mesma lista, mesmo filtro, mesma altura. Quem chegou por link direto vai para as casas. */
export const voltar = () => { if (window.history.state?.gd) window.history.back(); else irAte(link(), true) }
/** Guarda filtro no endereço sem criar entrada no histórico. */
export const gravarFiltro = (href) => window.history.replaceState(window.history.state, '', href)

/* Sentido da transição: aba para aba funde; abrir uma tela avança; sair dela recua. */
const ORDEM = Object.keys(ABA)
function sentido(de, para, voltou) {
  if (de.tela === para.tela && de.id === para.id) return null
  if (!ehAba(para.tela)) return voltou ? 'volta' : 'frente'
  if (!ehAba(de.tela)) return 'volta'
  return ORDEM.indexOf(para.tela) >= ORDEM.indexOf(de.tela) ? 'direita' : 'esquerda'
}
let emTransicao = Promise.resolve()
/** Resolve quando a troca de tela em curso termina. Folha que abre junto com a tela espera por ela: a tela chega, depois a folha sobe. */
export const telaPronta = () => emTransicao
export const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Re-renderiza quando o endereço muda (o roteador do site avisa por popstate). */
export function useEndereco() {
  const [end, setEnd] = React.useState(lerEndereco)
  const atual = React.useRef(end)
  React.useEffect(() => {
    const mudou = (e) => {
      if (!window.location.pathname.startsWith(BASE)) return
      const novo = lerEndereco()
      const dir = sentido(atual.current, novo, e.isTrusted)
      const altura = (e.isTrusted && window.history.state?.altura) || 0
      const rolar = () => window.scrollTo({ top: altura, behavior: 'instant' })
      atual.current = novo
      if (!dir) { setEnd(novo); return }
      /* O roteador do site manda ao topo no quadro seguinte; a altura guardada entra depois dele. */
      const depois = () => requestAnimationFrame(() => requestAnimationFrame(rolar))
      if (!document.startViewTransition || semMovimento()) { flushSync(() => setEnd(novo)); rolar(); if (altura) depois(); return }
      document.documentElement.dataset.gdSentido = dir
      const t = document.startViewTransition(() => { flushSync(() => setEnd(novo)); rolar() })
      if (altura) t.updateCallbackDone.then(depois, () => {})
      emTransicao = t.finished.catch(() => {}).then(() => { delete document.documentElement.dataset.gdSentido })
    }
    window.addEventListener('popstate', mudou)
    return () => window.removeEventListener('popstate', mudou)
  }, [])
  return end
}

/* ---------- dados ---------- */
const SEM_CASAS = { casas: [] }
/** Casas do Guia: sem `?demo` ainda não há nenhuma (as reais virão do banco). */
export function useDados() {
  const ligada = temDemo()
  const [demo, setDemo] = React.useState(null)
  React.useEffect(() => { if (ligada && !demo) import('../../data/guiaDemo').then((m) => setDemo(m.GUIA_DEMO)) }, [ligada, demo])
  return ligada ? demo : SEM_CASAS
}

/** Lista guardada no aparelho, igual em todas as telas abertas. */
export function guardada(chave) {
  const ouvintes = new Set()
  const ler = () => { try { return JSON.parse(localStorage.getItem(chave)) } catch { return null } }
  let memoria = null // sem armazenamento, vale só nesta visita
  return {
    ler: () => ler() || memoria,
    gravar(n) { memoria = n; try { localStorage.setItem(chave, JSON.stringify(n)) } catch { /* fica na memória */ } ouvintes.forEach((f) => f(n)) },
    useValor() {
      const [v, setV] = React.useState(() => ler() || memoria)
      React.useEffect(() => { ouvintes.add(setV); return () => { ouvintes.delete(setV) } }, [])
      return v
    },
  }
}
const QUERO_IR = guardada('scw-guia-lista')
const CARIMBOS = guardada('scw-guia-demo-carimbos')

/** "Quero ir": casas guardadas neste aparelho, sem conta. */
export function useLista() {
  const lista = QUERO_IR.useValor() || []
  const alternar = React.useCallback((id) => {
    const atual = QUERO_IR.ler() || []
    QUERO_IR.gravar(atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id])
  }, [])
  return [lista, alternar]
}

const DOZE_HORAS = 12 * 3600e3
const visitas = (exemplo) => CARIMBOS.ler() || exemplo.map(({ casa, dias }) => ({ casa, em: Date.now() - dias * 864e5 }))
/** Carimbos da DEMONSTRAÇÃO (só neste aparelho; o carimbo de verdade vai exigir conta e servidor). */
export function useCarimbos(exemplo) {
  CARIMBOS.useValor()
  const feitos = visitas(exemplo)
  return { feitos, casas: [...new Set(feitos.map((c) => c.casa))], ultimo: (id) => feitos.filter((c) => c.casa === id).at(-1)?.em }
}
/** A última visita ainda vale? (um carimbo por casa a cada 12 horas) */
export const valeAte = (em) => (em && Date.now() - em < DOZE_HORAS ? em + DOZE_HORAS : null)
/** Carimba, se a visita anterior já passou das 12 horas. */
export function carimbar(id, exemplo) {
  const v = visitas(exemplo)
  if (!valeAte(v.filter((c) => c.casa === id).at(-1)?.em)) CARIMBOS.gravar([...v, { casa: id, em: Date.now() }])
}
export const zerarCarimbos = () => CARIMBOS.gravar([])
export const dia = (ms) => new Date(ms).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })
export const hora = (ms) => new Date(ms).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

/* ---------- temporada ---------- */
const hojeISO = () => new Date().toLocaleDateString('sv-SE')
export const diaMes = (iso) => iso.slice(5).split('-').reverse().join('/')
/** Só o que ainda dá para pedir: item com prazo vencido sai sozinho; sem item, a temporada acabou. */
export function temporadaViva(t, hoje = hojeISO()) {
  if (!t || hoje < t.de || hoje > t.ate) return null
  const itens = t.itens.filter((i) => !i.ate || i.ate >= hoje)
  return itens.length ? { ...t, itens } : null
}
export const temporadaDeHoje = (temporadas) => temporadas.map((t) => temporadaViva(t)).find(Boolean) || null

/* ---------- distância e texto ---------- */
export const semAcento = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export function distancia(a, b) {
  const r = (g) => (g * Math.PI) / 180
  const d = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(d))
}
export const km = (n) => (n < 1 ? `${Math.max(50, Math.round(n * 20) * 50)} m` : `${n.toFixed(1).replace('.', ',')} km`)
export const rotaNoMapa = (casas) => {
  const p = casas.map((c) => `${c.lat},${c.lng}`)
  const q = new URLSearchParams({ api: 1, destination: p.at(-1) })
  if (p.length > 1) q.set('waypoints', p.slice(0, -1).join('|'))
  return `https://www.google.com/maps/dir/?${q}`
}

/** A ordem de visitar: começa na casa mais ao norte e segue sempre para a mais perto. */
export function emRota(casas) {
  const [primeira, ...faltam] = [...casas].sort((a, b) => b.lat - a.lat)
  if (!primeira) return []
  const rota = [primeira]
  while (faltam.length) rota.push(...faltam.splice(faltam.reduce((m, c, i) => (distancia(rota.at(-1), c) < distancia(rota.at(-1), faltam[m]) ? i : m), 0), 1))
  return rota
}

/** Posição do aparelho, pedida só quando a pessoa toca em "Perto de mim". */
export function usePosicao() {
  const [pos, setPos] = React.useState(null)
  const [falhou, setFalhou] = React.useState(false)
  const pedir = React.useCallback(() => {
    if (!navigator.geolocation) { setFalhou(true); return }
    navigator.geolocation.getCurrentPosition(
      (p) => { setFalhou(false); setPos({ lat: p.coords.latitude, lng: p.coords.longitude }) },
      () => setFalhou(true),
      { timeout: 8000, maximumAge: 300000 },
    )
  }, [])
  return { pos, falhou, pedir }
}

/** Busca: nome, tipo, lugar, o que pedir, ocasião, restrição, ambiente e selo. Cada palavra precisa aparecer. */
const VAZIAS = new Set(['de', 'da', 'do', 'das', 'dos', 'com', 'em', 'e', 'para', 'a', 'o', 'no', 'na'])
export function casaCombina(c, termo, nomeDoSelo = {}) {
  const palavras = semAcento(termo).split(/\s+/).filter((p) => p && !VAZIAS.has(p))
  if (!palavras.length) return true
  const texto = semAcento([c.nome, c.tipo, c.bairro, c.cidade, ...c.pedir.map(([p]) => p), ...c.ocasioes, ...c.restricoes, ...c.ambiente, ...c.selos.map((s) => nomeDoSelo[s])].join(' '))
  return palavras.every((p) => texto.includes(p.length > 4 ? p.replace(/s$/, '') : p))
}

export const porBairro = (casas) => [...casas].sort((a, b) => a.bairro.localeCompare(b.bairro, 'pt') || a.nome.localeCompare(b.nome, 'pt'))
