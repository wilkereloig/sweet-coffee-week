/* Núcleo do Guia: endereço das telas, dados (real × demonstração), lista "Quero ir",
   horário e distância. Sem DOM além do necessário; as telas importam daqui. */
import React from 'react'
import { flushSync } from 'react-dom'
import { irPara } from '../../router'
import { APP } from '../../data/conteudo/guia'

export const BASE = '/guia-da-docura'
const TELAS = ['explorar', 'mapa', 'quero-ir', 'carimbos', 'sobre', 'casa', 'natal']

const temDemo = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo')

/** Lê a tela do endereço: /guia-da-docura[/tela[/id]]?parâmetros. */
export function lerEndereco() {
  const partes = window.location.pathname.slice(BASE.length).split('/').filter(Boolean)
  const tela = TELAS.includes(partes[0]) ? partes[0] : 'inicio'
  return { tela, id: partes[1] || null, q: new URLSearchParams(window.location.search) }
}

/** Endereço de uma tela do Guia, mantendo a demonstração ligada. */
export function link(tela = 'inicio', { id, ...params } = {}) {
  const q = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => { if (v != null && v !== '') q.set(k, v) })
  const partes = [temDemo() && 'demo', q.toString()].filter(Boolean)
  const caminho = tela === 'inicio' ? BASE : `${BASE}/${tela}${id ? `/${id}` : ''}`
  return caminho + (partes.length ? `?${partes.join('&')}` : '')
}

export const ir = (tela, opcoes) => irPara(link(tela, opcoes))

/** Re-renderiza quando o endereço muda (o roteador do site avisa por popstate). */
/* Ordem das telas para a transição saber o sentido: aba para aba desliza para o lado
   da aba; entrar numa casa (ou Natal, Sobre) avança; sair dela volta. */
const ORDEM = { inicio: 0, explorar: 1, mapa: 2, 'quero-ir': 3, carimbos: 4 }
const FUNDA = new Set(['casa', 'natal', 'sobre'])
function sentido(de, para) {
  if (de.tela === para.tela && de.id === para.id) return null
  if (FUNDA.has(para.tela)) return 'frente'
  if (FUNDA.has(de.tela)) return 'volta'
  return (ORDEM[para.tela] ?? 0) >= (ORDEM[de.tela] ?? 0) ? 'direita' : 'esquerda'
}
const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useEndereco() {
  const [end, setEnd] = React.useState(lerEndereco)
  const atual = React.useRef(end)
  React.useEffect(() => {
    const mudou = () => {
      if (!window.location.pathname.startsWith(BASE)) return
      const novo = lerEndereco()
      const dir = sentido(atual.current, novo)
      atual.current = novo
      if (!dir || !document.startViewTransition || semMovimento()) { setEnd(novo); return }
      document.documentElement.dataset.gdSentido = dir
      const t = document.startViewTransition(() => { flushSync(() => setEnd(novo)); window.scrollTo(0, 0) })
      t.finished.finally(() => { delete document.documentElement.dataset.gdSentido })
    }
    window.addEventListener('popstate', mudou)
    return () => window.removeEventListener('popstate', mudou)
  }, [])
  return end
}

/** Casas do Guia: sem `?demo` ainda não há nenhuma (as reais virão do banco). */
export function useDados() {
  const ligada = temDemo()
  const [dados, setDados] = React.useState(ligada ? null : { casas: [], produtos: [], roteiros: [], noticias: [], cartela: null, demo: false })
  React.useEffect(() => {
    if (!ligada) return
    import('../../data/guiaDemo').then((m) => setDados({
      casas: m.CASAS_DEMO, produtos: m.PRODUTOS_DEMO, roteiros: m.ROTEIROS_DEMO, noticias: m.NOTICIAS_DEMO, cartela: m.CARTELA_DEMO, demo: true,
    }))
  }, [ligada])
  return dados
}

const CHAVE_LISTA = 'scw-guia-lista'
const ouvintes = new Set()
const lerLista = () => { try { return JSON.parse(localStorage.getItem(CHAVE_LISTA) || '[]') } catch { return [] } }
/** "Quero ir": guardado no aparelho, igual em todas as telas abertas. */
export function useLista() {
  const [lista, setLista] = React.useState(lerLista)
  React.useEffect(() => { ouvintes.add(setLista); return () => ouvintes.delete(setLista) }, [])
  const alternar = React.useCallback((id) => {
    const atual = lerLista()
    const n = atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]
    try { localStorage.setItem(CHAVE_LISTA, JSON.stringify(n)) } catch { /* sem armazenamento: vale só nesta visita */ }
    ouvintes.forEach((f) => f(n))
  }, [])
  return [lista, alternar]
}

/* ---------- horário ---------- */
const h = (n) => `${n}h`
/** { aberto, texto } para agora: "Aberto · fecha às 20h", "Fechado · abre amanhã às 8h". */
export function situacao(casa, agora = new Date()) {
  const { dias, abre, fecha } = casa.horas || {}
  if (!dias) return null
  const dia = agora.getDay()
  const hora = agora.getHours() + agora.getMinutes() / 60
  const S = APP.status
  if (dias.includes(dia) && hora >= abre && hora < fecha) return { aberto: true, texto: `${S.aberto} · ${S.fechaAs} ${h(fecha)}` }
  if (dias.includes(dia) && hora < abre) return { aberto: false, texto: `${S.fechado} · ${S.abreAs} ${h(abre)}` }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7
    if (dias.includes(d)) {
      const quando = i === 1 ? S.amanha : APP.dias[d]
      return { aberto: false, texto: `${S.fechado} · ${S.abreDia} ${quando} ${S.abreAs.split(' ')[1]} ${h(abre)}` }
    }
  }
  return { aberto: false, texto: S.fechado }
}
export const estaAberta = (c) => !!situacao(c)?.aberto

/* ---------- distância e texto ---------- */
export const semAcento = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
export function distancia(a, b) {
  const r = (g) => (g * Math.PI) / 180
  const d = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(d))
}
export const km = (n) => (n < 1 ? `${Math.round(n * 1000)} m` : `${n.toFixed(1).replace('.', ',')} km`)

/** Posição do aparelho, pedida só quando a pessoa toca em "Perto de mim". */
export function usePosicao() {
  const [pos, setPos] = React.useState(null)
  const [falhou, setFalhou] = React.useState(false)
  const pedir = React.useCallback(() => new Promise((ok) => {
    if (pos) return ok(pos)
    if (!navigator.geolocation) { setFalhou(true); return ok(null) }
    navigator.geolocation.getCurrentPosition(
      (p) => { const v = { lat: p.coords.latitude, lng: p.coords.longitude }; setPos(v); ok(v) },
      () => { setFalhou(true); ok(null) },
      { timeout: 8000, maximumAge: 300000 },
    )
  }), [pos])
  return { pos, falhou, pedir }
}

/** Busca por nome, tipo, bairro, cidade e o que pedir. */
export function casaCombina(c, termo) {
  if (!termo) return true
  const t = semAcento(termo.trim())
  return [c.nome, c.tipo, c.bairro, c.cidade, ...(c.pedir || [])].some((v) => semAcento(v).includes(t))
}

export const saudacao = (d = new Date()) => {
  const hora = d.getHours()
  return hora < 12 ? APP.saudacao.manha : hora < 18 ? APP.saudacao.tarde : APP.saudacao.noite
}
