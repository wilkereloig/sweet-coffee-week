/* EDIÇÕES: as telas da página. Quem abre e troca é ./index.jsx. Texto: data/conteudo/textos/edicoes.js.
   CSS: styles/paginas/edicoes.css (prefixo pp-edicoes-).

   Uma edição por vez (Wilker, 25/12). A capa é o cenário desenhado do tema, de ponta a ponta (secoes/Cenario.jsx): na
   parede calma à esquerda ficam a logo da edição (no cabeçalho), o tema, os fatos e a história; na mesa, um botão só,
   que leva aos combos ("tem 2 botões para ver os combos"). Depois, um assunto por tela.
   Computador: EdicaoAberta. Celular: EdicaoLida, lida de cima a baixo. */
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
import { cenarioDaEdicao, fotoDoPodio, instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { resolveParticipant } from '../../data/participantAssets'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { PODIOS } from '../../data/conteudo/sweetAwards'
import { TEXTOS } from '../../data/conteudo/edicoes'
import { edicaoCartoon } from '../../data/festivalFacts'
import { catsComNome } from '../sweet-awards/consulta'
import { detalhe as detalheDoAcervo, rotuloMarcas } from './acervo'
import { PADRAO, abasDe } from './abas'
import { FOTOS_EM_PE } from './secoes/partes'
import { Cenario, coresDaCapa } from './secoes/Cenario'
import { GaleriaEdicao } from './secoes/GaleriaEdicao'
import { Botao } from '../../components/pecas'
import { edicoes as T } from '../../data/conteudo/textos/edicoes.js'

const fora = { target: '_blank', rel: 'noopener noreferrer' }
/* Séries: o vermelho da logo sumia no chocolate; no bege ela aparece inteira. */
const detalhe = (code) => { const d = detalheDoAcervo(code); return code === '2021.1' ? { ...d, cor: 'bege' } : d }

/* ------------------------------------------------------- capa e história --- */
/* Só a Cartoon tem estes números publicados. A escala é a do formulário: de 5 a 10. Quantas pessoas avaliaram não entra (Wilker, 25/12). */
const br = (n) => n.value.toLocaleString('pt-BR', { minimumFractionDigits: n.decimais || 0 })
const NUMEROS = [
  { inteiro: br(edicaoCartoon.avaliacoes), frase: 'avaliações dos combos', icone: 'avaliacao', viva: 'var(--scw-laranja)' },
  { inteiro: br(edicaoCartoon.notaMedia), frase: 'de nota média, numa escala de 5 a\u00a010', icone: 'estrela', viva: 'var(--scw-amarelo)' },
]
const Numeros = () => <ul className="pp-edicoes-numeros">{NUMEROS.map((n, i) => <Dado key={n.icone} ordem={i} {...n} />)}</ul>

/* Os fatos da capa, com ícone (Wilker, 25/12: "melhorar as infors com ícones"). */
const fatosDe = (d) => [
  ['calendario', (d.periodo || '').replace(new RegExp(` de ${d.ano}$`), '')],
  ['loja', d.n != null && rotuloMarcas(d.n).replace(' ', '\u00a0')],
  ...(d.ilustrativa ? [['avaliacao', T.historia.avaliacoes(br(edicaoCartoon.avaliacoes))], ['estrela', T.historia.nota(br(edicaoCartoon.notaMedia))]] : []),
].filter(([, texto]) => texto)
const Fatos = ({ lista }) => <ul className="pp-edicoes-fatos">{lista.map(([icone, texto]) => <li key={icone}><IconeSCW nome={icone} cor="currentColor" tamanho={26} contorno />{texto}</li>)}</ul>

function Capa({ d, verCombos }) {
  const H = T.historia.porEdicao[d.code]
  const cores = coresDaCapa(d.code)
  return (
    <header id={`painel-edicao-${d.code}`} className="pp-edicoes-capa" data-tela="" data-marca={logoDaCapa(d)} style={cores}>
      <Cenario code={d.code} modo="lado" alt={H.cenario} prioridade />
      <div className="pp-edicoes-capa__texto">
        <h2 id={`ed-${d.code}-t`} tabIndex={-1}>{d.tema} <em>{d.ano}</em></h2>
        <Fatos lista={fatosDe(d)} />
        <h3>{H.titulo}</h3>
        <p>{H.texto}</p>
      </div>
      <Botao className="pp-edicoes-capa__acao" icone="combo" tamanho="abertura" tom={cores['--letra-pe'].includes('creme') ? 'creme' : 'choco'} href={`#combos-${d.code}`} onClick={verCombos}>{T.historia.botao.texto}</Botao>
    </header>
  )
}

/* -------------------------------------------------------------- combos --- */
/* A galeria é a do site. O título e a nota da Cartoon vêm do texto novo; sem nome de casa, a nota é a de sempre. */
const Combos = ({ d, celular }) => {
  const galeria = <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} code={d.code} tema={d.tema} ano={d.ano} emPe={FOTOS_EM_PE.has(d.code)} />
  return (
    <>
      <h3 id={`combos-${d.code}`} className="pp-edicoes-tit" tabIndex={-1}>{T.combos.titulo}</h3>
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
      <h3 id={`venceu-${d.code}`} className="pp-edicoes-tit" tabIndex={-1}>{T.venceu.titulo}</h3>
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
        <h3 id={`fez-${d.code}`} className="pp-edicoes-tit" tabIndex={-1}>{F.titulo}</h3>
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
        <h3 id={`lancamento-${d.code}`} className="pp-edicoes-tit" tabIndex={-1}>{L.titulo}</h3>
        <p className="scw-corpo">{L.texto}</p>
        <a className="pp-link" href={d.lancamento.instagram} {...fora}><IconeSite nome="instagram" tamanho={24} /> {L.instagram}</a>
      </div>
      <figure className="ed-lanc__tela"><video src={d.lancamento.src} poster={d.lancamento.capa} preload="none" controls playsInline aria-label={L.video(d.tema)} /></figure>
    </div>
  )
}

/* ------------------------------------------------- a edição no computador ---
   Um assunto por tela, de ponta a ponta. A logo da edição fica no cabeçalho: grande na capa, menor ao lado do título. */
const logoDaEdicao = (d) => (d.cor === 'choco' ? d.marca.logoNoEscuro : d.marca.logo)
const logoDaCapa = (d) => (coresDaCapa(d.code)['--tinta'].includes('creme') ? d.marca.logoNoEscuro : d.marca.logo) || undefined
const ESCURO = new Set(['podio', 'lancamento'])
const TITULO = { combos: 'combos', podio: 'venceu', marcas: 'fez', lancamento: 'lancamento' }

export function EdicaoAberta({ code, ir, verCombos, categoria, escolherCategoria, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const conteudo = {
    combos: () => <Combos d={d} />,
    podio: () => <Venceu d={d} categoria={categoria} escolher={escolherCategoria} navigate={navigate} />,
    marcas: () => <QuemFez d={d} navigate={navigate} />,
    lancamento: () => <Lancamento d={d} />,
  }
  return (
    <article id={`ed-${code}`} className="ed-edicao pp-edicoes-ed" data-edicao={code} data-cor={d.cor} aria-labelledby={`ed-${code}-t`}>
      <Capa d={d} verCombos={verCombos} />
      {abasDe(d).filter((a) => a !== PADRAO).map((a) => (
        <section key={a} id={`painel-${a}-${code}`} className="pp-edicoes-tela" data-assunto={a} data-tela="" data-marca={(ESCURO.has(a) ? d.marca.logoNoEscuro : d.marca.logo) || undefined} data-marca-menor="" aria-labelledby={`${TITULO[a]}-${code}`}>
          <div className={`ed-painel is-${a}${a === 'marcas' && d.parceiros ? ' is-par' : ''}`}>{conteudo[a]()}</div>
        </section>
      ))}
      <Vizinhas d={d} ir={ir} />
    </article>
  )
}

/* O fim da leitura: a edição seguinte, no cenário dela, e a anterior ao lado. */
function Vizinhas({ d, ir }) {
  const portas = [[d.anterior, T.historia.portaAnterior, '', 'seta-esquerda'], [d.proxima, T.historia.portaProxima, ' is-proxima', 'seta-direita']].filter(([e]) => e)
  return (
    <nav className="pp-edicoes-vizinhas" data-tela="" aria-label={T.historia.outras}>
      <ul data-so={portas.length === 1 ? '' : undefined}>
        {portas.map(([e, frase, classe, seta]) => {
          const modo = classe || portas.length === 1 ? 'lado' : 'topo' // a porta estreita usa o cenário em pé
          return (
            <li key={e.code} className={`pp-edicoes-porta${classe}`} style={coresDaCapa(e.code)}>
              <a href={`/edicoes/${e.code}`} onClick={ir(e.code)}>
                <img src={cenarioDaEdicao(e.code, modo)} alt="" loading="lazy" decoding="async" />
                <span><i>{classe ? <>{frase} <IconeSite nome={seta} tamanho={26} /></> : <><IconeSite nome={seta} tamanho={26} /> {frase}</>}</i><b>{e.tema} <em>{e.ano}</em></b></span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/* ------------------------------------------------------ a edição no celular --- */
export function EdicaoLida({ code, ir, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const H = T.historia.porEdicao[code]
  const premiada = premiosDe(code)?.cats.length > 0
  const logo = logoDaEdicao(d)
  return (
    <article id={`ed-${code}`} className="ed-edicao ed-lida pp-edicoes-lida" data-tela="" data-edicao={code} data-cor={d.cor} style={coresDaCapa(code)} aria-labelledby={`ed-${code}-t`}>
      <header className="pp-edicoes-lida__capa">
        <Cenario code={code} modo="topo" alt={H.cenario} prioridade />
        <div className="pp-edicoes-lida__quem">
          {logo && <img src={logo} alt="" decoding="async" />}
          <h2 id={`ed-${code}-t`} tabIndex={-1}>{d.tema} <em>{d.ano}</em></h2>
          <Fatos lista={fatosDe(d).slice(0, 2)} />
        </div>
      </header>
      <section className="pp-edicoes-parte is-edicao" id={`painel-edicao-${code}`} data-parada="" aria-labelledby={`historia-${code}`}>
        <h3 id={`historia-${code}`} className="pp-edicoes-tit is-historia">{H.titulo}</h3>
        <p className="pp-edicoes-texto">{H.texto}</p>
        {d.ilustrativa && <Numeros />}
      </section>
      <section className="pp-edicoes-parte is-combos" id={`painel-combos-${code}`} data-parada="" aria-labelledby={`combos-${code}`}><Combos d={d} celular /></section>
      {premiada && <section className="pp-edicoes-parte is-podio" id={`painel-podio-${code}`} data-parada="" aria-labelledby={`venceu-${code}`}><VenceuLista d={d} navigate={navigate} /></section>}
      <section className="pp-edicoes-parte is-marcas" id={`painel-marcas-${code}`} aria-labelledby={`fez-${code}`}><QuemFez d={d} celular navigate={navigate} /></section>
      {d.lancamento && <section className="pp-edicoes-parte is-lancamento" id={`painel-lancamento-${code}`} aria-label={TEXTOS.lancamento.titulo}><Lancamento d={d} /></section>}
      <nav className="pp-edicoes-vizinhas" aria-label={T.historia.outras}>
        <ul>
          {[[d.anterior, T.historia.portaAnterior], [d.proxima, T.historia.portaProxima]].filter(([e]) => e).map(([e, frase]) => (
            <li key={e.code}><a href={`/edicoes/${e.code}`} onClick={ir(e.code)}><figure><img src={cenarioDaEdicao(e.code, 'mini')} alt="" width="480" height="360" loading="lazy" decoding="async" /></figure><span>{frase}<b>{e.tema} <em>{e.ano}</em></b></span></a></li>
          ))}
        </ul>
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
