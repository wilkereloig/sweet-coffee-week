/* CURIOSIDADES. Texto: data/conteudo/textos/curiosidades.js. CSS: styles/paginas/curiosidades.css (prefixo pp-cur-).
     /curiosidades                       cartas · a 1ª pergunta do teste · ache a sua casa · quem mais participou
     /curiosidades/casas/caroli-douces   a mesma página, na história daquela casa (é o endereço que se compartilha)
     /curiosidades/teste                 dez perguntas e a nota
   As contas saem de src/pages/curiosidades/consulta.js, sem mudança. */
import React from 'react'
import '../../styles/paginas/curiosidades.css'
import { FotoAcervo } from '../../components/FotoAcervo'
import { GaleriaCard, useGalerias } from '../../components/GaleriaCard'
import IconeSCW from '../../components/IconeSCW'
import { ControleFaixa } from '../../components/ControleFaixa'
import { useMidia } from '../../components/blocos/useMidia'
import { inicialDe } from '../../components/blocos/inicial'
import { irParaTela } from '../../hooks/useTelas'
import { SIZES, fotosDaMarca, fotosCuriosidades, instagramDaMarca, logoDaMarca, srcSet } from '../../data/imageLibrary'
import { editionMark } from '../../data/editionAssets'
import { EDICOES } from '../edicoes/acervo'
import { buscar, historiaDaMarca, maisParticiparam, marcasDoFestival, momentoDaRota, teste } from './consulta'
import { CenaDesenhada } from '../../components/blocos/CenaDesenhada'
import { Botao, Busca, CabecaDeSecao, Estado, Setas } from '../../components/pecas'
import { curiosidades as T } from '../../data/conteudo/textos/curiosidades.js'

const CELULAR = '(max-width: 900px)'
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const MARCAS = marcasDoFestival()
const PERGUNTAS = teste(MARCAS)
const MAIS = maisParticiparam(MARCAS, 10)
const EDICAO = Object.fromEntries(EDICOES.map((e) => [e.code, e]))
/* A de 2016 não teve tema: a legenda não inventa um. */
const nomeDaEdicao = (code) => (code === EDICOES[0].code ? 'Primeira edição' : EDICAO[code].tema)

const slugDe = (nome) => nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const POR_SLUG = Object.fromEntries(MARCAS.map((m) => [slugDe(m.nome), m]))
const rotaDaCasa = (m) => `/curiosidades/casas/${slugDe(m.nome)}`
const casaDaRota = (path) => POR_SLUG[/^\/curiosidades\/casas\/([a-z0-9-]+)/.exec(path)?.[1]] || null

const enderecoDe = (rota) => location.origin + rota
/* Compartilhar pelo aparelho; sem isso, copia texto e link. Devolve 'copiado' quando copiou. */
async function mandar(texto, rota) {
  const url = enderecoDe(rota)
  if (navigator.share) {
    try { await navigator.share({ title: 'Sweet & Coffee Week', text: texto, url }); return 'mandado' } catch (e) { if (e.name === 'AbortError') return null }
  }
  const tudo = `${texto} ${url}`
  try { await navigator.clipboard.writeText(tudo) } catch {
    const t = Object.assign(document.createElement('textarea'), { value: tudo })
    t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); document.execCommand('copy'); t.remove()
  }
  return 'copiado'
}
function useMandar() {
  const [copiou, setCopiou] = React.useState(false)
  React.useEffect(() => { if (!copiou) return undefined; const t = setTimeout(() => setCopiou(false), 6000); return () => clearTimeout(t) }, [copiou])
  return [copiou, async (texto, rota) => { setCopiou(false); if (await mandar(texto, rota) === 'copiado') setCopiou(true) }]
}

const irAte = (id) => { const s = document.getElementById(id); if (!s) return; irParaTela(s); const t = s.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }) } }
const rolarPara = (id) => (e) => { e.preventDefault(); irAte(id) }

const Logo = ({ nome }) => {
  const logo = logoDaMarca(nome)
  return logo
    ? <img className="pp-cur-logo" src={logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
    : <span className="pp-cur-logo scw-inicial" aria-hidden="true">{inicialDe(nome)}</span>
}

/* --------------------------------------------------------------- 1 · as cartas ---
   Computador: quatro por vez, viram. Celular: já abertas, quatro no começo e oito no fim. */
const CAPAS = fotosCuriosidades('cartas')
const MAIS_CARTAS = fotosCuriosidades('maisCartas')
const fotosDaCarta = (code) => [CAPAS[code], ...MAIS_CARTAS[code]].map((f) => ({ ...f, alt: '' }))
/* Tocar na foto faz o mesmo que o botão do card; na barrinha, não. */
const naFoto = (faz) => (e) => { if (!e.target.closest('.scw-gcard__barra, button, a')) faz() }
const linkDaCarta = (c) => c.link || T.cartas.link(EDICAO[c.edicao])

function Carta({ c, i, ir, vez }) {
  const [virada, setVirada] = React.useState(false)
  const frente = React.useRef(null)
  const verso = React.useRef(null)
  const mexeu = React.useRef(false)
  const id = `pp-cur-carta-${i}`
  const virar = (v) => { mexeu.current = true; setVirada(v) }
  React.useEffect(() => {
    if (!mexeu.current) return undefined
    /* A face só aceita foco depois de aparecer, no meio do giro. */
    const t = setTimeout(() => (virada ? verso : frente).current?.focus({ preventScroll: true }), 240)
    return () => clearTimeout(t)
  }, [virada])
  return (
    <li className="pp-cur-carta" data-virada={virada || undefined}>
      <div className="pp-cur-carta__frente" inert={virada ? '' : undefined} onClick={naFoto(() => virar(true))}>
        <GaleriaCard pe fotos={fotosDaCarta(c.edicao)} vez={vez} nome={T.cartas.leitor.fotos(EDICAO[c.edicao].ano)} prioridade={i < 4} />
        <button ref={frente} type="button" className="pp-cur-carta__pergunta" aria-expanded={virada} aria-controls={id} aria-label={T.cartas.leitor.virar(c.pergunta)} onClick={() => virar(true)}><b>{c.pergunta}</b><IconeSCW nome="virar" tamanho={30} cor="#3D1308" cor2="#F10767" /></button>
      </div>
      <div id={id} className="pp-cur-carta__verso" data-curta={c.titulo.length < 15 || undefined} inert={virada ? undefined : ''} onClick={(e) => { if (!e.target.closest('a')) virar(false) }}>
        <p className="pp-cur-carta__repete">{c.pergunta}</p>
        <div>
          <h2 ref={verso} tabIndex={-1}>{c.titulo}</h2>
          <p>{c.texto}</p>
        </div>
        <div className="pp-cur-carta__pe">
          <a className="pp-link" href={`/edicoes/${c.edicao}`} onClick={ir(`/edicoes/${c.edicao}`)}>{linkDaCarta(c)}</a>
          <button type="button" aria-label={T.cartas.leitor.voltar}><IconeSCW nome="virar" tamanho={30} cor="currentColor" cor2="var(--detalhe)" /></button>
        </div>
      </div>
    </li>
  )
}

/* Uma parada do celular = um grupo. História sozinha no grupo abre com a foto larga; em dupla, foto ao lado.
   Celular baixo (iPhone SE): duas não cabem, então é uma por parada. */
function Lidas({ grupos: emGrupos, itens, ir, nivel: H, prioridade }) {
  const gal = useGalerias(itens.length)
  const baixo = useMidia('(max-height: 600px)')
  const grupos = baixo ? itens.map(() => 1) : emGrupos
  let de = 0
  return <div {...gal.grade} className="pp-cur-grupos">{grupos.map((n, g) => {
    const antes = de
    const grupo = itens.slice(de, de += n)
    return (
      <ul key={grupo[0].edicao} className="pp-cur-lidas" data-parada={g || (baixo && prioridade) ? '' : undefined}>
        {grupo.map((c, k) => (
          <li key={c.edicao} data-ed={c.edicao} data-larga={n === 1 && (baixo || g > 0 || !prioridade) ? '' : undefined}>
            <div className="pp-cur-lidas__foto"><GaleriaCard pe fotos={fotosDaCarta(c.edicao)} vez={gal.vez[antes + k]} nome={T.cartas.leitor.fotos(EDICAO[c.edicao].ano)} prioridade={prioridade && !g} />{k === n - 1 && gal.pausa}</div>
            <div className="pp-cur-lidas__fala">
              <H>{c.pergunta}</H>
              <p className="pp-cur-lidas__resposta">{c.titulo}</p>
            </div>
            <p className="pp-cur-lidas__texto">{c.texto}</p>
            <a className="pp-link" href={`/edicoes/${c.edicao}`} onClick={ir(`/edicoes/${c.edicao}`)}>{linkDaCarta(c)}</a>
          </li>
        ))}
      </ul>
    )
  })}</div>
}

function Cartas({ ir, celular }) {
  const gal = useGalerias(4) // quatro à vista por vez: a coluna anda, uma de cada vez
  const lista = React.useRef(null)
  const C = T.cartas
  return (
    <section className="pp-tela pp-cur-cartas" data-tela="" data-fundo="amarelo" aria-labelledby="pp-cur-tit">
      <CabecaDeSecao id="pp-cur-tit" nivel={1} icone={celular ? undefined : 'estrela'} titulo={C.titulo}
        acao={celular && <Botao icone="duvidas" tom="choco" href={C.atalho.para} onClick={rolarPara('teste')}>{C.atalho.texto}</Botao>} />
      {celular ? <Lidas grupos={[1, 2, 1]} itens={C.itens.filter((c) => C.noComeco.includes(c.edicao))} ir={ir} nivel="h2" prioridade /> : (
        <div className="pp-cur-cartas__corpo" data-mo-fora {...gal.grade}>
          <ul ref={lista} className="scw-faixa pp-cur-cartas__lista">{C.itens.map((c, i) => <Carta key={c.edicao} c={c} i={i} ir={ir} vez={gal.vez[i % 4]} />)}</ul>
          <div className="pp-cur-cartas__pe">
            <ControleFaixa alvo={lista} nome="cartas" />
            <p>{C.instrucao.pc}</p>
            {gal.pausa}
          </div>
        </div>
      )}
    </section>
  )
}

/* ------------------------------------------------------------- 2 e 5 · o teste ---
   A mesma peça na 2ª tela da página e em /curiosidades/teste. O lugar da resposta já existe antes dela,
   então nada muda de posição quando a pessoa responde. */
const solta = (src, alt, position) => ({ src: `/images/${src}`, alt, position })
const FOTO_CONVITE = solta('lovers-publico/10.jpg', 'Cinco amigas cochicham e fazem cara de surpresa numa casa participante, na edição Lovers', '50% 30%')
const daTeste = fotosCuriosidades('teste')
/* `position`: o pedaço que o recorte guarda (o combo aparece inteiro em toda pergunta); `mini`: o da foto pequena ao lado da resposta, no celular. */
const FOTOS = {
  ...daTeste,
  ano: { ...daTeste.ano, position: '50% 88%' }, tema: { ...daTeste.tema, position: '50% 72%' }, mesa: { ...daTeste.mesa, position: '92% 62%', mini: '12% 50%' }, mais: { ...daTeste.mais, position: '36% 62%' },
  coxinha: { ...daTeste.coxinha, position: '58% 60%' }, pontas: { ...daTeste.pontas, position: '50% 58%' }, falso: { ...daTeste.falso, position: '50% 84%' }, combos: { ...daTeste.combos, position: '66% 52%' },
  awards: solta('awards-bastidores/03.jpg', '', '50% 24%'),
}
const adiantar = (foto) => { if (!foto) return; const i = new Image(); i.sizes = SIZES.palco; i.srcset = srcSet(foto.src) || ''; i.src = foto.src }
const imagemDa = (o) => (o.edicao ? editionMark(o.edicao).logo : o.marca ? logoDaMarca(o.nome) : null)

function Pergunta({ n, aposta, apostar, seguir, foto, fotoAlt, topo, antes, titulo, nivel: H, prioridade }) {
  const q = PERGUNTAS[n]
  const certa = q.opcoes.find((o) => o.certa)
  const abriu = aposta !== null
  const acertou = aposta === certa.nome
  return (
    <div className="pp-cur-jogo" data-aberta={abriu || undefined}>
      <div className="pp-cur-jogo__foto" data-mini={foto.mini ? '' : undefined} style={foto.mini && { '--mini': foto.mini }}><FotoAcervo key={foto.src} foto={foto} papel="palco" alt={fotoAlt} prioridade={prioridade} /></div>
      <div className="pp-cur-jogo__lado">
        {topo}
        <H ref={titulo} className="pp-cur-jogo__pergunta" tabIndex={-1}>{H === 'h1' && <span className="scw-sr">{T.teste.leitorContagem(n + 1, PERGUNTAS.length)} </span>}<span>{T.teste.perguntas[q.id].texto(certa)}</span></H>
        <ul key={q.id} className="pp-cur-jogo__opcoes" data-tipo={imagemDa(q.opcoes[0]) ? 'marca' : /^\d+$/.test(certa.nome) ? 'numero' : 'frase'}>
          {q.opcoes.map((o) => {
            const estado = abriu ? (o.certa ? 'certa' : aposta === o.nome ? 'errada' : 'fora') : undefined
            return (
              <li key={o.nome} data-estado={estado}>
                <button type="button" aria-pressed={aposta === o.nome} aria-disabled={abriu || undefined} onClick={() => { if (!abriu) apostar(o.nome) }}>
                  {imagemDa(o) && <img src={imagemDa(o)} alt="" width="96" height="96" className={o.edicao ? 'is-selo' : undefined} />}
                  <span>{o.nome}</span>
                  {(estado === 'certa' || estado === 'errada') && <i><IconeSCW nome={estado === 'certa' ? 'feito' : 'erro'} tamanho="100%" cor={estado === 'certa' ? 'var(--risco, #FEF0DD)' : '#F10767'} cor2={estado === 'certa' ? 'var(--disco, #3D1308)' : '#FEF0DD'} /></i>}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="pp-cur-jogo__fim">
          {!abriu && antes}
          <div role="status">{abriu && <><b>{acertou ? T.teste.acertou : T.teste.errou.titulo}</b><p>{!acertou && `${T.teste.errou.texto(certa.nome.replace(/^(O|A|Um|Uma) /, (x) => x.toLowerCase()))} `}{T.teste.perguntas[q.id].conta(certa)}</p></>}</div>
          {abriu && <Botao tom="creme" onClick={seguir}>{n === PERGUNTAS.length - 1 ? T.teste.verNota : T.teste.proxima}</Botao>}
        </div>
      </div>
    </div>
  )
}

function Convite({ aposta, apostar, seguir, celular }) {
  React.useEffect(() => { if (aposta !== null) adiantar(FOTOS[PERGUNTAS[1].id]) }, [aposta])
  const C = T.convite
  return (
    <section id={C.ancora} className="pp-tela pp-cur-convite" data-tela="" data-fundo="choco" aria-labelledby="pp-cur-convite-tit" data-mo-fora>
      <Pergunta n={0} aposta={aposta} apostar={apostar} seguir={seguir} foto={FOTO_CONVITE} nivel="h3"
        topo={<CabecaDeSecao id="pp-cur-convite-tit" icone={celular ? undefined : 'duvidas'} titulo={C.titulo} />}
        antes={<p className="pp-cur-jogo__antes">{celular ? C.apoio.cel : C.apoio.pc}</p>} />
    </section>
  )
}

function Teste({ jogo, ir }) {
  const { dadas, vendo, apostar, seguir } = jogo
  const n = vendo ? dadas.length - 1 : dadas.length
  const total = PERGUNTAS.length
  const titulo = React.useRef(null)
  /* O foco vai à pergunta em toda troca; só não rouba o de quem abriu o endereço direto. */
  const jogando = React.useRef(dadas.length > 0)
  React.useEffect(() => { if (jogando.current) { scrollTo({ top: 0, behavior: 'instant' }); titulo.current?.focus({ preventScroll: true }) } }, [n])
  React.useEffect(() => { adiantar(FOTOS[PERGUNTAS[n + 1]?.id]) }, [n])
  if (n >= total) return <Nota acertos={dadas.filter(Boolean).length} titulo={titulo} jogo={jogo} ir={ir} />
  return (
    <section className="pp-cur-teste" data-tela="" data-fundo="choco" data-mo-fora aria-label={T.convite.titulo}>
      <Pergunta n={n} aposta={vendo ? jogo.ultima : null} apostar={apostar} seguir={() => { jogando.current = true; seguir() }} foto={FOTOS[PERGUNTAS[n].id]} fotoAlt={T.teste.fotoAlt} titulo={titulo} nivel="h1" prioridade
        topo={(
          <div className="pp-cur-passos">
            <span aria-hidden="true">{T.teste.contagem(n + 1, total)}</span>
            <ol aria-hidden="true">{PERGUNTAS.map((q, i) => <li key={q.id} data-estado={i < dadas.length ? (dadas[i] ? 'certa' : 'errada') : i === n ? 'agora' : undefined} />)}</ol>
            <a className="pp-link" href="/curiosidades" onClick={ir('/curiosidades')}>{T.teste.sair}</a>
          </div>
        )} />
    </section>
  )
}

/* ------------------------------------------------------------------ 6 · a nota ---
   O bolo ocupa a tela e deixa livre o lado esquerdo (no celular, a parte de baixo). O texto não espera o desenho. */
function Nota({ acertos, titulo, jogo, ir }) {
  const [copiou, enviar] = useMandar()
  const C = T.nota
  const total = PERGUNTAS.length
  const nivel = C.niveis.find((x) => acertos >= x.de)
  const [denovo, edicoes] = C.links
  return (
    <section className="pp-cur-nota" data-tela="" data-fundo="amarelo" data-mo-fora aria-labelledby="pp-cur-nota-tit">
      <div className="pp-cur-nota__cena"><CenaDesenhada nome="bolo" titulo={C.leitorCena(acertos)} params={{ n: acertos }} /></div>
      <div className="pp-cur-nota__fala">
        <p className="pp-cur-nota__valor"><span className="scw-sr">{C.nota(acertos, total)}</span><b aria-hidden="true">{acertos}</b><span aria-hidden="true">de {total}</span></p>
        <h1 id="pp-cur-nota-tit" ref={titulo} tabIndex={-1}>{nivel.titulo}</h1>
        <p className="pp-cur-nota__texto">{nivel.texto}</p>
        <div className="pp-cur-nota__acoes">
          <Botao icone={copiou ? 'feito' : 'compartilhar'} tom="choco" tamanho="abertura" onClick={() => enviar(C.mensagem(acertos), '/curiosidades/teste')}>{copiou ? 'Copiado. É só colar.' : C.botao.texto}</Botao>
          <button type="button" className="pp-link" onClick={jogo.recomecar}>{denovo.texto}</button>
          <a className="pp-link" href={edicoes.para} onClick={ir(edicoes.para)}>{edicoes.texto}</a>
        </div>
        <span className="scw-sr" role="status">{copiou && C.copiado}</span>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- 3 · ache a sua casa ---
   As fotos têm todas a mesma altura e a largura de cada uma segue a proporção dela: nada é cortado. A proporção das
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
      <span className="pp-cur-combo__nome"><b>{nomeDaEdicao(x.code)}</b><small>{e.ano}{x.foto && e.ilustrativa ? T.casas.leitor.ilustrativa : ''}</small></span>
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

function Casas({ marca, escolher, ir, celular }) {
  const C = T.casas
  const [termo, setTermo] = React.useState('')
  const [aberta, setAberta] = React.useState(false) // só no celular a lista abre e fecha
  const [vista, setVista] = React.useState(null)
  const achadas = React.useMemo(() => buscar(MARCAS, termo), [termo])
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
  }, [termo, marca, celular, aberta])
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
          <CabecaDeSecao id="pp-cur-casas-tit" tamanho="meia" icone="historico" titulo={C.titulo} />
          <div ref={caixa} className="pp-cur-busca" data-aberta={aberta || undefined}>
            <div className="pp-cur-busca__campo" data-cheia={termo ? '' : undefined}>
              <Busca id="pp-cur-busca" rotulo={C.busca.rotulo} placeholder={C.busca.dica} value={termo} onFocus={() => setAberta(true)} onChange={(e) => { setTermo(e.target.value); setAberta(true) }} aoBuscar={() => { if (termo && achadas[0]) pega(achadas[0]) }} />
              {termo && <button type="button" className="pp-cur-busca__limpa" aria-label={C.busca.limpar} onClick={limpar}><IconeSCW nome="fechar" tamanho={20} /></button>}
              <span className="pp-cur-busca__conta" aria-live="polite">{C.lista.contagem(achadas.length)}</span>
            </div>
            <div className="pp-cur-busca__painel">
              {vazio
                ? <Estado lugar="bloco" nivel={3} titulo={C.vazio.titulo} frase={C.vazio.texto} acoes={[{ rotulo: C.vazio.link.texto, href: C.vazio.link.para, icone: 'loja', destino: 'participar' }]} link={{ rotulo: C.busca.limpar, aoClicar: limpar }} />
                : <ul ref={lista} className={`${celular ? '' : 'scw-faixa '}pp-cur-busca__lista`} onKeyDown={setas}>
                  {achadas.map((m) => <li key={m.nome} data-nome={m.nome}><button type="button" tabIndex={m === entrada ? 0 : -1} aria-pressed={m.nome === marca.nome} onClick={() => pega(m)}><Logo nome={m.nome} /><span>{m.nome}</span></button></li>)}
                </ul>}
              {!celular && !vazio && <ControleFaixa key={termo} alvo={lista} nome="casas" />}
            </div>
          </div>
        </div>
        <div ref={lado} className="pp-cur-casas__lado">{vista && <Ficha key={vista.marca.nome} marca={vista.marca} itens={vista.itens} ir={ir} celular={celular} />}</div>
        <span className="scw-sr" role="status">{vista && vista.marca !== primeira.current ? `${vista.marca.nome}. ${C.ficha(vista.marca.n)}` : ''}</span>
      </div>
    </section>
  )
}

/* ------------------------------------------------------ 4 · quem mais participou ---
   Os cinco primeiros em cards iguais, na cor do lugar; os outros em lista, com a chamada das casas ao lado. */
const CARTOES = MAIS.filter((m) => m.pos <= 3)
const RESTO = MAIS.filter((m) => m.pos > 3)
function Lugar({ m, foto, abrir, vez, pausa }) {
  return (
    <>
    {foto && <div className="pp-cur-lugar__foto" onClick={naFoto(() => abrir(m))}><GaleriaCard pe fotos={fotosDaMarca(m.nome)} vez={vez} nome={`Combos: ${m.nome}`} />{pausa}</div>}
    <a href={rotaDaCasa(m)} onClick={(e) => { e.preventDefault(); abrir(m) }}>
      <span className="pp-cur-lugar__num" aria-hidden="true">{m.pos}º</span>
      <Logo nome={m.nome} />
      <span className="pp-cur-lugar__nome"><span className="scw-sr">{m.pos}º lugar: </span><b>{m.nome}</b><small>{T.participaram.valor(m.n)}</small></span>
    </a>
    </>
  )
}
function Participaram({ abrir, ir, celular }) {
  const gal = useGalerias(CARTOES.length)
  const C = T.participaram
  return (
    <section id="participaram" className="pp-tela pp-cur-mais" data-tela="" data-fundo="bege" aria-labelledby="pp-cur-mais-tit">
      <CabecaDeSecao id="pp-cur-mais-tit" icone="medalha" titulo={C.titulo} />
      <div className="pp-cur-mais__corpo">
        <ol {...gal.grade} className="pp-cur-lugares" style={{ '--n': CARTOES.length }}>{CARTOES.map((m, i) => <li key={m.nome} className={`is-lugar-${m.pos}`}><Lugar m={m} abrir={abrir} foto={!celular} vez={gal.vez[i]} pausa={i === CARTOES.length - 1 && gal.pausa} /></li>)}</ol>
        <ol className="pp-cur-resto" data-parada="" start={CARTOES.length + 1}>{RESTO.map((m) => <li key={m.nome}><Lugar m={m} abrir={abrir} /></li>)}</ol>
        <aside className="pp-cur-chamada" data-fundo="ciano" aria-labelledby="pp-cur-chamada-tit">
          <h3 id="pp-cur-chamada-tit">{C.chamada.titulo}</h3>
          <Botao icone="loja" tom="creme" href={C.chamada.botao.para} onClick={ir(C.chamada.botao.para)}>{C.chamada.botao.texto}</Botao>
        </aside>
      </div>
    </section>
  )
}

/* Celular: a casa que abre a seção tem poucas edições e foto em todas, para a busca vir com um exemplo que cabe na tela. */
const COMPLETA = MARCAS.find((m) => m.n === 6 && historiaDaMarca(m).every((x) => x.foto)) || MAIS[0]

export function CuriosidadesPage({ navigate, path = '/curiosidades' }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate(rota) }
  const celular = useMidia(CELULAR)
  const momento = momentoDaRota(path)
  /* `dadas` = certo ou errado, na ordem; `ultima` = o nome escolhido; `vendo` = a resposta está na tela. */
  const [jogada, setJogada] = React.useState(() => ({ dadas: [], ultima: null, primeira: null, vendo: false }))
  const apostar = (nome) => setJogada((j) => {
    const certo = Boolean(PERGUNTAS[j.dadas.length].opcoes.find((o) => o.nome === nome).certa)
    return { dadas: [...j.dadas, certo], ultima: nome, primeira: j.primeira ?? nome, vendo: true }
  })
  const seguir = () => setJogada((j) => ({ ...j, vendo: false }))
  const recomecar = () => setJogada({ dadas: [], ultima: null, primeira: null, vendo: false })

  const [marca, setMarca] = React.useState(() => casaDaRota(path) || (celular ? COMPLETA : MAIS[0]))
  /* Escolher uma casa troca o endereço sem sair do lugar: copiar a barra já leva a ela. */
  const escolher = (m) => { setMarca(m); history.replaceState(history.state, '', rotaDaCasa(m) + location.search) }
  const abrir = (m) => { escolher(m); irAte(T.casas.ancora) }
  /* Endereço que aponta para dentro da página: a casa compartilhada, #teste ou #casas. */
  React.useEffect(() => {
    const id = casaDaRota(path) ? T.casas.ancora : /^#(teste|casas)$/.exec(location.hash)?.[1]
    if (casaDaRota(path)) setMarca(casaDaRota(path))
    if (!id || momento !== 'pagina') return undefined
    const t = setTimeout(() => irAte(id), 120)
    return () => clearTimeout(t)
  }, [path, momento])

  return (
    <div className="pp-cur" data-leitura={momento === 'pagina' ? '' : undefined}>
      {momento === 'teste' ? <Teste jogo={{ ...jogada, apostar, seguir, recomecar }} ir={ir} /> : <>
        <Cartas ir={ir} celular={celular} />
        <Convite celular={celular} aposta={jogada.primeira} apostar={apostar} seguir={() => { if (jogada.dadas.length === 1) seguir(); navigate('/curiosidades/teste') }} />
        <Casas marca={marca} escolher={escolher} ir={ir} celular={celular} />
        <Participaram abrir={abrir} ir={ir} celular={celular} />
        {celular && (
          <section className="pp-tela pp-cur-cartas is-fim" data-tela="" data-fundo="creme" aria-labelledby="pp-cur-fim-tit">
            <CabecaDeSecao id="pp-cur-fim-tit" icone="estrela" titulo={T.cartas.fim.titulo} />
            <Lidas grupos={[1, 2, 2, 2, 1]} itens={T.cartas.itens.filter((c) => !T.cartas.noComeco.includes(c.edicao))} ir={ir} nivel="h3" />
          </section>
        )}
      </>}
    </div>
  )
}
