/* SWEET AWARDS (/sweet-awards e /sweet-awards/<código>), roxo. Duas telas:
   1 · quem venceu: as doze edições no painel, as categorias numa linha e o pódio com o resto da tela;
   2 · Super Sweet Lovers, que recebe da Home o encontro com a Eline.
   No celular, tudo lido de cima a baixo: em cada categoria a foto passa e 1º, 2º e 3º ficam sempre escritos.
   Texto: data/conteudo/textos/awards.js. Dados: awardsData.js. Contas: src/pages/sweet-awards/consulta.js. CSS: styles/paginas/sweet-awards.css. */
import React from 'react'
import '../../styles/paginas/sweet-awards.css'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { PODIOS } from '../../data/conteudo/sweetAwards'
import { editionCombos, fotoDoPodio, fotoEntregaLovers, fotoSuperLover, logoDaMarca } from '../../data/imageLibrary'
import { EDICOES as ACERVO } from '../edicoes/acervo'
import { edicaoDaRota, gruposDaEdicao } from './consulta'
import { inicialDe } from '../../components/blocos/inicial'
import { useMidia } from '../../components/blocos/useMidia'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'
import { semEncaixe } from '../../hooks/semEncaixe'
import { IconeDuplo } from '../../components/IconeSCW'
import { Botao, CabecaDeSecao, Pausa } from '../../components/pecas'
import { awards } from '../../data/conteudo/textos/awards.js'

const T = awards.podio, L = awards.lovers
const CARTOON = '2026.2'
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/* Dia, mês e ano nunca se separam na quebra: "05 a 15 de novembro de 2026" (awa-66). */
const junto = (periodo) => periodo.replace(/ (?=a \d|de \d{4})|(?<=\d a) |(?<=de) /g, '\u00a0')

/* Da mais recente para a mais antiga. A escala corrige o peso das logos na lista (awa-64). */
const EDICOES = AWARDS_DADOS.edicoes.slice().reverse().map((e) => {
  const marca = ACERVO.find((x) => x.code === e.code)?.marca
  return { ...e, ano: e.code.slice(0, 4), logo: marca?.logo || null, escala: marca?.apresentacao?.escala || 1 }
})
const RECENTE = EDICOES[0].code
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
const PESSOAS = L.pessoas.map(([nome, slug]) => fotoSuperLover(slug, nome))

/* Os resultados de uma edição: um grupo por júri e, à parte dos dois, a menção honrosa (awa-57). */
function gruposDe(ed) {
  const grupos = gruposDaEdicao(ed.cats).map((g) => ({
    trilha: g.trilha,
    opcoes: g.cats.map((cat, n) => {
      const [rotulo, icone] = CATEGORIAS[cat.nome] || [cat.nome.replace(/^Melhor\s+/, ''), 'medalha']
      return { id: `${g.trilha}-${n}`, rotulo, icone, titulo: cat.nome, trilha: g.trilha, itens: itensDe(ed.code, cat) }
    }),
  }))
  if (ed.mencao) {
    const itens = ed.mencao.nomes.map((marca) => ({ marca, foto: fotoDaMencao(ed.code, ed.mencao.categoria, marca), logo: logoDaMarca(marca) }))
    grupos.push({ trilha: 'mencao', opcoes: [{ id: 'mencao-0', rotulo: PODIOS.mencaoCurto, icone: 'coracao', titulo: T.mencao(ed.mencao.categoria), trilha: 'mencao', itens }] })
  }
  return grupos
}
const itensDe = (code, cat) => cat.pod.flatMap((p) => p.nomes.map((marca) => ({ pos: p.pos, marca, foto: fotoDoPodio(code, cat.nome, marca), logo: logoDaMarca(marca) })))
/* Menção: a foto do combo da casa naquela edição, a mesma do acervo (awa-58). */
const fotoDaMencao = (code, categoria, marca) => editionCombos(code).find((c) => c.marca === marca) || fotoDoPodio(code, categoria, marca)

/* `Food&Coffee` só quebra depois do &, em card estreito. */
const Nome = ({ marca }) => marca.split(/(?<=\S&)(?=\S)/).map((t, n) => <React.Fragment key={t}>{n > 0 && <wbr />}{t}</React.Fragment>)
const Logo = ({ item }) => (item.logo ? <img className="pp-awards-logo" src={item.logo} alt="" width="320" height="320" loading="lazy" decoding="async" /> : <span className="pp-awards-logo scw-inicial" aria-hidden="true">{inicialDe(item.marca)}</span>)

/* ------------------------------------------------------------ as edições --- */
const jaPedidas = new Set()
/* Passou o mouse ou o foco por uma edição: as fotos do primeiro pódio já vêm (awa-68). */
function adiantar(ed) {
  if (jaPedidas.has(ed.code)) return
  jaPedidas.add(ed.code)
  gruposDe(ed)[0].opcoes[0].itens.forEach(({ foto }) => { if (foto) { const i = new Image(); i.sizes = '25vw'; if (foto.srcSet) i.srcset = foto.srcSet; i.src = foto.src } })
}
function Edicoes({ code, escolher }) {
  return (
    <nav className="pp-awards-edicoes" aria-label={T.leitor.edicoes} data-fundo="creme">
      <ul>
        {EDICOES.map((e) => (
          <li key={e.code}>
            <a href={`/sweet-awards/${e.code}`} aria-current={e.code === code ? 'page' : undefined} onClick={escolher(e.code)} onPointerEnter={() => adiantar(e)} onFocus={() => adiantar(e)}>
              {e.logo && <span className="pp-awards-edicoes__logo"><img src={e.logo} alt="" decoding="async" style={{ '--e': e.escala }} /></span>}
              <span className={/\s/.test(e.tema) ? 'is-longa' : undefined}><b>{e.tema}</b> {e.ano}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/* -------------------------------------------------------- as categorias ---
   Uma lista só (setas do teclado andam por ela), com um grupo por júri. */
function Categorias({ grupos, atual, aoTrocar, tema }) {
  const caixa = React.useRef(null)
  const todas = grupos.flatMap((g) => g.opcoes)
  const tecla = (e) => {
    const n = todas.findIndex((o) => o.id === atual)
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const novo = e.key === 'Home' ? 0 : e.key === 'End' ? todas.length - 1 : passo ? (n + passo + todas.length) % todas.length : -1
    if (novo < 0) return
    e.preventDefault()
    aoTrocar(todas[novo])
    caixa.current.querySelectorAll('[role="tab"]')[novo].focus()
  }
  if (todas.length < 2) return <p className="pp-awards-unica">{todas[0].titulo}</p>
  const comNome = grupos.filter((g) => T.trilhas[g.trilha]).length > 1
  const colunas = Math.max(...grupos.filter((g) => T.trilhas[g.trilha]).map((g) => g.opcoes.length))
  return (
    <div ref={caixa} className="pp-awards-cats" role="tablist" aria-label={T.leitor.categorias(tema)} data-juris={comNome ? colunas : undefined} style={{ '--n': colunas }} onKeyDown={tecla}>
      {grupos.map((g) => (
        <div key={g.trilha} className="pp-awards-cats__grupo" data-trilha={g.trilha} role="presentation">
          {comNome && T.trilhas[g.trilha] && <span className="pp-awards-cats__juri" aria-hidden="true">{T.trilhas[g.trilha]}</span>}
          <div className="pp-filtros" role="presentation" data-n={g.opcoes.length}>
            {g.opcoes.map((o) => (
              <button key={o.id} type="button" role="tab" id={`aba-${o.id}`} aria-selected={o.id === atual} aria-controls="aw-palco" tabIndex={o.id === atual ? 0 : -1} aria-label={comNome && T.trilhas[g.trilha] ? `${o.rotulo}, ${T.trilhas[g.trilha]}` : undefined} onClick={() => aoTrocar(o)}>
                <IconeDuplo nome={o.icone} cor="currentColor" cor2="var(--aba-ic)" tamanho="var(--aba-tam)" />
                <span>{o.rotulo}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------- o pódio ---
   Cards do mesmo tamanho; o lugar está no número e na cor. Foto inteira, com a logo no canto dela. */
function Podio({ code, tema, opcao }) {
  const { itens, titulo } = opcao
  return (
    <ol className={`pp-awards-podio is-${itens.length}${code === CARTOON ? ' is-em-pe' : ''}${opcao.trilha === 'mencao' ? ' is-mencao' : ''}`} aria-label={`${titulo}, ${tema}`}>
      {itens.map((item) => (
        <li key={item.marca} className={`pp-awards-card${item.pos ? ` is-lugar-${item.pos}` : ''}`}>
          <div className="pp-awards-card__foto">
            {item.foto && <img src={item.foto.src} srcSet={item.foto.srcSet} sizes="(min-width: 901px) 26vw, 92vw" alt={item.foto.alt} decoding="async" style={{ objectPosition: item.foto.position }} />}
            <Logo item={item} />
          </div>
          <p>{item.pos && <b>{item.pos}º<span className="scw-sr"> lugar: </span></b>}<span><Nome marca={item.marca} /></span></p>
        </li>
      ))}
    </ol>
  )
}

/* ------------------------------------------------- uma categoria, no celular ---
   A foto passa sozinha (3,5 s) enquanto o card está no meio da tela; as três linhas não saem do lugar.
   Tocar numa linha mostra a foto dela e para a passagem. */
function Cartao({ opcao, code, tema }) {
  const { itens, titulo } = opcao
  const caixa = React.useRef(null)
  const reduzido = useMovimentoReduzido()
  const [n, setN] = React.useState(0)
  const [noMeio, setNoMeio] = React.useState(false)
  const [pausado, setPausado] = React.useState(false)
  React.useEffect(() => {
    const io = new IntersectionObserver((v) => setNoMeio(v.at(-1).isIntersecting), { rootMargin: '-45% 0px -45% 0px' })
    io.observe(caixa.current)
    return () => io.disconnect()
  }, [])
  const passa = !reduzido && itens.length > 1
  const anda = passa && noMeio && !pausado
  React.useEffect(() => {
    if (!anda) return undefined
    const t = setTimeout(() => setN((v) => (v + 1) % itens.length), 3500)
    return () => clearTimeout(t)
  }, [anda, n, itens.length])
  const mostra = (i) => { setPausado(true); setN(i) }
  return (
    <article ref={caixa} className={`pp-awards-cartao${code === CARTOON ? ' is-em-pe' : ''}${anda ? ' is-andando' : ''}`} style={{ '--linhas': itens.length }} aria-label={`${titulo}, ${tema}`}>
      <div className="pp-awards-cartao__fotos">
        {itens.map((item, i) => item.foto && (
          <img key={item.marca} className={i === n ? 'is-atual' : undefined} src={item.foto.src} srcSet={item.foto.srcSet} sizes="92vw" alt={i === n ? item.foto.alt : ''} loading="lazy" decoding="async" style={{ objectPosition: item.foto.position }} />
        ))}
        {passa && <Pausa pausado={pausado} aoTrocar={setPausado} oQue={`as fotos de ${titulo}`} />}
      </div>
      <ol>
        {itens.map((item, i) => (
          <li key={item.marca} className={`${item.pos ? `is-lugar-${item.pos}` : ''}${i === n ? ' is-atual' : ''}`}>
            <button type="button" aria-pressed={i === n} onClick={() => mostra(i)}>
              {item.pos && <b>{item.pos}º<span className="scw-sr"> lugar: </span></b>}
              <span><Nome marca={item.marca} /></span>
              <Logo item={item} />
            </button>
          </li>
        ))}
      </ol>
    </article>
  )
}

/* ------------------------------------------------------- Super Sweet Lovers --- */
function Lovers() {
  const E = L.encontro, f = fotoEntregaLovers
  return (
    <section id={L.ancora} className="pp-tela pp-awards-lovers" data-tela="" data-fundo="creme" aria-labelledby="aw-lovers-t">
      <div className="pp-awards-lovers__quem">
        <CabecaDeSecao id="aw-lovers-t" tamanho="tela" icone="pessoas" titulo={L.titulo.replace('Super Sweet Lovers', 'Super\u00a0Sweet\u00a0Lovers')} apoio={L.texto} />
        <ul>
          {PESSOAS.map((p) => (
            <li key={p.nome}><img src={p.src} srcSet={p.srcSet} sizes="(min-width: 901px) 16vw, 30vw" width="960" height="960" alt={p.alt} loading="lazy" decoding="async" /><strong>{p.nome}</strong></li>
          ))}
        </ul>
      </div>
      <figure className="pp-awards-encontro" data-parada="">
        <img src={f.src} srcSet={f.srcSet} sizes="(min-width: 901px) 48vw, 92vw" width={f.largura} height={f.altura} alt={E.alt} loading="lazy" decoding="async" />
        <figcaption><h3>{E.titulo}</h3><p>{E.texto}</p></figcaption>
      </figure>
    </section>
  )
}

/* ------------------------------------------------------------------ página --- */
export function HistoricoAwardsPage({ path = '/sweet-awards', navigate }) {
  const code = edicaoDaRota(path, EDICOES) || RECENTE
  const ed = EDICOES.find((e) => e.code === code)
  const grupos = React.useMemo(() => gruposDe(ed), [ed])
  const todas = grupos.flatMap((g) => g.opcoes)
  /* A categoria escolhida vale para a edição seguinte, se ela a tiver. */
  const [pedido, setPedido] = React.useState({})
  const opcao = todas.find((o) => o.trilha === pedido.trilha && o.rotulo === pedido.rotulo) || todas.find((o) => o.rotulo === pedido.rotulo) || todas[0]
  const cel = useMidia('(max-width: 900px)')
  const resultado = React.useRef(null), inicio = React.useRef(null), de = React.useRef(null)

  const levar = (jeito) => {
    semEncaixe()
    scrollTo({ top: Math.round(resultado.current.getBoundingClientRect().top + scrollY), behavior: jeito === 'direto' || calmo() ? 'instant' : 'smooth' })
    resultado.current.querySelector('h2').focus({ preventScroll: true })
  }
  const escolher = (c) => (e) => {
    e.preventDefault()
    if (c === code) { if (cel) levar(); return }
    de.current = scrollY
    navigate(`/sweet-awards/${c}`)
  }
  /* O roteador leva ao topo; no celular, volta ao ponto do toque e desce até o resultado. */
  React.useEffect(() => {
    if (!cel || de.current == null) return undefined
    const y = de.current
    de.current = null
    const quadro = requestAnimationFrame(() => { scrollTo({ top: y, behavior: 'instant' }); levar() })
    return () => cancelAnimationFrame(quadro)
  }, [code]) // eslint-disable-line react-hooks/exhaustive-deps
  /* Quem chega por um link de edição, no celular, cai direto no resultado dela. */
  React.useEffect(() => { if (cel && /sweet-awards\/\d/.test(path)) requestAnimationFrame(() => levar('direto')) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    if (location.hash !== `#${L.ancora}`) return undefined
    const t = setTimeout(() => { semEncaixe(); document.getElementById(L.ancora)?.scrollIntoView({ behavior: 'instant' }) }, 400)
    return () => clearTimeout(t)
  }, [path])
  const aoInicio = (e) => { e.preventDefault(); semEncaixe(); scrollTo({ top: 0, behavior: calmo() ? 'instant' : 'smooth' }); inicio.current.focus({ preventScroll: true }) }

  const empate = (o) => o.itens.some((a, i) => a.pos && o.itens.findIndex((b) => b.pos === a.pos) !== i)
  const H1 = (
    <h1 id="aw-t" ref={inicio} tabIndex={-1}><span className="scw-sr">{T.leitorTitulo}</span><span aria-hidden="true">{T.partes.antes}<em>{T.partes.destaque}</em>{T.partes.depois}</span></h1>
  )
  const historia = <Botao tamanho="faixa" icone="laco" destino="edicoes" href={T.botao.para(code)}>{T.botao.texto(ed.tema)}</Botao>

  if (cel) {
    const juris = grupos.filter((g) => T.trilhas[g.trilha])
    return (
      <div className="scw-pg pp-awards" data-leitura="" data-mo-fora>
        <section className="pp-awards-abre" data-tela="" data-fundo="roxo" aria-labelledby="aw-t">
          {H1}
          <p className="pp-awards-apoio">{T.apoio}</p>
          <Edicoes code={code} escolher={escolher} />
        </section>
        <section ref={resultado} className="pp-awards-lida" data-tela="" data-fundo="roxo" aria-labelledby="aw-lida-t">
          {juris.map((g, i) => g.opcoes.map((o, n) => {
            const Tit = juris.length > 1 ? 'h4' : 'h3'
            return (
              <div key={`${code}-${o.id}`} className="pp-awards-lida__cat" data-parada="" data-topo={!i && !n ? '' : undefined} data-juri={juris.length > 1 && !n ? '' : undefined}>
                {!i && !n && (
                  <header className="pp-awards-lida__topo">
                    {ed.logo && <img src={ed.logo} alt="" decoding="async" />}
                    <div><h2 id="aw-lida-t" tabIndex={-1}>{ed.tema}</h2><p>{junto(ed.periodo)}</p></div>
                  </header>
                )}
                {juris.length > 1 && !n && <h3 className="pp-awards-lida__juri">{T.trilhas[g.trilha]}</h3>}
                <Tit className="pp-awards-lida__tit">{o.titulo}</Tit>
                <Cartao opcao={o} code={code} tema={ed.tema} />
              </div>
            )
          }))}
          <p className="pp-awards-lida__nota">{juris.map((g) => T.decidiu[g.trilha]).join(' ')}{juris.some((g) => g.opcoes.some(empate)) && ` ${T.empate}`}{code === CARTOON && ` ${T.ilustrativas}`}</p>
          {grupos.filter((g) => g.trilha === 'mencao').map((g) => (
            <div key="mencao" className="pp-awards-lida__cat" data-parada=""><h3 className="pp-awards-lida__tit">{g.opcoes[0].titulo}</h3><Cartao opcao={g.opcoes[0]} code={code} tema={ed.tema} /></div>
          ))}
          <div className="pp-acoes pp-awards-lida__fim">
            <Botao icone="medalha" tom="creme" href="/sweet-awards" onClick={aoInicio}>{PODIOS.outra}</Botao>
            {historia}
          </div>
        </section>
        <Lovers />
      </div>
    )
  }

  const notas = [T.decidiu[opcao.trilha] || `${opcao.titulo}.`, empate(opcao) && T.empate, code === CARTOON && T.ilustrativas].filter(Boolean).join(' ')
  return (
    <div className="scw-pg pp-awards" data-mo-fora>
      <section className="pp-tela pp-awards-tela" data-tela="" data-fundo="roxo" aria-labelledby="aw-t">
        <Edicoes code={code} escolher={escolher} />
        <div className="pp-awards-lado" data-duas={grupos.length > 1 ? '' : undefined}>
          <header>{H1}<p className="pp-awards-apoio">{T.apoio}</p></header>
          <h2 className="scw-sr" aria-live="polite">{ed.tema}, {ed.ano}: {opcao.titulo}</h2>
          <Categorias grupos={grupos} atual={opcao.id} aoTrocar={({ trilha, rotulo }) => setPedido({ trilha, rotulo })} tema={ed.tema} />
          <div id="aw-palco" className="pp-awards-palco" role="tabpanel" aria-labelledby={todas.length > 1 ? `aba-${opcao.id}` : 'aw-t'}>
            <Podio key={`${code}-${opcao.id}`} code={code} tema={ed.tema} opcao={opcao} />
          </div>
          <footer>
            <p><b>{ed.tema}, {junto(ed.periodo)}.</b> {notas}</p>
            {historia}
          </footer>
        </div>
      </section>
      <Lovers />
    </div>
  )
}
