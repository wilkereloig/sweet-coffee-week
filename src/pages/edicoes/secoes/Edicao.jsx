import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Podio } from '../../../components/blocos/Podio'
import { GradeCreditos } from '../../../components/blocos/Creditos'
import { AWARDS_DADOS } from '../../../data/handoff/awardsData'
import { fotoDoPodio, logoDaMarca } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../../data/conteudo/home'
import { PODIOS } from '../../../data/conteudo/sweetAwards'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { catsComNome } from '../../sweet-awards/consulta'
import { detalhe, rotuloMarcas } from '../acervo'
import { abasDe } from '../abas'
import { useCelular } from '../useCelular'
import { AEdicao } from './AEdicao'
import { GaleriaEdicao } from './GaleriaEdicao'
import { Participantes } from './Participantes'
import { Lancamento } from './Lancamento'

/*
 * UMA EDIÇÃO = UMA TELA (Wilker, 24/12/2026: "tem que encaixar na mesma tela que
 * a pessoa está vendo um jeito de ela também trocar"). O painel da cor da edição
 * diz qual é e traz as abas; o conteúdo troca ao lado (no celular, embaixo), sem
 * rolar a página nem mudar a altura da tela.
 *
 * Quem guarda a aba aberta é a página (index.jsx), que a põe no endereço.
 * Leve de propósito: são 17 na página. Só a aba aberta monta galeria e vídeo; o
 * texto das fechadas fica no HTML, com `hidden` (fora do foco e do leitor).
 *
 * Ao entrar na tela a edição se apresenta: o ano chega grande e a foto cresce
 * (`.is-aberta`, posta por index.jsx).
 */
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
/* Edições fotografadas em pé: palco 4:5. As outras são deitadas (3:2): palco 5:4. */
const FOTOS_EM_PE = new Set(['2021.1', '2022', '2026.2'])
const DESENHO = { edicao: 'laco', combos: 'combo', fotos: 'foto', podio: 'trofeu', marcas: 'loja', lancamento: 'play' }
const PASSO = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

function Apoio({ P, porte }) {
  const total = P.grupos.reduce((n, g) => n + g.marcas.length, 0)
  return (
    <div className={`ed-apoiou${P.foto ? ' tem-foto' : ''}${total === 1 ? ' is-uma' : ''}`}>
      <h3 className="scw-h2">{PAGINA.detalhe.apoiou}</h3>
      {P.foto && <figure className="ed-foto"><FotoAcervo foto={P.foto} papel="cartao" /></figure>}
      <GradeCreditos creditos={P.grupos} className="ed-apoio" porte={porte} />
      {P.texto && (
        <p className="ed-apoio__texto">
          {P.texto}
          {P.instagram && <a className="scw-ig" href={`https://www.instagram.com/${P.instagram}/`} target="_blank" rel="noopener noreferrer">@{P.instagram}</a>}
        </p>
      )}
    </div>
  )
}

/* Computador: marcas e apoio lado a lado. Celular: um de cada vez, com o botão em cima. */
function Marcas({ d, celular }) {
  const [apoio, setApoio] = React.useState(false)
  const P = d.parceiros
  const lista = <Participantes participantes={d.participantes} n={d.n} code={d.code} />
  if (!P) return lista
  if (!celular) return <>{lista}<Apoio P={P} porte={1.6} /></>
  return (
    <>
      <div className="ed-troca" role="group" aria-label={PAGINA.abas.marcas[0]}>
        <button type="button" aria-pressed={!apoio} onClick={() => setApoio(false)}>{d.n != null ? rotuloMarcas(d.n) : PAGINA.abas.marcas[0]}</button>
        <button type="button" aria-pressed={apoio} onClick={() => setApoio(true)}>{PAGINA.detalhe.apoiaram}</button>
      </div>
      <div className="ed-troca__um" hidden={apoio}>{lista}</div>
      <div className="ed-troca__um" hidden={!apoio}><Apoio P={P} porte={1.2} /></div>
    </>
  )
}

function QuemVenceu({ d, awards, categoria, escolher }) {
  const duasTrilhas = awards.cats.some((c) => c.trilha === 'juri_tecnico')
  /* Duas trilhas: as categorias do júri juntas, depois as do público. */
  const cats = catsComNome(awards.cats)
  if (duasTrilhas) cats.sort((a, b) => (a.trilha === 'juri_tecnico' ? 0 : 1) - (b.trilha === 'juri_tecnico' ? 0 : 1))
  return (
    <>
      <Podio
        cats={cats}
        categorias={CATEGORIAS}
        trilhas={duasTrilhas ? PODIOS.trilhas : {}}
        chave={d.code}
        pedida={categoria}
        aoEscolher={escolher}
        deitado={d.code !== '2026.2'}
        fotoDe={(cat, marca) => fotoDoPodio(d.code, cat.nome, marca)}
        logoDe={logoDaMarca}
      />
      {awards.mencao && <p className="ed-nota"><b>{PODIOS.mencao(awards.mencao.categoria)}</b> {awards.mencao.nomes.join(', ')}.</p>}
    </>
  )
}

export const Edicao = React.memo(function Edicao({ code, aba: pedida, trocar, categoria, escolherCategoria, ir, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const celular = useCelular()
  const abas = abasDe(d)
  const aba = abas.includes(pedida) ? pedida : abas[0]
  const [mexeu, setMexeu] = React.useState(false)       // a entrada do conteúdo só anima em troca
  const viuCombos = React.useRef(false)                 // aberta uma vez, a galeria fica onde a pessoa parou
  if (aba === 'combos') viuCombos.current = true

  const abrir = (nova) => { setMexeu(true); trocar(code, nova) }
  const tecla = (e) => {
    const i = abas.indexOf(aba)
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? abas.length - 1 : PASSO[e.key] ? (i + PASSO[e.key] + abas.length) % abas.length : -1
    if (n < 0 || e.altKey || e.ctrlKey || e.metaKey) return
    e.preventDefault()
    abrir(abas[n])
    e.currentTarget.children[n].focus({ preventScroll: true })
  }

  const conteudo = {
    edicao: () => <AEdicao d={d} celular={celular} ir={ir} navigate={navigate} />,
    combos: () => viuCombos.current && <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} code={code} tema={d.tema} ano={d.ano} ilustrativa={d.ilustrativa} emPe={FOTOS_EM_PE.has(code)} />,
    podio: () => <QuemVenceu d={d} awards={AWARDS_DADOS.edicoes.find((e) => e.code === code)} categoria={categoria} escolher={escolherCategoria} />,
    marcas: () => <Marcas d={d} celular={celular} />,
    lancamento: () => <Lancamento video={d.lancamento} tema={d.tema} aberta={aba === 'lancamento'} />,
  }

  return (
    <article id={`ed-${code}`} className="ed-edicao ed-porta" data-tela="" data-marca={(d.cor === 'choco' ? d.marca.logoNoEscuro : d.marca.logo) || undefined} data-edicao={code} data-cor={d.cor} data-aba={aba} aria-labelledby={`ed-${code}-t`}>
      <div className="ed-lado">
        <header className="ed-lado__quem">
          <p className="ed-porta__ano">{d.ano}</p>
          {d.marca.logo && <img className="ed-lado__selo" src={d.cor === 'choco' ? d.marca.logoNoEscuro : d.marca.logo} alt="" loading="lazy" decoding="async" />}
          <h2 id={`ed-${code}-t`} tabIndex={-1}>{d.tema}</h2>
          <p className="ed-porta__ficha"><span>{d.periodo}</span><span className="ed-lado__vez">{d.identificacao}{!celular && d.n != null ? ` · ${rotuloMarcas(d.n)}` : ''}</span></p>
          {!celular && <p className="ed-porta__lead">{d.narrativa.lead}</p>}
        </header>
        <div className="ed-abas-ed" role="tablist" aria-label={PAGINA.linha.abas(d.tema)} aria-orientation={celular ? 'horizontal' : 'vertical'} onKeyDown={tecla} style={{ '--n': abas.length }}>
          {abas.map((a) => {
            const [nome, curto] = PAGINA.abas[a === 'combos' && !d.porMarca ? 'fotos' : a]
            const ativa = a === aba
            return (
              <button key={a} type="button" role="tab" id={`aba-${a}-${code}`} aria-controls={`painel-${a}-${code}`} aria-selected={ativa} tabIndex={ativa ? 0 : -1} aria-label={celular ? nome : undefined} className="ed-aba" onClick={() => abrir(a)}>
                <IconeSCW nome={DESENHO[a === 'combos' && !d.porMarca ? 'fotos' : a]} cor="currentColor" tamanho={celular ? 22 : 28} contorno={!ativa} />
                <span>{celular ? curto : nome}</span>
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

export default Edicao
