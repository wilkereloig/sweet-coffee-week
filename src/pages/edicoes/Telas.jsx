/* EDIÇÕES: as telas da página. Quem navega entre elas é ./index.jsx. Texto: data/conteudo/textos/edicoes.js.
   CSS: styles/paginas/edicoes.css (prefixo pp-edicoes-).

   Abertura: álbum com uma foto por edição, as cinco mais novas maiores, as 17 na mesma tela. A régua dos anos só entra
   depois dela, porque ali o álbum já faz o mesmo papel.
   Computador: uma tela por edição, como hoje. O painel da cor diz qual é e traz as abas; a capa tem três arranjos (CAPAS).
   Celular: a abertura e uma edição por vez, lida de cima a baixo, sem aba.

   Do site atual, sem mudança: Regua, GaleriaEdicao (trilho e card), Podio, GradeCreditos e os dados de src/pages/edicoes. */
import React from 'react'
import '../../styles/scw-edicoes.css'
import '../../styles/scw-edicoes-linha.css'
import '../../styles/telas/edicoes.css'
import '../../styles/telas/edicoes-celular.css'
import '../../styles/paginas/edicoes.css'
import IconeSCW from '../../components/IconeSCW'
import IconeSite from '../../components/IconeSite'
import { FotoAcervo } from '../../components/FotoAcervo'
import { Dado } from '../../components/blocos/Dado'
import { Podio } from '../../components/blocos/Podio'
import { GradeCreditos } from '../../components/blocos/Creditos'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { editionCombos, editionPhotos, fotoDoPodio, instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { resolveParticipant } from '../../data/participantAssets'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { PODIOS } from '../../data/conteudo/sweetAwards'
import { PAGINA, TEXTOS } from '../../data/conteudo/edicoes'
import { edicaoCartoon } from '../../data/festivalFacts'
import { semEncaixe } from '../../hooks/semEncaixe'
import { catsComNome } from '../sweet-awards/consulta'
import { EDICOES, detalhe as detalheDoAcervo, fichaCurta } from './acervo'
import { PADRAO, abasDe, destinoDe, enderecoDe } from './abas'
import { FOTOS_EM_PE } from './secoes/partes'
import { GaleriaEdicao } from './secoes/GaleriaEdicao'
import { useCelular } from './useCelular'
import { Botao } from '../../components/pecas'
import { edicoes as T } from '../../data/conteudo/textos/edicoes.js'

const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const fora = { target: '_blank', rel: 'noopener noreferrer' }
/* "33 marcas" não se separa na quebra de linha. */
/* Séries: o vermelho da logo sumia no chocolate; no bege ela aparece inteira. */
const detalhe = (code) => { const d = detalheDoAcervo(code); return code === '2021.1' ? { ...d, cor: 'bege' } : d }
const partes = (d) => fichaCurta(d).replace(/(\d) (?=marcas|de )/g, '$1\u00a0').split(' · ')
const Ficha = ({ d }) => { const l = partes(d), dois = /edição/.test(l[0]); return <p className="pp-edicoes-ficha">{dois && <span>{l.shift()}</span>}<span>{l.join(' · ')}</span></p> }
const prende = (v, a, b) => Math.min(b, Math.max(a, v))

/* ------------------------------------------------------------- as fotos ---
   Tudo do acervo da própria edição. `reg` = registro numerado; `combo` = o combo de uma casa. */
const reg = (code, n, position) => ({ ...editionPhotos(code)[n - 1], ...(position && { position }) })
const combo = (code, parte, position) => ({ ...editionCombos(code).find((f) => f.src.includes(parte)), ...(position && { position }) })

/* A foto de cada edição no álbum, da mais nova à estreia. */
const ALBUM = {
  '2026.2': combo('2026.2', 'casa-1190', '50% 66%'),
  '2026.1': combo('2026.1', 'paneer-patisserie', '50% 60%'),
  '2025': reg('2025', 7, '50% 70%'),
  '2024': reg('2024', 3, '50% 60%'),
  '2023': reg('2023', 6, '50% 60%'),
  '2022': reg('2022', 7, '50% 66%'),
  '2021.2': combo('2021.2', 'bell-s-cafe', '50% 60%'),
  '2021.1': combo('2021.1', 'lulu-cafe', '50% 60%'),
  '2020.2': reg('2020.2', 6, '50% 60%'),
  '2020.1': reg('2020.1', 1, '50% 60%'),
  '2019.2': reg('2019.2', 12, '50% 60%'),
  '2019.1': combo('2019.1', 'sodie-doces', '50% 60%'),
  '2018.2': reg('2018.2', 2, '50% 60%'),
  '2018.1': reg('2018.1', 5, '50% 60%'),
  '2017.2': reg('2017.2', 8, '50% 60%'),
  '2017.1': reg('2017.1', 4, '50% 60%'),
  '2016': reg('2016', 5, '50% 60%'),
}

/* A capa de cada edição, em três arranjos, pelo formato das fotos que ela tem. Nunca o mesmo em duas edições seguidas.
   alta  = foto em pé, de cima a baixo, texto ao lado
   larga = foto deitada, de ponta a ponta, texto em cima
   par   = uma em pé e uma deitada */
const CAPAS = {
  '2016': ['larga', reg('2016', 2), reg('2016', 8)],
  '2017.1': ['alta', reg('2017.1', 2), reg('2017.1', 9)],
  '2017.2': ['larga', reg('2017.2', 2, '50% 82%')],
  '2018.1': ['par', combo('2018.1', 'realize-gourmet', '3% 50%'), combo('2018.1', 'chapelatto', '50% 88%')],
  '2018.2': ['alta', reg('2018.2', 9)],
  '2019.1': ['larga', reg('2019.1', 3, '50% 88%')],
  '2019.2': ['par', combo('2019.2', 'paneer-patisserie', '50% 60%'), combo('2019.2', 'jana-s-cakes')],
  '2020.1': ['larga', reg('2020.1', 5, '50% 70%')],
  '2020.2': ['par', reg('2020.2', 8), reg('2020.2', 11)],
  '2021.1': ['alta', combo('2021.1', 'rafaela-fontes', '50% 92%')],
  '2021.2': ['larga', combo('2021.2', 'da-terra', '50% 74%')],
  '2022': ['alta', combo('2022', 'douce-di-maria', '50% 100%')],
  '2023': ['par', reg('2023', 5), combo('2023', 'douce-di-maria')],
  '2024': ['larga', combo('2024', 'caramel-healthy-food', '50% 70%')],
  '2025': ['par', reg('2025', 12), combo('2025', 'aroma-cafe')],
  '2026.1': ['larga', reg('2026.1', 3, '50% 72%')],
  '2026.2': ['alta', combo('2026.2', 'vivianne-castro', '50% 58%')],
}

/* ------------------------------------------------------------- abertura --- */
export function Abertura({ ir }) {
  const A = T.abertura
  const ultima = EDICOES[EDICOES.length - 1]
  /* Celular em pé: título e a mais nova, as quatro seguintes, as doze antigas em três colunas. Três telas. */
  const paradas = matchMedia('(max-width: 599px)').matches ? [1, 5] : []
  return (
    <section className="pp-edicoes-abre" data-tela="" data-sem-base="" data-fundo="choco" aria-labelledby="pp-edicoes-t">
      <div className="pp-edicoes-abre__texto">
        <h1 id="pp-edicoes-t" tabIndex={-1}>{A.partes.antes}<em>{A.partes.destaque}</em>{A.partes.depois}</h1>
        <p>{A.apoio}</p>
        <Botao icone="edicao" destino="edicoes" tamanho="abertura" href={`/edicoes/${ultima.code}`} onClick={ir(ultima.code)}>{A.botao.texto}</Botao>
      </div>
      <ol className="pp-edicoes-album" aria-label={A.leitor.grade}>
        {EDICOES.slice().reverse().map((e, i) => (
          <li key={e.code} style={{ '--i': i }} data-parada={paradas.includes(i) ? '' : undefined} className={i === 0 ? 'is-maior' : i < 5 ? 'is-grande' : undefined}>
            <a href={`/edicoes/${e.code}`} onClick={ir(e.code)} aria-label={A.leitor.cartao(e.tema, e.ano)}>
              <figure><FotoAcervo foto={ALBUM[e.code]} papel={i < 5 ? 'cartao' : 'miniatura'} alt="" prioridade={i < 7} /></figure>
              <b>{e.ano}</b>
              <span>{e.tema}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ------------------------------------------------------- capa e história --- */
/* Só a Cartoon tem estes números publicados. A escala é a do formulário: de 5 a 10. */
const br = (n) => n.value.toLocaleString('pt-BR', { minimumFractionDigits: n.decimais || 0 })
const NUMEROS = [
  { inteiro: br(edicaoCartoon.avaliacoes), frase: 'avaliações dos combos', icone: 'avaliacao', viva: 'var(--scw-laranja)' },
  { inteiro: br(edicaoCartoon.avaliadores), frase: 'pessoas avaliaram', icone: 'pessoas', viva: 'var(--scw-magenta)' },
  { inteiro: br(edicaoCartoon.notaMedia), frase: 'de nota média, numa escala de 5 a\u00a010', icone: 'estrela', viva: 'var(--scw-amarelo)' },
]
const Numeros = () => <ul className="pp-edicoes-numeros">{NUMEROS.map((n, i) => <Dado key={n.icone} ordem={i} {...n} />)}</ul>

function Fotos({ d, fotos, prioridade }) {
  return fotos.map((f, i) => (
    <figure key={f.src} className={`pp-edicoes-capa__foto is-${i + 1}`}>
      <FotoAcervo foto={f} papel="cheia" prioridade={prioridade} alt={T.historia.leitor.capa(d.tema, d.ano)} />
    </figure>
  ))
}

function Capa({ d, verCombos }) {
  const [jeito, ...fotos] = CAPAS[d.code]
  const H = T.historia.porEdicao[d.code]
  return (
    <div className={`pp-edicoes-capa is-${jeito}${jeito !== 'par' && fotos.length > 1 ? ' is-dupla' : ''}`} style={{ '--razao': FOTOS_EM_PE.has(d.code) && d.ilustrativa ? 0.8 : 0.667 }}>
      <div className="pp-edicoes-capa__texto">
        <h3>{H.titulo}</h3>
        <p>{H.texto}</p>
        {d.ilustrativa && <Numeros />}
        <Botao icone="combo" tamanho="faixa" tom="choco" href={`#combos-${d.code}`} onClick={verCombos}>{T.historia.botao.texto}</Botao>
      </div>
      <Fotos d={d} fotos={fotos} />
    </div>
  )
}

/* -------------------------------------------------------------- combos --- */
/* A galeria é a do site. O título e a nota da Cartoon vêm do texto novo; sem nome de casa, a nota é a de sempre. */
const Combos = ({ d, celular }) => {
  const galeria = <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} code={d.code} tema={d.tema} ano={d.ano} emPe={FOTOS_EM_PE.has(d.code)} />
  return (
    <>
      <h3 id={`combos-${d.code}`} className="pp-edicoes-tit">{T.combos.titulo}</h3>
      {celular
        /* <figure>: para as paradas, galeria e nota são uma peça só. */
        ? <figure className={`pp-edicoes-gal${d.porMarca ? '' : ' is-sem-nome'}`}>{galeria}{d.ilustrativa && <figcaption className="pp-edicoes-nota">{T.combos.nota}</figcaption>}</figure>
        : <>{galeria}{d.ilustrativa && <p className="pp-edicoes-nota">{T.combos.nota}</p>}</>}
    </>
  )
}

/* -------------------------------------------------------------- venceu --- */
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
const premiosDe = (code) => AWARDS_DADOS.edicoes.find((e) => e.code === code)
const doJuri = (c) => (c.trilha === 'juri_tecnico' ? 0 : 1)

const PodioInteiro = ({ code, navigate, ...resto }) => (
  <Botao icone="trofeu" tamanho="faixa" destino="awards" href={T.venceu.botao.para(code)} onClick={(e) => { e.preventDefault(); navigate(T.venceu.botao.para(code)) }} {...resto}>{T.venceu.botao.texto}</Botao>
)

function Venceu({ d, categoria, escolher, navigate }) {
  const premios = premiosDe(d.code)
  const duas = premios.cats.some((c) => c.trilha === 'juri_tecnico')
  const cats = catsComNome(premios.cats)
  if (duas) cats.sort((a, b) => doJuri(a) - doJuri(b))
  return (
    <>
      <h3 className="pp-edicoes-tit">{T.venceu.titulo}</h3>
      <Podio cats={cats} categorias={CATEGORIAS} trilhas={duas ? PODIOS.trilhas : {}} chave={d.code} pedida={categoria} aoEscolher={escolher}
        quadro emPe={d.code === '2026.2'} fotoDe={(cat, marca) => fotoDoPodio(d.code, cat.nome, marca)} logoDe={logoDaMarca}
        nota={premios.mencao && <p className="pp-edicoes-mencao"><b>{PODIOS.mencao(premios.mencao.categoria)}</b> {premios.mencao.nomes.join(', ')}.</p>}
        acao={<PodioInteiro code={d.code} navigate={navigate} />} />
    </>
  )
}

/* No celular: categoria e quem ficou em 1º. O pódio inteiro mora em Sweet Awards. */
function VenceuLista({ d, navigate }) {
  const premios = premiosDe(d.code)
  const cats = catsComNome(premios.cats)
  const grupos = ['juri_tecnico', 'sweet_lovers'].map((t) => [t, cats.filter((c) => (c.trilha || 'sweet_lovers') === t)]).filter(([, l]) => l.length)
  return (
    <>
      <h3 id={`venceu-${d.code}`} className="pp-edicoes-tit">{T.venceu.titulo}</h3>
      {grupos.map(([t, lista], i) => (
        <table key={t} className="pp-edicoes-lista" data-parada={i ? '' : undefined}>
          {grupos.length > 1 && <caption>{PODIOS.trilhas[t]}</caption>}
          <thead className="scw-sr"><tr><th scope="col">{T.venceu.colunas.categoria}</th><th scope="col">{T.venceu.colunas.casa}</th></tr></thead>
          <tbody>
            {lista.map((c) => (
              <tr key={c.nome}><th scope="row">{(CATEGORIAS[c.nome] || [c.nome.replace(/^Melhor\s+/, '')])[0]}</th><td>{c.pod.find((p) => p.pos === 1)?.nomes.join(' e ')}</td></tr>
            ))}
          </tbody>
        </table>
      ))}
      <PodioInteiro code={d.code} navigate={navigate} tamanho="padrao" />
    </>
  )
}

/* ------------------------------------------------------------ quem fez ---
   Todas as casas de uma vez, como na escalação de um festival. No computador o corpo da letra é o maior que cabe na
   tela. Logo só nas duas edições em que o acervo liga marca e edição; nas outras, o nome. */
const LOGO_DE = { '2026.1': (nome) => resolveParticipant(nome).logo, '2026.2': logoDaMarca }

function Casas({ d, celular }) {
  const lista = React.useRef(null)
  const logo = LOGO_DE[d.code]
  React.useLayoutEffect(() => {
    const ul = lista.current
    const caixa = ul?.parentElement
    if (!ul || celular || logo) return undefined
    const caber = () => {
      if (!caixa.clientHeight) return
      let [a, b] = [15, 48]
      const serve = (n) => { ul.style.fontSize = `${n}px`; return ul.scrollHeight <= caixa.clientHeight }
      while (b - a > 0.4) { const m = (a + b) / 2; if (serve(m)) a = m; else b = m }
      ul.style.fontSize = `${a}px`
    }
    caber()
    /* A lista também é medida: quando a Nexa Text chega, ela muda de altura e a conta é refeita. */
    let pedido = 0
    const o = new ResizeObserver(() => { cancelAnimationFrame(pedido); pedido = requestAnimationFrame(caber) })
    o.observe(caixa); o.observe(ul)
    return () => { o.disconnect(); cancelAnimationFrame(pedido) }
  }, [celular, logo])
  if (!d.participantes.length) return <p className="pp-edicoes-nota">{TEXTOS.marcasPendentes}</p>
  return (
    <div className="pp-edicoes-casas__caixa">
      <ul ref={lista} className={`pp-edicoes-casas${logo ? ' tem-logo' : ''}`} style={{ '--n': d.participantes.length }}>
        {d.participantes.map((nome) => {
          const ig = instagramDaMarca(nome)
          const quem = <>{logo && <img src={logo(nome)} alt="" width="320" height="320" loading="lazy" decoding="async" />}<span>{nome}</span></>
          return <li key={nome}>{ig ? <a href={ig.href} {...fora}>{quem}<span className="scw-sr"> no Instagram, {ig.arroba}</span></a> : <span className="pp-edicoes-casas__so">{quem}</span>}</li>
        })}
      </ul>
    </div>
  )
}

function QuemFez({ d, celular, navigate }) {
  const P = d.parceiros
  const F = T.quemFez
  const patrocinar = <a className="pp-link" href={F.link.para} onClick={(e) => { e.preventDefault(); navigate(F.link.para) }}>{F.link.texto}</a>
  const um = P && P.grupos.reduce((n, g) => n + g.marcas.length, 0) === 1
  return (
    <>
      <div className="pp-edicoes-fez">
        <h3 id={`fez-${d.code}`} className="pp-edicoes-tit">{F.titulo}</h3>
        <Casas d={d} celular={celular} />
        {!P && patrocinar}
      </div>
      {P && (
        <div data-parada={celular && LOGO_DE[d.code] ? '' : undefined} className={`pp-edicoes-apoio ed-apoiou${P.foto ? ' tem-foto' : ''}${um ? ' is-uma' : ''}`}>
          <h4>{F.apoio}</h4>
          {P.foto && <figure className="ed-foto"><FotoAcervo foto={P.foto} papel="cartao" /></figure>}
          <GradeCreditos creditos={P.grupos} className="ed-apoio" porte={celular ? 1.2 : 1.6} />
          {P.texto && <p className="ed-apoio__texto">{P.texto}{P.instagram && <a className="scw-ig" href={`https://www.instagram.com/${P.instagram}/`} {...fora}>@{P.instagram}</a>}</p>}
          {patrocinar}
        </div>
      )}
    </>
  )
}

/* ---------------------------------------------------------- lançamento --- */
function Lancamento({ d }) {
  const L = TEXTOS.lancamento
  return (
    <div className="ed-lanc pp-edicoes-lanc">
      <div className="ed-lanc__texto">
        <h3 className="pp-edicoes-tit">{L.titulo}</h3>
        <p className="scw-corpo">{L.texto}</p>
        <a className="pp-link" href={d.lancamento.instagram} {...fora}><IconeSite nome="instagram" tamanho={24} /> {L.instagram}</a>
      </div>
      <figure className="ed-lanc__tela"><video src={d.lancamento.src} poster={d.lancamento.capa} preload="none" controls playsInline aria-label={L.video(d.tema)} /></figure>
    </div>
  )
}

/* ------------------------------------------------- a edição no computador --- */
const DESENHO = { edicao: 'laco', combos: 'combo', fotos: 'foto', podio: 'trofeu', marcas: 'loja', lancamento: 'play' }
const NOME = { ...Object.fromEntries(Object.entries(PAGINA.abas).map(([k, [v]]) => [k, v])), marcas: 'Quem fez' }
const PASSO = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
const logoDaEdicao = (d) => (d.cor === 'choco' ? d.marca.logoNoEscuro : d.marca.logo)

export const Edicao = React.memo(function Edicao({ code, aba: pedida, trocar, categoria, escolherCategoria, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const abas = abasDe(d)
  const aba = abas.includes(pedida) ? pedida : abas[0]
  const [mexeu, setMexeu] = React.useState(false)
  const viu = React.useRef(new Set())
  viu.current.add(aba)
  const abrir = (nova) => { setMexeu(true); trocar(code, nova) }
  const tecla = (e) => {
    const i = abas.indexOf(aba)
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? abas.length - 1 : PASSO[e.key] ? (i + PASSO[e.key] + abas.length) % abas.length : -1
    if (n < 0 || e.altKey || e.ctrlKey || e.metaKey) return
    e.preventDefault()
    abrir(abas[n])
    e.currentTarget.children[n].focus({ preventScroll: true })
  }
  const verCombos = (e) => { e.preventDefault(); abrir('combos'); document.getElementById(`aba-combos-${code}`).focus({ preventScroll: true }) }
  const conteudo = {
    edicao: () => <Capa d={d} verCombos={verCombos} />,
    combos: () => viu.current.has('combos') && <Combos d={d} />,
    podio: () => <Venceu d={d} categoria={categoria} escolher={escolherCategoria} navigate={navigate} />,
    marcas: () => <QuemFez d={d} navigate={navigate} />,
    lancamento: () => aba === 'lancamento' && <Lancamento d={d} />,
  }
  const logo = logoDaEdicao(d)
  return (
    <article id={`ed-${code}`} className="ed-edicao ed-porta pp-edicoes-ed" data-tela="" data-marca={logo || undefined} data-edicao={code} data-cor={d.cor} data-aba={aba} aria-labelledby={`ed-${code}-t`}>
      <div className="pp-edicoes-lado">
        <header>
          <p className="pp-edicoes-ano">{d.ano}</p>
          <h2 id={`ed-${code}-t`} tabIndex={-1}>{d.tema}</h2>
          <Ficha d={d} />
        </header>
        <div className="ed-abas-ed" role="tablist" aria-label={PAGINA.linha.abas(d.tema)} aria-orientation="vertical" onKeyDown={tecla}>
          {abas.map((a) => {
            const chave = a === 'combos' && !d.porMarca ? 'fotos' : a
            const ativa = a === aba
            return (
              <button key={a} type="button" role="tab" id={`aba-${a}-${code}`} aria-controls={`painel-${a}-${code}`} aria-selected={ativa} tabIndex={ativa ? 0 : -1} className="ed-aba" onClick={() => abrir(a)}>
                <IconeSCW nome={DESENHO[chave]} cor="currentColor" tamanho={28} contorno={!ativa} />
                <span>{NOME[chave]}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="ed-palco" data-trocou={mexeu ? '' : undefined}>
        {abas.map((a) => (
          <div key={a} role="tabpanel" id={`painel-${a}-${code}`} aria-labelledby={`aba-${a}-${code}`} hidden={a !== aba} className={`ed-painel is-${a}${a === 'marcas' && d.parceiros ? ' is-par' : ''}`}>
            {conteudo[a]()}
          </div>
        ))}
      </div>
    </article>
  )
})

/* ------------------------------------------------------ a edição no celular --- */
export function EdicaoLida({ code, ir, aoTopo, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const [jeito, ...fotos] = CAPAS[code]
  const H = T.historia.porEdicao[code]
  const capa = [fotos[jeito === 'par' ? 1 : 0]]
  const premiada = premiosDe(code)?.cats.length > 0
  const logo = logoDaEdicao(d)
  return (
    <article id={`ed-${code}`} className="ed-edicao ed-lida pp-edicoes-lida" data-tela="" data-edicao={code} data-cor={d.cor} aria-labelledby={`ed-${code}-t`}>
      <div className="pp-edicoes-lida__abre">
      <header className="pp-edicoes-lida__capa">
        <div className="pp-edicoes-lida__quem">
          <p className="pp-edicoes-ano">{d.ano}</p>
          {logo && <img src={logo} alt="" decoding="async" />}
          <h2 id={`ed-${code}-t`} tabIndex={-1}>{d.tema}</h2>
          <Ficha d={d} />
        </div>
        <div className="pp-edicoes-lida__foto"><Fotos d={d} fotos={capa} prioridade /></div>
      </header>
      <section className="pp-edicoes-parte is-edicao" id={`painel-edicao-${code}`} aria-labelledby={`historia-${code}`}>
        <h3 id={`historia-${code}`} className="pp-edicoes-tit is-historia">{H.titulo}</h3>
        <p className="pp-edicoes-texto">{H.texto}</p>
        {d.ilustrativa && <Numeros />}
      </section>
      </div>
      <section className="pp-edicoes-parte is-combos" id={`painel-combos-${code}`} data-parada="" aria-labelledby={`combos-${code}`}><Combos d={d} celular /></section>
      {premiada && <section className="pp-edicoes-parte is-podio" id={`painel-podio-${code}`} data-parada="" aria-labelledby={`venceu-${code}`}><VenceuLista d={d} navigate={navigate} /></section>}
      <section className="pp-edicoes-parte is-marcas" id={`painel-marcas-${code}`} aria-labelledby={`fez-${code}`}><QuemFez d={d} celular navigate={navigate} /></section>
      {d.lancamento && <section className="pp-edicoes-parte is-lancamento" id={`painel-lancamento-${code}`} aria-label={TEXTOS.lancamento.titulo}><Lancamento d={d} /></section>}
      <nav className="pp-edicoes-vizinhas" aria-label="Outras edições">
        <ul>
          {[[d.anterior, T.historia.anterior], [d.proxima, T.historia.proxima]].filter(([e]) => e).map(([e, frase]) => (
            <li key={e.code}><a href={`/edicoes/${e.code}`} onClick={ir(e.code)}><figure><FotoAcervo foto={ALBUM[e.code]} papel="cartao" alt="" /></figure><span>{frase(e.tema)}</span></a></li>
          ))}
        </ul>
        <a className="pp-link" href="/edicoes" onClick={aoTopo}>{PAGINA.celular.todas(EDICOES.length)}</a>
      </nav>
    </article>
  )
}

/* --------------------------------------------------------------- fecho --- */
const FOTO_FECHO = { src: '/images/lovers-publico/08.jpg', alt: 'Quatro Sweet Lovers sorriem à mesa com os combos da edição Lovers', position: '50% 60%' } // a de participantes-lojas/17 tinha personagem de terceiro em destaque
export function Fecho({ navigate }) {
  const F = T.fecho
  const go = (para) => (e) => { e.preventDefault(); navigate(para) }
  return (
    <section className="pp-edicoes-fecho" data-tela="" data-fundo="laranja" aria-labelledby="pp-edicoes-fecho-t">
      <div>
        <h2 id="pp-edicoes-fecho-t">{F.titulo}</h2>
        <p>{F.apoio}</p>
        <Botao icone="lapis" destino="contato" tamanho="abertura" href={F.botao.para} onClick={go(F.botao.para)}>{F.botao.texto}</Botao>
        <a className="pp-link" href={F.link.para} onClick={go(F.link.para)}>{F.link.texto}</a>
      </div>
      <figure><FotoAcervo foto={FOTO_FECHO} papel="cheia" /></figure>
    </section>
  )
}
