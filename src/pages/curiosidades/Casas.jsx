/* Ache a sua casa e quem mais participou, na mesma seção (Wilker, 25/12/2026: "planejar melhor a página inteira"): no computador a
   lista abre pelas que têm mais edições, com ouro, prata e cobre, e dá para pôr de A a Z; à direita, o que a casa já criou.
   No celular são duas paradas: a busca com a casa e, embaixo, a lista das que mais participaram (Participaram).
   Endereço: /curiosidades/casas/<casa>. Contas: ./consulta.js. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { ControleFaixa } from '../../components/ControleFaixa'
import { inicialDe } from '../../components/blocos/inicial'
import { instagramDaMarca, logoDaMarca, srcSet } from '../../data/imageLibrary'
import { EDICOES } from '../edicoes/acervo'
import { Botao, Busca, CabecaDeSecao, Estado, Filtros, Setas } from '../../components/pecas'
import { curiosidades as T } from '../../data/conteudo/textos/curiosidades.js'
import { buscar, historiaDaMarca, maisParticiparam, marcasDoFestival } from './consulta'
import { useMandar } from './mandar'

const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const MARCAS = marcasDoFestival()
const MAIS = maisParticiparam(MARCAS, 10)
/* As mesmas marcas, da que tem mais edições para a que tem menos; a posição só aparece nas dez primeiras. */
const POR_EDICOES = maisParticiparam(MARCAS, MARCAS.length).map((m) => MARCAS.find((x) => x.nome === m.nome))
const POSICAO = Object.fromEntries(MAIS.map((m) => [m.nome, m.pos]))
const EDICAO = Object.fromEntries(EDICOES.map((e) => [e.code, e]))
/* A de 2016 não teve tema: a legenda não inventa um. */
const nomeDaEdicao = (code) => (code === EDICOES[0].code ? 'Primeira edição' : EDICAO[code].tema)

const slugDe = (nome) => nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const POR_SLUG = Object.fromEntries(MARCAS.map((m) => [slugDe(m.nome), m]))
export const rotaDaCasa = (m) => `/curiosidades/casas/${slugDe(m.nome)}`
export const casaDaRota = (path) => POR_SLUG[/^\/curiosidades\/casas\/([a-z0-9-]+)/.exec(path)?.[1]] || null
/* A casa que abre a seção. Celular: uma com poucas edições e foto em todas, para o exemplo caber na tela. */
export const casaDeEntrada = (celular) => (celular && MARCAS.find((m) => m.n === 6 && historiaDaMarca(m).every((x) => x.foto))) || POR_EDICOES[0]

const Logo = ({ nome }) => {
  const logo = logoDaMarca(nome)
  return logo
    ? <img className="pp-cur-logo" src={logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
    : <span className="pp-cur-logo scw-inicial" aria-hidden="true">{inicialDe(nome)}</span>
}

/* As fotos têm todas a mesma altura e a largura de cada uma segue a proporção dela: nada é cortado. A proporção das
   primeiras é lida antes de trocar de casa, para a tela não se mexer depois. */
const RAZAO = {}
const SIZES_TRILHO = '(max-width: 900px) 50vw, 44vw'
const ler = (foto) => (!foto || RAZAO[foto.src] ? null : new Promise((ok) => {
  const i = new Image()
  i.onload = () => { RAZAO[foto.src] = i.naturalWidth / i.naturalHeight; ok() }
  i.onerror = ok
  i.sizes = SIZES_TRILHO; i.srcset = srcSet(foto.src) || ''; i.src = foto.src
}))
const razaoDe = (x) => (x.foto ? RAZAO[x.foto.src] || 1.5 : 0.8)

function Combo({ x, ir, leu }) {
  const e = EDICAO[x.code]
  return (
    <a href={`/edicoes/${x.code}`} onClick={ir(`/edicoes/${x.code}`)}>
      <span className="pp-cur-combo__foto" data-tema={!x.foto || undefined}>
        {x.foto
          ? <img src={x.foto.src} srcSet={srcSet(x.foto.src)} sizes={SIZES_TRILHO} alt={x.foto.alt || ''} loading="lazy" decoding="async" onLoad={(ev) => { const r = ev.currentTarget.naturalWidth / ev.currentTarget.naturalHeight; if (r && RAZAO[x.foto.src] !== r) { RAZAO[x.foto.src] = r; leu() } }} />
          : <img src={e.marca.logo} alt="" loading="lazy" decoding="async" />}
      </span>
      <span className="pp-cur-combo__nome"><b>{nomeDaEdicao(x.code)}</b><small>{e.ano}{x.foto && e.ilustrativa ? T.casas.ilustrativa : ''}</small></span>
    </a>
  )
}

function Trilho({ itens, ir, resto }) {
  const lista = React.useRef(null)
  const [, leu] = React.useReducer((v) => v + 1, 0)
  const [onde, setOnde] = React.useState({ atual: 0, paradas: [0], fotos: [0] })
  /* Uma parada = a primeira foto que ainda não coube inteira passa a ser a da esquerda. A conta mostrada é a das fotos,
     para bater com "Participou de 15 edições". */
  React.useEffect(() => {
    const el = lista.current
    const medir = () => {
      const fim = el.scrollWidth - el.clientWidth
      const x = [...el.children].map((li) => li.offsetLeft - el.children[0].offsetLeft)
      const largura = el.clientWidth - parseFloat(getComputedStyle(el).paddingRight || 0)
      /* A legenda só aparece na foto que está inteira: a cortada fica sem, e o comando ocupa a mesma linha. */
      ;[...el.children].forEach((li, i) => li.toggleAttribute('data-cortada', x[i] - el.scrollLeft < -6 || x[i] + li.offsetWidth - el.scrollLeft > largura + 6))
      const paradas = [0]
      const fotos = [0]
      while (paradas.at(-1) < fim - 4) {
        const de = paradas.at(-1)
        const prox = [...el.children].findIndex((li, i) => x[i] > de + 4 && x[i] + li.offsetWidth > de + largura + 4)
        paradas.push(prox < 0 ? fim : Math.min(fim, x[prox]))
        fotos.push(prox < 0 || x[prox] >= fim - 4 ? itens.length - 1 : prox)
      }
      let atual = 0
      paradas.forEach((p, i) => { if (Math.abs(p - el.scrollLeft) < Math.abs(paradas[atual] - el.scrollLeft)) atual = i })
      setOnde((v) => (v.atual === atual && String(v.paradas) === String(paradas) ? v : { atual, paradas, fotos }))
    }
    medir()
    const o = new ResizeObserver(medir); o.observe(el); [...el.children].forEach((li) => o.observe(li))
    el.addEventListener('scroll', medir, { passive: true })
    return () => { o.disconnect(); el.removeEventListener('scroll', medir) }
  }, [itens])
  return (
    <div className="pp-cur-trilho">
      <ul ref={lista} tabIndex={-1}>{itens.map((x) => <li key={x.code} style={{ '--r': razaoDe(x) }}><Combo x={x} ir={ir} leu={leu} /></li>)}{resto}</ul>
      {onde.paradas.length > 1 && <div className="pp-cur-trilho__comando"><Setas atual={onde.fotos[onde.atual]} total={itens.length} aoIr={(i) => lista.current.scrollTo({ left: onde.paradas[onde.atual + (i > onde.fotos[onde.atual] ? 1 : -1)], behavior: calmo() ? 'auto' : 'smooth' })} /></div>}
    </div>
  )
}

/* Celular: fileiras de duas fotos inteiras e da mesma altura; se sobra uma, é a mais nova, que abre maior. */
const emPares = (itens) => { const s = []; let i = 0; if (itens.length % 2) { s.push([itens[0]]); i = 1 } for (; i < itens.length; i += 2) s.push(itens.slice(i, i + 2)); return s }
function Pares({ itens, ir }) {
  const [, leu] = React.useReducer((v) => v + 1, 0)
  return (
    <div className="pp-cur-pares">
      {emPares(itens).map((f) => <ul key={f[0].code}>{f.map((x) => <li key={x.code} style={{ '--r': razaoDe(x) }}><Combo x={x} ir={ir} leu={leu} /></li>)}</ul>)}
    </div>
  )
}

/* Metade das casas tem uma ou duas edições. Para a tela não ficar com um buraco à direita das fotos:
     lado    uma foto em pé ocupa a altura toda e o nome da casa vai para o lado dela
     logo    as fotos não chegam até o fim: a logo da casa, grande, fecha a fileira
     justo   sobra pouco: o cabeçalho acompanha a largura das fotos e tudo termina na mesma linha
     trilho  as fotos passam da borda e a fileira anda */
function useModo(itens, celular) {
  const ref = React.useRef(null)
  const soma = itens.reduce((n, x) => n + razaoDe(x), 0)
  const [modo, setModo] = React.useState(soma <= 1.05 ? 'lado' : 'trilho')
  const [largura, setLargura] = React.useState(0)
  React.useLayoutEffect(() => {
    if (celular) return undefined
    const el = ref.current
    const medir = () => {
      if (soma <= 1.05) { setModo('lado'); return }
      const t = el.querySelector('.pp-cur-trilho')
      const altura = t.clientHeight - parseFloat(getComputedStyle(t).getPropertyValue('--pe'))
      const fotos = soma * altura + (itens.length - 1) * parseFloat(getComputedStyle(t.firstElementChild).columnGap)
      const sobra = el.clientWidth - fotos
      setLargura(fotos)
      setModo(sobra > Math.max(190, el.clientWidth * .18) ? 'logo' : sobra > 0 ? 'justo' : 'trilho')
    }
    medir()
    const o = new ResizeObserver(medir); o.observe(el)
    return () => o.disconnect()
  }, [itens, celular, soma])
  return [ref, celular ? undefined : modo, { '--r': soma, '--fotos': `${Math.floor(largura)}px` }]
}

function Ficha({ marca, itens, ir, celular }) {
  const [copiou, enviar] = useMandar()
  const [ref, modo, medidas] = useModo(itens, celular)
  const C = T.casas
  const ig = instagramDaMarca(marca.nome)
  return (
    <div ref={ref} className="pp-cur-ficha" data-modo={modo} style={medidas}>
      <header>
        <Logo nome={marca.nome} />
        <div className="pp-cur-ficha__nome">
          <h3 tabIndex={-1}>{marca.nome}</h3>
          <p>{C.ficha(marca.n)}{ig && <a className="scw-ig" href={ig.href} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" tamanho={18} />{ig.arroba}</a>}</p>
        </div>
        <Botao icone={copiou ? 'feito' : 'compartilhar'} tamanho="faixa" tom="amarelo" className="pp-cur-ficha__bt" onClick={() => enviar(C.mensagem(marca.nome), rotaDaCasa(marca))}>{copiou ? C.copiado : C.botao.texto}</Botao>
        <span className="scw-sr" role="status">{copiou && C.copiado}</span>
      </header>
      {celular ? <Pares itens={itens} ir={ir} /> : <Trilho itens={itens} ir={ir} resto={modo === 'logo' && <li className="pp-cur-trilho__logo" aria-hidden="true"><Logo nome={marca.nome} /></li>} />}
    </div>
  )
}

export function Casas({ marca, escolher, ir, celular }) {
  const C = T.casas
  const [termo, setTermo] = React.useState('')
  const [aberta, setAberta] = React.useState(false) // só no celular a lista abre e fecha
  const [vista, setVista] = React.useState(null)
  const [ordem, setOrdem] = React.useState(celular ? 'az' : 'mais')
  const achadas = React.useMemo(() => buscar(ordem === 'mais' && !celular ? POR_EDICOES : MARCAS, termo), [termo, ordem, celular])
  const lista = React.useRef(null)
  const caixa = React.useRef(null)
  const primeira = React.useRef(marca)
  const lado = React.useRef(null)
  /* A casa nova só entra quando as primeiras fotos já têm tamanho (ou depois de 900 ms). */
  React.useEffect(() => {
    let vale = true
    const itens = historiaDaMarca(marca)
    const mostra = () => { if (vale) setVista({ marca, itens }) }
    const espera = Promise.all((celular ? itens : itens.slice(0, 4)).map((x) => ler(x.foto)))
    Promise.race([espera, new Promise((ok) => setTimeout(ok, 900))]).then(mostra)
    return () => { vale = false }
  }, [marca, celular])
  /* Celular: a lista fecha e o foco vai ao nome da casa, quando ela entra. */
  const focar = React.useRef(false)
  React.useEffect(() => { if (focar.current) { focar.current = false; lado.current.querySelector('h3')?.focus({ preventScroll: true }) } }, [vista])
  /* A escolhida fica à vista na lista; busca nova começa do começo. */
  React.useEffect(() => {
    const el = lista.current
    if (!el) return
    const li = [...el.children].find((x) => x.dataset.nome === marca.nome)
    if (celular) { el.parentElement.scrollTop = termo || !li ? 0 : li.offsetTop - 70; return }
    el.scrollTo({ left: termo && !li ? 0 : (li?.offsetLeft ?? 0) - (el.children[0]?.offsetLeft ?? 0), behavior: 'instant' })
  }, [termo, marca, celular, aberta, ordem])
  React.useEffect(() => {
    if (!aberta) return undefined
    /* No Safari, tocar num botão manda o foco ao <main>: isso não é sair da busca. */
    const fora = (e) => { if (e.target.tagName !== 'MAIN' && !caixa.current.contains(e.target)) setAberta(false) }
    const tecla = (e) => { if (e.key === 'Escape') setAberta(false) }
    document.addEventListener('pointerdown', fora); document.addEventListener('focusin', fora); document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('pointerdown', fora); document.removeEventListener('focusin', fora); document.removeEventListener('keydown', tecla) }
  }, [aberta])
  const pega = (m) => {
    escolher(m)
    if (!celular) return
    setAberta(false); setTermo('')
    focar.current = true
  }
  const limpar = () => { setTermo(''); caixa.current.querySelector('input').focus() }
  const vazio = achadas.length === 0
  /* Teclado: a lista é uma parada só do Tab; dentro dela, as setas andam de casa em casa. */
  const entrada = achadas.includes(marca) ? marca : achadas[0]
  const setas = (e) => {
    const botoes = [...lista.current.querySelectorAll('button')]
    const n = botoes.indexOf(document.activeElement)
    const vai = { ArrowDown: n + 1, ArrowRight: n + 1, ArrowUp: n - 1, ArrowLeft: n - 1, Home: 0, End: botoes.length - 1 }[e.key]
    if (n < 0 || vai === undefined) return
    e.preventDefault()
    botoes[Math.max(0, Math.min(botoes.length - 1, vai))].focus()
  }
  return (
    <section id={C.ancora} className="pp-tela pp-cur-casas" data-tela="" data-fundo="creme" aria-labelledby="pp-cur-casas-tit">
      <div className="pp-cur-casas__corpo" data-mo-fora>
        <div className="pp-cur-casas__escolha">
          <CabecaDeSecao id="pp-cur-casas-tit" tamanho="meia" titulo={C.titulo} />
          <div ref={caixa} className="pp-cur-busca" data-aberta={aberta || undefined}>
            <div className="pp-cur-busca__campo" data-cheia={termo ? '' : undefined}>
              <Busca id="pp-cur-busca" rotulo={C.busca.rotulo} placeholder={C.busca.dica} value={termo} onFocus={() => setAberta(true)} onChange={(e) => { setTermo(e.target.value); setAberta(true) }} aoBuscar={() => { if (termo && achadas[0]) pega(achadas[0]) }} />
              {termo && <button type="button" className="pp-cur-busca__limpa" aria-label={C.busca.limpar} onClick={limpar}><IconeSCW nome="fechar" tamanho={20} /></button>}
              <span className="pp-cur-busca__conta" aria-live="polite">{C.lista.contagem(achadas.length)}</span>
            </div>
            {!celular && <Filtros className="pp-cur-busca__ordem" rotulo={C.ordem.rotulo} itens={C.ordem.itens} atual={ordem} aoTrocar={setOrdem} controla="pp-cur-lista" />}
            <div id="pp-cur-lista" className="pp-cur-busca__painel">
              {vazio
                ? <Estado lugar="bloco" nivel={3} titulo={C.vazio.titulo} frase={C.vazio.texto} acoes={[{ rotulo: C.vazio.link.texto, href: C.vazio.link.para, icone: 'loja', destino: 'participar' }]} link={{ rotulo: C.busca.limpar, aoClicar: limpar }} />
                : <ul ref={lista} className={`${celular ? '' : 'scw-faixa '}pp-cur-busca__lista`} onKeyDown={setas}>
                  {achadas.map((m) => <li key={m.nome} data-nome={m.nome}><button type="button" tabIndex={m === entrada ? 0 : -1} aria-pressed={m.nome === marca.nome} onClick={() => pega(m)}>{!celular && ordem === 'mais' && <b className={`pp-cur-pos is-lugar-${POSICAO[m.nome] || 0}`}>{POSICAO[m.nome] && `${POSICAO[m.nome]}º`}</b>}<Logo nome={m.nome} /><span>{m.nome}{!celular && <small>{C.lista.valor(m.n)}</small>}</span></button></li>)}
                </ul>}
              {!celular && !vazio && <ControleFaixa key={termo} alvo={lista} nome="casas" />}
            </div>
          </div>
          {!celular && <a className="pp-link pp-cur-casas__quero" href={C.chamada.para} onClick={ir(C.chamada.para)}>{C.chamada.texto}</a>}
        </div>
        <div ref={lado} className="pp-cur-casas__lado">{vista && <Ficha key={vista.marca.nome} marca={vista.marca} itens={vista.itens} ir={ir} celular={celular} />}</div>
        <span className="scw-sr" role="status">{vista && vista.marca !== primeira.current ? `${vista.marca.nome}. ${C.ficha(vista.marca.n)}` : ''}</span>
      </div>
    </section>
  )
}

/* Celular: as que mais participaram, numa lista só. */
export function Participaram({ abrir, ir }) {
  return (
    <section id="participaram" className="pp-tela pp-cur-mais" data-tela="" data-fundo="bege" aria-labelledby="pp-cur-mais-tit">
      <CabecaDeSecao id="pp-cur-mais-tit" titulo={T.participaram.titulo} />
      <ol className="pp-cur-mais__lista">
        {MAIS.map((m) => (
          <li key={m.nome}>
            <a href={rotaDaCasa(m)} onClick={(e) => { e.preventDefault(); abrir(POR_SLUG[slugDe(m.nome)]) }}>
              <b className={`pp-cur-pos is-lugar-${m.pos}`} aria-label={`${m.pos}º lugar`}>{m.pos}º</b><Logo nome={m.nome} />
              <span>{m.nome}<small>{T.casas.lista.valor(m.n)}</small></span>
            </a>
          </li>
        ))}
      </ol>
      <a className="pp-link" href={T.casas.chamada.para} onClick={ir(T.casas.chamada.para)}>{T.casas.chamada.texto}</a>
    </section>
  )
}
