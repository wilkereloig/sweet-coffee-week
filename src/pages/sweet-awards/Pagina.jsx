/* SWEET AWARDS (/sweet-awards e /sweet-awards/<código>), roxo: a entrega do prêmio (Wilker, 25/12/2026: "ainda não gosto").
   Uma edição por vez, como em Edições, e a mesma linha do tempo embaixo para trocar.
   Computador, uma tela: à esquerda todas as categorias com quem venceu; à direita o palco (Cerimonia.jsx), que abre a cortina
   na escolhida. Celular: o palco no alto e, descendo, todas as categorias com 1º, 2º e 3º escritos; tocar numa leva ao palco.
   A Cartoon tem mais uma tela, Super Sweet Lovers, que recebe da Home o encontro com a Eline.
   Texto: data/conteudo/textos/awards.js. Dados: awardsData.js. Contas: consulta.js. CSS: styles/paginas/sweet-awards.css. */
import React from 'react'
import '../../styles/scw-edicoes-linha.css'
import '../../styles/paginas/sweet-awards.css'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { PODIOS } from '../../data/conteudo/sweetAwards'
import { editionCombos, fotoDoPodio, fotoEntregaLovers, fotoSuperLover, logoDaMarca } from '../../data/imageLibrary'
import { EDICOES as ACERVO } from '../edicoes/acervo'
import { edicaoDaRota, gruposDaEdicao } from './consulta'
import { Cerimonia } from './Cerimonia'
import { Regua } from '../edicoes/secoes/Regua'
import { Troca } from '../edicoes/secoes/Troca'
import { NomeDaCasa } from '../../components/blocos/Quadro'
import { useMidia } from '../../components/blocos/useMidia'
import { useReservaDaBase } from '../../hooks/useReservaDaBase'
import { semEncaixe } from '../../hooks/semEncaixe'
import { IconeDuplo } from '../../components/IconeSCW'
import IconeSite from '../../components/IconeSite'
import { Botao, CabecaDeSecao } from '../../components/pecas'
import { awards } from '../../data/conteudo/textos/awards.js'

const T = awards.podio, L = awards.lovers
const CARTOON = '2026.2'
/* A logo da Séries é vermelha e some no roxo: ali fica a do festival. */
const SOME_NO_ROXO = new Set(['2021.1'])
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/* Dia, mês e ano nunca se separam na quebra: "05 a 15 de novembro de 2026" (awa-66). */
const junto = (periodo) => periodo.replace(/ (?=a \d|de \d{4})|(?<=\d a) |(?<=de) /g, '\u00a0')

/* As edições premiadas, em ordem, e os anos delas para a linha do tempo. */
const PREMIADAS = AWARDS_DADOS.edicoes.map((e) => ({ ...e, ano: e.code.slice(0, 4) }))
const NA_LINHA = PREMIADAS.map((e) => ACERVO.find((x) => x.code === e.code))
const ANOS = [...new Set(NA_LINHA.map((e) => e.ano))].map((ano) => ({ ano, edicoes: NA_LINHA.filter((e) => e.ano === ano) }))
const LINHA = { anos: ANOS, edicoes: NA_LINHA, rota: '/sweet-awards', rotulo: T.leitor.edicoes }
const RECENTE = PREMIADAS.at(-1).code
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

/* Quem venceu; no empate, os dois. */
const venceu = (itens) => itens.filter((i) => i.pos === 1)
const comE = (nomes) => nomes.map((marca, n) => <React.Fragment key={marca}>{n > 0 && ' e '}<NomeDaCasa marca={marca} /></React.Fragment>)

/* -------------------------------------------- as categorias, no computador ---
   Todas à vista, com o nome de quem venceu; as setas do teclado andam pela lista. Só três edições têm dois júris. */
function Categorias({ grupos, atual, aoTrocar, tema }) {
  const caixa = React.useRef(null)
  const juris = grupos.filter((g) => T.trilhas[g.trilha])
  const [juri, setJuri] = React.useState(null)
  const mostra = juris.find((g) => g.trilha === atual.trilha) || juris.find((g) => g.trilha === juri) || juris[0]
  React.useEffect(() => { if (T.trilhas[atual.trilha]) setJuri(atual.trilha) }, [atual.trilha])
  const lista = [...mostra.opcoes, ...grupos.filter((g) => g.trilha === 'mencao').flatMap((g) => g.opcoes)]
  const tecla = (e) => {
    const n = lista.findIndex((o) => o.id === atual.id)
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const novo = e.key === 'Home' ? 0 : e.key === 'End' ? lista.length - 1 : passo ? (n + passo + lista.length) % lista.length : -1
    if (novo < 0) return
    e.preventDefault()
    aoTrocar(lista[novo])
    caixa.current.querySelectorAll('[role="tab"]')[novo].focus()
  }
  return (
    <>
      {juris.length > 1 && (
        <div className="pp-awards-juri" role="group" aria-label={T.leitor.juri}>
          {juris.map((g) => <button key={g.trilha} type="button" aria-pressed={g === mostra} onClick={() => { setJuri(g.trilha); aoTrocar(g.opcoes.find((o) => o.rotulo === atual.rotulo) || g.opcoes[0]) }}>{T.trilhas[g.trilha]}</button>)}
        </div>
      )}
      <div ref={caixa} className="pp-awards-cats" role="tablist" aria-orientation="vertical" aria-label={T.leitor.categorias(tema)} style={{ '--n': lista.length }} onKeyDown={tecla}>
        {lista.map((o) => (
          <button key={o.id} type="button" role="tab" id={`aba-${o.id}`} aria-selected={o.id === atual.id} aria-controls="aw-palco" tabIndex={o.id === atual.id ? 0 : -1} onClick={() => aoTrocar(o)}>
            <IconeDuplo nome={o.icone} cor="currentColor" cor2="var(--aba-ic)" tamanho="var(--aba-tam)" />
            <b>{o.rotulo}</b>
            <span>{o.trilha !== 'mencao' && comE(venceu(o.itens).map((i) => i.marca))}</span>
          </button>
        ))}
      </div>
    </>
  )
}

/* ---------------------------------------------- as categorias, no celular ---
   Todas escritas, com a foto de quem venceu; tocar numa leva a cortina para ela. */
function Linha({ opcao, atual, aoTocar, Tit }) {
  const foto = opcao.itens[0].foto
  const lugares = opcao.itens[0].pos ? [1, 2, 3].map((pos) => ({ pos, nomes: opcao.itens.filter((i) => i.pos === pos).map((i) => i.marca) })).filter((l) => l.nomes.length) : [{ nomes: opcao.itens.map((i) => i.marca) }]
  return (
    <li>
      <button type="button" aria-label={T.ver(opcao.titulo)} aria-pressed={atual} aria-describedby={`aw-l-${opcao.id}`} onClick={aoTocar}>
        {foto && <img src={foto.src} srcSet={foto.srcSet} sizes="120px" alt="" loading="lazy" decoding="async" style={{ objectPosition: foto.position }} />}
      </button>
      <div id={`aw-l-${opcao.id}`}>
        <Tit>{opcao.titulo}</Tit>
        <ol>{lugares.map(({ pos, nomes }) => <li key={pos || 'mencao'} className={pos ? `is-lugar-${pos}` : undefined}>{pos && <b>{pos}º<span className="scw-sr"> lugar: </span></b>}<span>{comE(nomes)}</span></li>)}</ol>
      </div>
    </li>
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
  const code = edicaoDaRota(path, PREMIADAS) || RECENTE
  const ed = PREMIADAS.find((e) => e.code === code)
  const grupos = React.useMemo(() => gruposDe(ed), [ed])
  const todas = grupos.flatMap((g) => g.opcoes)
  /* A categoria escolhida vale para a edição seguinte, se ela a tiver. */
  const [pedido, setPedido] = React.useState({})
  const opcao = todas.find((o) => o.trilha === pedido.trilha && o.rotulo === pedido.rotulo) || todas.find((o) => o.rotulo === pedido.rotulo) || todas[0]
  const cel = useMidia('(max-width: 900px)')
  const regua = React.useRef(null)
  useReservaDaBase(regua)
  React.useLayoutEffect(() => { regua.current.style.setProperty('--p', PREMIADAS.findIndex((e) => e.code === code) + 0.5) }, [code, cel])

  const ir = (c) => (e) => { e.preventDefault(); if (c !== code) navigate(`/sweet-awards/${c}`) }
  const descer = (e) => { e.preventDefault(); semEncaixe(); document.getElementById(L.ancora).scrollIntoView({ behavior: calmo() ? 'instant' : 'smooth' }) }
  const escolher = ({ trilha, rotulo }) => setPedido({ trilha, rotulo })
  React.useEffect(() => {
    if (location.hash !== `#${L.ancora}`) return undefined
    const t = setTimeout(() => { semEncaixe(); document.getElementById(L.ancora)?.scrollIntoView({ behavior: 'instant' }) }, 400)
    return () => clearTimeout(t)
  }, [path])

  const empate = (o) => o.itens.some((a, i) => a.pos && o.itens.findIndex((b) => b.pos === a.pos) !== i)
  const marca = NA_LINHA.find((e) => e.code === code).marca
  const selo = SOME_NO_ROXO.has(code) ? undefined : marca.logoNoEscuro || marca.logo || undefined
  const H1 = <h1 id="aw-t"><span className="scw-sr">{T.leitorTitulo}</span><span aria-hidden="true">{T.partes.antes}<em>{T.partes.destaque}</em>{T.partes.depois}</span></h1>
  const edicao = <p className="pp-awards-edicao"><b>{ed.tema}</b> {junto(ed.periodo)}</p>
  const palco = <Cerimonia id="aw-palco" chave={`${code}-${opcao.id}`} itens={opcao.itens} emPe={code === CARTOON} comEline={!cel} rotulo={`${opcao.titulo}, ${ed.tema}`} {...(cel ? {} : { role: 'tabpanel', 'aria-labelledby': `aba-${opcao.id}` })} />
  const historia = <Botao tamanho="faixa" icone="laco" destino="edicoes" href={T.botao.para(code)}>{T.botao.texto(ed.tema)}</Botao>

  if (cel) {
    const juris = grupos.filter((g) => T.trilhas[g.trilha])
    const aoTocar = (o) => () => { escolher(o); semEncaixe(); scrollTo({ top: 0, behavior: calmo() ? 'instant' : 'smooth' }) }
    return (
      <div className="scw-pg pp-awards" data-leitura="" data-mo-fora>
        <section className="pp-awards-abre" data-tela="" data-fundo="roxo" aria-labelledby="aw-t">
          {selo && <img className="pp-awards-selo" src={selo} alt="" width="200" height="200" decoding="async" />}
          {H1}
          <h2 aria-live="polite">{opcao.titulo}{juris.length > 1 && T.trilhas[opcao.trilha] && <small>{T.trilhas[opcao.trilha]}</small>}</h2>
          {palco}
        </section>
        <section className="pp-awards-lida" data-tela="" data-fundo="roxo" aria-labelledby="aw-lida-t">
          <header><h2 id="aw-lida-t">{todas.length > 1 ? T.todas : T.unica}</h2>{edicao}</header>
          {grupos.map((g) => (
            <div key={g.trilha} className="pp-awards-lida__juri" data-parada={g === grupos[0] ? undefined : ''}>
              {juris.length > 1 && T.trilhas[g.trilha] && <h3>{T.trilhas[g.trilha]}</h3>}
              <ul>{g.opcoes.map((o) => <Linha key={o.id} opcao={o} atual={o === opcao} aoTocar={aoTocar(o)} Tit={juris.length > 1 && T.trilhas[g.trilha] ? 'h4' : 'h3'} />)}</ul>
            </div>
          ))}
          <footer>
            <p>{juris.map((g) => T.decidiu[g.trilha]).join(' ')}{juris.some((g) => g.opcoes.some(empate)) && ` ${T.empate}`}{code === CARTOON && ` ${T.ilustrativas}`}</p>
            {historia}
          </footer>
        </section>
        {code === CARTOON && <Lovers />}
        <Troca ref={regua} atual={code} ir={ir} {...LINHA} />
      </div>
    )
  }

  const notas = [T.decidiu[opcao.trilha], empate(opcao) && T.empate, code === CARTOON && T.ilustrativas].filter(Boolean).join(' ')
  return (
    <div className="scw-pg pp-awards" data-mo-fora>
      <section className="pp-awards-tela" data-tela="" data-marca={selo} data-fundo="roxo" aria-labelledby="aw-t">
        <div className="pp-awards-lado">
          {H1}
          {edicao}
          <h2 className="scw-sr" aria-live="polite">{ed.tema}, {ed.ano}: {opcao.titulo}</h2>
          <Categorias grupos={grupos} atual={opcao} aoTrocar={escolher} tema={ed.tema} />
          {todas.length === 1 && <p className="pp-awards-unica">{T.unica}</p>}
          {code === CARTOON && <a className="pp-awards-desce" href={`#${L.ancora}`} onClick={descer}><IconeDuplo nome="pessoas" cor="currentColor" cor2="var(--aba-ic)" tamanho="var(--aba-tam)" />{L.link}<IconeSite nome="seta-direita" tamanho={18} /></a>}
          <footer>{notas && <p>{notas}</p>}{historia}</footer>
        </div>
        {palco}
        <Regua ref={regua} atual={code} ir={ir} quieta {...LINHA} />
      </section>
      {code === CARTOON && <Lovers />}
    </div>
  )
}
