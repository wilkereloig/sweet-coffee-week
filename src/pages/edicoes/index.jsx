/*
 * EDIÇÕES (`/edicoes`, laranja) — uma página só, contínua (Wilker, 22/12/2026):
 * abertura → as 17 edições, da estreia à mais recente → convite. Cada edição é
 * UMA tela, com tudo dela em abas (24/12/2026). A régua dos anos fica na base e
 * troca de edição sem sair do que se está vendo: quem olha o pódio de um ano e
 * toca em outro cai no pódio do outro.
 *
 * Celular (24/12/2026): a abertura mostra as 17 e, embaixo dela, UMA edição aberta,
 * lida de cima a baixo (EdicaoLida); tocar em outra, na abertura, na régua ou no fim
 * da página, troca a que está aberta. Sem link, abre a mais recente.
 *
 *   Telas.jsx (abertura, edição, edição lida no celular e fecho) · secoes/Regua.jsx
 *
 * `/edicoes/<código>` não é outra página: é o endereço daquele ponto da linha, e
 * `?aba=` o da aba (./abas.js). Abrir o link já chega lá, e o endereço acompanha
 * a rolagem e a troca de aba (sem nova entrada no histórico), para o voltar do
 * navegador reabrir onde se estava.
 *
 * Aqui se lê a posição (`--p` da régua, edição atual) e se apresenta cada edição
 * quando ela entra na tela: a foto cresce no tempo (~900 ms).
 *
 * Dados: ./acervo.js; texto: src/data/conteudo/edicoes.js. scw-edicoes.css:
 * galeria e foto ampliada; scw-edicoes-linha.css: abertura, cores e régua;
 * telas/edicoes.css: a tela da edição e o encaixe de tudo na janela;
 * telas/edicoes-celular.css: o celular.
 */
import React from 'react'
import { flushSync } from 'react-dom'
import '../../styles/scw-edicoes.css'
import '../../styles/scw-edicoes-linha.css'
import '../../styles/telas/edicoes.css'
import '../../styles/telas/edicoes-celular.css'
import { semEncaixe } from '../../hooks/semEncaixe'
import { useReservaDaBase } from '../../hooks/useReservaDaBase'
import { applyPageMeta } from '../../lib/pageMeta'
import { guardarAltura } from '../../router'
import { EDICOES, detalhe } from './acervo'
import { PADRAO, abasDe, destinoDe, enderecoDe } from './abas'
import { Abertura, Edicao, EdicaoLida, Fecho } from './Telas'
import { Regua } from './secoes/Regua'
import { Troca } from './secoes/Troca'
import { useCelular } from './useCelular'

const SOME = 280            // ms da troca suave num salto longo
const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function EdicoesPage({ path = '/edicoes', navigate }) {
  const pedido = destinoDe(path, location.search, location.hash)
  const alvo = pedido.code
  const celular = useCelular()
  const [aberta, setAberta] = React.useState(alvo || EDICOES[EDICOES.length - 1].code) // celular: a edição na página
  const [atual, setAtual] = React.useState(alvo)
  const [abas, setAbas] = React.useState(() => (pedido.aba ? { [alvo]: pedido.aba } : {})) // { código: aba aberta }
  /* Categoria do pódio que a pessoa escolheu: vale para todas as edições. */
  const [categoria, setCategoria] = React.useState(null)
  const aqui = React.useRef(null)
  aqui.current = { atual, abas, celular, aberta }
  const raiz = React.useRef(null)
  const regua = React.useRef(null)
  const acompanhar = React.useRef(null)
  useReservaDaBase(regua)

  /* Leva até uma edição: perto, desliza; longe, a página apaga e acende lá. No
     celular, abre antes a edição pedida; `aba` leva ao capítulo daquele assunto. */
  const salto = React.useRef(0)
  const largarSalto = React.useCallback(() => { clearTimeout(salto.current); if (raiz.current) delete raiz.current.dataset.saltando }, [])
  React.useEffect(() => largarSalto, [largarSalto])
  const levar = React.useCallback((code, jeito = 'suave', aba) => {
    largarSalto() // dois toques seguidos: vale o último
    const { celular: lida, aberta: naPagina } = aqui.current
    const achar = () => document.getElementById(`ed-${code}`)
    const ponto = () => (lida && aba && aba !== PADRAO && document.getElementById(`painel-${aba}-${code}`)) || achar()
    const topo = () => Math.round(ponto().getBoundingClientRect().top + window.scrollY)
    const focar = () => achar().querySelector('h2').focus({ preventScroll: true })
    semEncaixe()
    const pular = () => {
      semEncaixe()
      if (lida) flushSync(() => setAberta(code))
      if (!achar()) return
      window.scrollTo({ top: topo(), behavior: 'instant' })
      focar()
    }
    if (jeito === 'direto' || semMovimento()) return pular()
    if (!(lida && naPagina !== code) && Math.abs(topo() - window.scrollY) < innerHeight * 2.5) { window.scrollTo({ top: topo(), behavior: 'smooth' }); focar(); return }
    raiz.current.dataset.saltando = ''
    salto.current = setTimeout(() => { pular(); requestAnimationFrame(largarSalto) }, SOME)
  }, [largarSalto])
  /* Trocar de edição mantém o assunto: a aba aberta vai junto, se a outra tiver. */
  const ir = React.useCallback((code, mesmoAssunto) => (e) => {
    e.preventDefault()
    const { atual: de, abas: abertas, celular: lida } = aqui.current
    /* No celular, as setas da barra caem no capítulo que se estava lendo. */
    const partes = lida && mesmoAssunto ? [...raiz.current.querySelectorAll('[id^="painel-"]')].filter((p) => p.getBoundingClientRect().top <= innerHeight * 0.45) : []
    const assunto = partes.at(-1)?.id.split('-')[1]
    const aba = (de && abertas[de]) || PADRAO
    const la = abasDe(detalhe(code)).includes(aba) ? aba : PADRAO
    if (de && de !== code) setAbas((v) => ({ ...v, [code]: la }))
    /* Clicar numa edição entra no histórico (o Voltar desfaz); rolar, não. */
    if (destinoDe(location.pathname).code !== code) {
      guardarAltura()
      history.pushState(null, '', enderecoDe(code, de ? la : abertas[code], location.search))
      applyPageMeta(`/edicoes/${code}`)
    }
    levar(code, 'suave', assunto)
  }, [levar])

  const trocar = React.useCallback((code, aba) => {
    setAbas((v) => ({ ...v, [code]: aba }))
    history.replaceState(history.state, '', enderecoDe(code, aba, location.search))
  }, [])

  /* Endereço que muda com a página aberta: `?aba=` ou âncora antiga. */
  React.useEffect(() => {
    const ler = () => {
      const { code, aba } = destinoDe(location.pathname, location.search, location.hash)
      if (!code || !aba) return
      setAbas((v) => (v[code] === aba ? v : { ...v, [code]: aba }))
      if (location.hash) requestAnimationFrame(() => levar(code, 'direto', aba))
    }
    /* O Voltar do navegador reabre a edição daquele endereço. */
    const voltar = () => { const { code } = destinoDe(location.pathname); if (code && aqui.current.celular) setAberta(code) }
    ler()
    addEventListener('hashchange', ler)
    addEventListener('popstate', voltar)
    return () => { removeEventListener('hashchange', ler); removeEventListener('popstate', voltar) }
  }, [path, levar])

  /* Chegou por link: duas voltas de quadro, porque o roteador ainda rola ao
     topo; e de novo quando as fontes assentam, se ninguém rolou. */
  React.useEffect(() => {
    if (!alvo) return undefined
    /* Voltar ou recarregar, no celular: o roteador devolve a altura da leitura. */
    if (aqui.current.celular && history.state?.altura > 0) { setAberta(alvo); return undefined }
    const pedida = destinoDe(location.pathname, location.search, location.hash).aba
    let vivo = true
    let y = null
    requestAnimationFrame(() => requestAnimationFrame(() => { if (vivo) { levar(alvo, 'direto', pedida); y = window.scrollY } }))
    document.fonts?.ready.then(() => setTimeout(() => { if (vivo && y != null && Math.abs(window.scrollY - y) < 4) levar(alvo, 'direto', pedida) }, 60))
    return () => { vivo = false }
  }, [alvo, levar]) // eslint-disable-line react-hooks/exhaustive-deps

  React.useLayoutEffect(() => {
    /* No toque, o encaixe do navegador se prende ao rodapé enquanto a página ainda
       carrega e a deixaria aberta no fim: sem link de edição, começa na abertura. */
    if (!alvo) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (document.activeElement.closest('.ed-edicao')) document.getElementById('pp-edicoes-t').focus({ preventScroll: true })
    }
    let quadro = 0
    let relogio = 0
    let ultimo
    const andar = () => {
      quadro = 0
      const vh = innerHeight
      const artigos = [...raiz.current.querySelectorAll('.ed-edicao')] // no celular, só a aberta
      const caixas = artigos.map((a) => a.getBoundingClientRect())
      let n = -1
      caixas.forEach((c, i) => { if (c.top <= vh * 0.45) n = i })
      const i = n < 0 ? 0 : EDICOES.findIndex((e) => e.code === artigos[n].dataset.edicao)
      /* A régua fica fora na abertura: o álbum já é a escolha da edição. */
      regua.current.toggleAttribute('data-fora', n < 0)
      regua.current.toggleAttribute('inert', n < 0)
      /* A barra enche junto com a rolagem. Computador: parada numa edição, chega ao objeto dela; celular: anda
         enquanto se lê a edição aberta. */
      const lidas = caixas.map((c) => Math.min(1, Math.max(0, -c.top / c.height)))
      const p = artigos.length === 1 ? i + Math.max(0.12, Math.min(1, (vh * 0.45 - caixas[0].top) / caixas[0].height)) : lidas.reduce((s, x) => s + x, 0.5)
      regua.current.style.setProperty('--p', Math.min(EDICOES.length, p).toFixed(3))
      const code = n < 0 ? null : EDICOES[i].code
      if (code === ultimo) return
      ultimo = code
      setAtual(code)
      if (code && !aqui.current.celular) setAberta(code) // girar o tablet mantém a edição
      clearTimeout(relogio)
      relogio = setTimeout(() => {
        const rota = code ? `/edicoes/${code}` : '/edicoes'
        const novo = enderecoDe(code, aqui.current.celular ? null : aqui.current.abas[code], location.search)
        if (!location.pathname.startsWith('/edicoes') || location.pathname + location.search === novo) return
        history.replaceState(history.state, '', novo)
        applyPageMeta(rota)
      }, 300)
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(andar) }
    acompanhar.current = pedir
    const obs = new ResizeObserver(pedir)
    obs.observe(raiz.current)
    addEventListener('scroll', pedir, { passive: true })
    /* O endereço só começa a acompanhar depois da primeira rolagem: na carga,
       quem manda é o link por onde a pessoa chegou. */
    ultimo = alvo
    andar()
    clearTimeout(relogio)
    return () => { obs.disconnect(); removeEventListener('scroll', pedir); cancelAnimationFrame(quadro); clearTimeout(relogio) }
  }, [])

  /* No celular, duas edições da mesma altura trocam sem rolar nem mudar a página de
     tamanho: sem este aviso, a barra ficava na anterior e a seta não andava mais. */
  React.useEffect(() => { acompanhar.current?.() }, [aberta])

  /* A edição nasce fechada só quando há movimento; aberta uma vez, fica aberta. */
  React.useLayoutEffect(() => {
    if (celular || semMovimento() || !window.IntersectionObserver) return undefined
    const pagina = raiz.current
    pagina.dataset.portas = 'fechadas'
    const o = new IntersectionObserver((vistas) => vistas.forEach((v) => {
      if (!v.isIntersecting) return
      v.target.classList.add('is-aberta')
      o.unobserve(v.target)
    }), { threshold: 0.3 })
    pagina.querySelectorAll('.ed-porta').forEach((p) => o.observe(p))
    return () => { o.disconnect(); delete pagina.dataset.portas }
  }, [celular])

  /* Girou o aparelho: a página troca de montagem e continua na mesma edição. */
  const montada = React.useRef(celular)
  React.useLayoutEffect(() => {
    if (montada.current === celular) return undefined
    montada.current = celular
    const { atual: code } = aqui.current
    if (!code) return undefined
    const q = requestAnimationFrame(() => levar(code, 'direto'))
    return () => cancelAnimationFrame(q)
  }, [celular, levar])

  const aoTopo = React.useCallback((e) => {
    e.preventDefault()
    largarSalto()
    semEncaixe()
    raiz.current.querySelector('h1').focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: semMovimento() ? 'instant' : 'smooth' })
  }, [largarSalto])

  return (
    <div ref={raiz} className="scw-pg scw-pg--edicoes pp-edicoes" data-leitura="">
      <Abertura ir={ir} celular={celular} />
      {celular ? <EdicaoLida key={aberta} code={aberta} ir={ir} aoTopo={aoTopo} navigate={navigate} />
        : EDICOES.map((e) => <Edicao key={e.code} code={e.code} aba={abas[e.code]} trocar={trocar} categoria={categoria} escolherCategoria={setCategoria} navigate={navigate} />)}
      <Fecho navigate={navigate} />
      {celular ? <Troca ref={regua} atual={atual} ir={ir} /> : <Regua ref={regua} atual={atual} ir={ir} />}
    </div>
  )
}

export default EdicoesPage
