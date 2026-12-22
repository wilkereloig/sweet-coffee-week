import React from 'react'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Podio } from '../../../components/blocos/Podio'
import { AWARDS_DADOS } from '../../../data/handoff/awardsData'
import { fotoDoPodio, logoDaMarca } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../../data/conteudo/home'
import { PODIOS, numero } from '../../../data/conteudo/sweetAwards'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { identidade } from '../../sweet-awards/consulta'
import { EDICOES, detalhe, identificacao, rotuloMarcas } from '../acervo'
import { GaleriaEdicao } from './GaleriaEdicao'
import { Participantes } from './Participantes'
import { Lancamento } from './Lancamento'
import { Regua } from './Regua'

/*
 * A HISTÓRIA DE UMA EDIÇÃO — /edicoes/<código> (Wilker, 22/12/2026).
 *
 * Abre na mesma composição da linha do tempo (foto à esquerda, ano e tema à
 * direita) e desce em capítulos presos a uma linha: o que marcou · histórias ·
 * os combos · quem venceu · quem participou · o lançamento (se houver vídeo) ·
 * o que ficou · a edição seguinte. Capítulo sem registro não aparece.
 * A régua dos anos fica na base e troca de edição.
 *
 * Ao abrir, o foco vai para o título (o App só move o foco quando a ROTA muda,
 * e aqui a rota continua sendo 'edicoes').
 */
const D = PAGINA.detalhe
const RECENTE = EDICOES[EDICOES.length - 1].code
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
/* Números só da edição que os tem publicados (edicaoCartoon, festivalFacts). */
const NUMEROS_RECENTE = ['avaliacoes', 'avaliadores', 'notaMedia'].map(numero)
const escrito = (n) => n.valor.toLocaleString('pt-BR', { minimumFractionDigits: n.decimais || 0, maximumFractionDigits: n.decimais || 0 })

function Capitulo({ id, titulo, fundo = 'creme', className = '', children }) {
  return (
    <section id={id} className={`ed-cap ed-cap--${fundo} ${className}`.trim()} aria-labelledby={titulo ? `${id}-t` : undefined}>
      {titulo && <h2 id={`${id}-t`} className="scw-h2">{titulo}</h2>}
      {children}
    </section>
  )
}

export function Detalhe({ code, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const awards = AWARDS_DADOS.edicoes.find((e) => e.code === code)
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const lugar = EDICOES.findIndex((e) => e.code === code)
  const [marcou, ficou] = d.fotosHeroi.length > 1 ? d.fotosHeroi : [d.fotosHeroi[0], null]
  const N = d.narrativa

  React.useEffect(() => {
    document.getElementById('ed-det-titulo')?.focus({ preventScroll: true })
  }, [])

  const comecar = (e) => {
    e.preventDefault()
    document.getElementById('marcou')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const duasTrilhas = awards ? awards.cats.some((c) => c.trilha === 'juri_tecnico') : false

  return (
    <article className="scw-pg scw-pg--edicoes ed-hist" aria-labelledby="ed-det-titulo">
      <header className="ed-capa">
        <div className="ed-capa__foto"><FotoAcervo foto={d.capa} papel="cheia" prioridade /></div>
        <div className="ed-capa__texto">
          <a className="scw-saiba ed-capa__volta" href="/edicoes" onClick={ir('/edicoes')}>{D.todas}</a>
          <p className="ed-passo__ano"><b>{d.ano}</b><span>{identificacao(d)}</span></p>
          <div className="ed-passo__nome">
            {d.marca.logo && <img src={d.marca.logoNoEscuro} alt="" />}
            <h1 id="ed-det-titulo" tabIndex={-1}>{d.tema}</h1>
          </div>
          <p className="ed-passo__lead">{N.lead}</p>
          <p className="ed-passo__ficha">{d.periodo}{d.n != null ? ` · ${rotuloMarcas(d.n)}` : ''}</p>
          <Botao desenho="edicao" className="d-edicoes" href="#marcou" onClick={comecar}>{D.ler}</Botao>
        </div>
      </header>

      <Capitulo id="marcou" titulo={D.marcou} className="ed-cap--marcou">
        <p className="ed-cap__fala">{N.marco}</p>
        {marcou && <figure className="ed-cap__foto"><FotoAcervo foto={marcou} papel="cheia" /></figure>}
        {code === RECENTE && (
          <ul className="ed-cap__numeros">
            {NUMEROS_RECENTE.map((n) => <li key={n.chave}><b>{n.antes}{escrito(n)}{n.depois}</b><span>{n.mede}</span></li>)}
          </ul>
        )}
      </Capitulo>

      {d.curiosidades.length > 0 && (
        <Capitulo id="historias" titulo={D.historias} fundo="bege">
          <dl className="ed-cap__historias">
            {d.curiosidades.map((c) => <div key={c.t}><dt>{c.t}</dt><dd>{c.x}</dd></div>)}
          </dl>
        </Capitulo>
      )}

      <Capitulo id="combos" className="ed-cap--galeria">
        <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} tema={d.tema} ano={d.ano} ilustrativa={d.ilustrativa} />
      </Capitulo>

      {awards && (
        <Capitulo id="podio" titulo={D.venceu} fundo="choco">
          <Podio
            cats={awards.cats}
            categorias={CATEGORIAS}
            trilhas={duasTrilhas ? PODIOS.trilhas : {}}
            chave={code}
            fotoDe={(cat, marca) => fotoDoPodio(code, cat.nome, marca, identidade(marca))}
            logoDe={logoDaMarca}
          />
          {awards.mencao && (
            <p className="ed-cap__nota"><b>{PODIOS.mencao(awards.mencao.categoria)}</b> {awards.mencao.nomes.join(', ')}.</p>
          )}
        </Capitulo>
      )}

      <Capitulo id="marcas" fundo="bege">
        <Participantes participantes={d.participantes} n={d.n} code={d.code} />
      </Capitulo>

      {d.lancamento && <Capitulo id="lancamento" fundo="choco"><Lancamento video={d.lancamento} tema={d.tema} /></Capitulo>}

      {N.legado && (
        <Capitulo id="ficou" titulo={D.ficou} fundo="laranja" className="ed-cap--marcou">
          <p className="ed-cap__fala">{N.legado}</p>
          {ficou && <figure className="ed-cap__foto"><FotoAcervo foto={ficou} papel="cheia" /></figure>}
        </Capitulo>
      )}

      {d.proxima ? (
        <a className="ed-segue" href={`/edicoes/${d.proxima.code}`} onClick={ir(`/edicoes/${d.proxima.code}`)}>
          <span className="ed-segue__texto">
            <span className="ed-segue__frase">{D.segue}</span>
            <b>{d.proxima.ano}</b>
            <span className="ed-segue__tema">{d.proxima.tema}</span>
            <span className="scw-saiba">{D.verProxima}</span>
          </span>
          <span className="ed-segue__foto"><FotoAcervo foto={d.proxima.capa} papel="cheia" alt="" /></span>
        </a>
      ) : (
        <Capitulo id="sugestao" titulo={D.sugestao(d.tema)} fundo="laranja" className="ed-cap--fim">
          <Botao desenho="envelope" claro href="/contato" onClick={ir('/contato')}>{D.escrever}</Botao>
        </Capitulo>
      )}

      <Regua className="ed-regua--presa" atual={code} ir={(c) => ir(`/edicoes/${c}`)}
        ref={(el) => el?.style.setProperty('--p', lugar / (EDICOES.length - 1))} />
    </article>
  )
}

export default Detalhe
