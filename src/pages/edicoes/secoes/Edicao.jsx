import React from 'react'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Podio } from '../../../components/blocos/Podio'
import { AWARDS_DADOS } from '../../../data/handoff/awardsData'
import { fotoDoPodio, logoDaMarca } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../../data/conteudo/home'
import { PODIOS, numero } from '../../../data/conteudo/sweetAwards'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { catsComNome } from '../../sweet-awards/consulta'
import { EDICOES, detalhe, rotuloMarcas } from '../acervo'
import { GaleriaEdicao } from './GaleriaEdicao'
import { GradeCreditos } from '../../../components/blocos/Creditos'
import { Participantes } from './Participantes'
import { Lancamento } from './Lancamento'

/*
 * UMA EDIÇÃO INTEIRA, dentro da linha do tempo (Wilker, 22/12/2026: "na própria
 * página da linha do tempo ter todas as informações da edição").
 *
 * Porta: a tela fica presa um instante; o ano chega enorme e a foto, pequena.
 * Rolando, a foto cresce até tomar metade da tela e a edição se apresenta
 * (`--p`, de 0 a 1, escrito por index.jsx; sem movimento, já nasce em 1).
 * Depois descem os capítulos: o que marcou · histórias · os combos · quem venceu
 * · quem participou · quem apoiou · o lançamento (se houver) · o que ficou. Capítulo sem
 * registro não aparece. No fim, a porta da edição seguinte sobe por cima.
 */
const D = PAGINA.detalhe
const RECENTE = EDICOES[EDICOES.length - 1].code
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
/* Números só da edição que os tem publicados (edicaoCartoon, festivalFacts). */
/* Edições fotografadas em pé: palco quadrado. As outras são deitadas (3:2): palco 5:4. */
const FOTOS_EM_PE = new Set(['2021.1', '2022', '2026.2'])
const NUMEROS_RECENTE = ['avaliacoes', 'avaliadores', 'notaMedia'].map(numero)
const escrito = (n) => n.valor.toLocaleString('pt-BR', { minimumFractionDigits: n.decimais || 0, maximumFractionDigits: n.decimais || 0 })

function Capitulo({ id, titulo, fundo = 'creme', className = '', children }) {
  return (
    <section id={id} className={`ed-cap ed-cap--${fundo} ${className}`.trim()} aria-labelledby={titulo ? `${id}-t` : undefined}>
      {titulo && <h3 id={`${id}-t`} className="scw-h2">{titulo}</h3>}
      {children}
    </section>
  )
}

export const Edicao = React.memo(function Edicao({ code, ir, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const awards = AWARDS_DADOS.edicoes.find((e) => e.code === code)
  const [marcou, ficou] = d.fotosHeroi.length > 1 ? d.fotosHeroi : [d.fotosHeroi[0], null]
  const N = d.narrativa
  const duasTrilhas = awards ? awards.cats.some((c) => c.trilha === 'juri_tecnico') : false

  return (
    <article id={`ed-${code}`} className="ed-edicao" data-edicao={code} data-cor={d.cor} aria-labelledby={`ed-${code}-t`}>
      <header className="ed-porta">
        <div className="ed-porta__preso">
          <div className="ed-porta__texto">
            <p className="ed-porta__ano">{d.ano}</p>
            <div className="ed-porta__conta">
              <p className="ed-porta__vez">{d.identificacao}</p>
              <div className="ed-porta__nome">
                {d.marca.logo && <img src={d.cor === 'choco' ? d.marca.logoNoEscuro : d.marca.logo} alt="" loading="lazy" decoding="async" />}
                <h2 id={`ed-${code}-t`} tabIndex={-1}>{d.tema}</h2>
              </div>
              <p className="ed-porta__lead">{N.lead}</p>
              <p className="ed-porta__ficha">{d.periodo}{d.n != null ? ` · ${rotuloMarcas(d.n)}` : ''}</p>
            </div>
          </div>
          <div className="ed-porta__foto"><FotoAcervo foto={d.capa} papel="cheia" /></div>
        </div>
      </header>

      <Capitulo id={`marcou-${code}`} titulo={D.marcou} className="ed-cap--marcou">
        <p className="ed-cap__fala">{N.marco}</p>
        {marcou && <figure className="ed-cap__foto"><FotoAcervo foto={marcou} papel="cheia" /></figure>}
        {code === RECENTE && (
          <ul className="ed-cap__numeros">
            {NUMEROS_RECENTE.map((n) => <li key={n.chave}><b>{n.antes}{escrito(n)}{n.depois}</b><span>{n.mede}</span></li>)}
          </ul>
        )}
      </Capitulo>

      {d.curiosidades.length > 0 && (
        <Capitulo id={`historias-${code}`} titulo={D.historias} fundo="bege">
          <dl className="ed-cap__historias">
            {d.curiosidades.map((c) => <div key={c.t}><dt>{c.t}</dt><dd>{c.x}</dd></div>)}
          </dl>
        </Capitulo>
      )}

      <Capitulo id={`combos-${code}`} className="ed-cap--galeria">
        <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} code={code} tema={d.tema} ano={d.ano} ilustrativa={d.ilustrativa} emPe={FOTOS_EM_PE.has(code)} />
      </Capitulo>

      {awards && (
        <Capitulo id={`podio-${code}`} titulo={D.venceu} fundo="choco">
          <Podio
            cats={catsComNome(awards.cats)}
            categorias={CATEGORIAS}
            trilhas={duasTrilhas ? PODIOS.trilhas : {}}
            chave={code}
            deitado={code !== '2026.2'}
            fotoDe={(cat, marca) => fotoDoPodio(code, cat.nome, marca)}
            logoDe={logoDaMarca}
          />
          {awards.mencao && (
            <p className="ed-cap__nota"><b>{PODIOS.mencao(awards.mencao.categoria)}</b> {awards.mencao.nomes.join(', ')}.</p>
          )}
        </Capitulo>
      )}

      <Capitulo id={`marcas-${code}`} fundo="bege">
        <Participantes participantes={d.participantes} n={d.n} code={d.code} />
      </Capitulo>

      {d.parceiros && (
        <Capitulo id={`apoio-${code}`} titulo={D.apoiou} fundo="branco" className={d.parceiros.foto ? 'ed-cap--apoio ed-cap--apoio-foto' : 'ed-cap--apoio'}>
          {d.parceiros.foto && (
            <figure className="ed-apoio__foto">
              <FotoAcervo foto={d.parceiros.foto} papel="cartao" />
              <figcaption>{d.parceiros.texto}</figcaption>
            </figure>
          )}
          <div className="ed-apoio__lado">
            <GradeCreditos creditos={d.parceiros.grupos} className="ed-apoio" porte={1.35} />
            {!d.parceiros.foto && d.parceiros.texto && (
              <p className="ed-apoio__texto">
                {d.parceiros.texto}
                {d.parceiros.instagram && <a className="scw-ig" href={`https://www.instagram.com/${d.parceiros.instagram}/`} target="_blank" rel="noopener noreferrer">@{d.parceiros.instagram}</a>}
              </p>
            )}
          </div>
        </Capitulo>
      )}

      {d.lancamento && <Capitulo id={`lancamento-${code}`} fundo="choco"><Lancamento video={d.lancamento} tema={d.tema} /></Capitulo>}

      {N.legado && (
        <Capitulo id={`ficou-${code}`} titulo={D.ficou} fundo="cor" className="ed-cap--marcou">
          <div className="ed-cap__fala">
            <p>{N.legado}</p>
            {d.proxima && <a className="scw-saiba" href={`/edicoes/${d.proxima.code}`} onClick={ir(d.proxima.code)}>{D.segue(d.proxima)}</a>}
          </div>
          {ficou && <figure className="ed-cap__foto"><FotoAcervo foto={ficou} papel="cheia" /></figure>}
        </Capitulo>
      )}

      {!d.proxima && (
        <Capitulo id={`sugestao-${code}`} titulo={D.sugestao(d.tema)} fundo="cor" className="ed-cap--fim">
          <Botao desenho="envelope" claro href="/contato" onClick={(e) => { e.preventDefault(); navigate?.('/contato') }}>{D.escrever}</Botao>
        </Capitulo>
      )}
    </article>
  )
})

export default Edicao
