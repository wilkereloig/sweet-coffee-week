/*
 * 02 As respostas do assunto, à esquerda, e a mensagem, à direita: quem não
 * achou a resposta escreve ali mesmo. Fora do motor de movimento
 * (`data-mo-fora`): quem consulta não espera entrada animada.
 *
 * Link de resposta só aparece quando existe em FAQ_DADOS.links; `null` (mapa,
 * regulamentos, press kit) some sozinho, não é defeito.
 */
import React from 'react'
import FAQ_DADOS from '../../../data/faqCentral'
import { fotosContato } from '../../../data/imageLibrary'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { TituloSecao } from '../../../components/TituloSecao'
import { COMECE, RESPOSTAS as T } from '../../../data/conteudo/contato'
import { nomeDoTema } from '../respostas'
import { ancora } from '../rolar'
import { Mensagem } from './Mensagem'

// Rotas reais do App para FAQ_DADOS.links[*].rota.
const ROTAS = { participar: '/participar/casas', apoiar: '/participar/marcas', awards: '/sweet-awards', edicoes: '/edicoes' }

function linkDaResposta(q) {
  const l = q.link ? FAQ_DADOS.links[q.link] : null
  if (!l) return null
  if (l.url) return { label: l.label, href: l.url, target: '_blank', rel: 'noopener noreferrer' }
  if (l.rota === 'contato' || l.ancora === '#mensagem') return { label: l.label, href: '#mensagem', onClick: ancora('mensagem', 'ctt-form-titulo') }
  return ROTAS[l.rota] ? { label: l.label, href: `#${ROTAS[l.rota]}` } : null
}

function Pergunta({ q, aberta, alternar }) {
  const { label, ...link } = linkDaResposta(q) || {}
  return (
    <li className={aberta ? 'is-aberta' : undefined}>
      <h3>
        <button type="button" id={`faq-b-${q.id}`} aria-expanded={aberta} aria-controls={`faq-p-${q.id}`} onClick={alternar}>
          <span>{q.p}</span>
          <i className="scw-perguntas__sinal" aria-hidden="true" />
        </button>
      </h3>
      <div className="scw-perguntas__resposta" id={`faq-p-${q.id}`} role="region" aria-labelledby={`faq-b-${q.id}`} {...(aberta ? {} : { inert: '' })}>
        <div>
          {q.r.map((r) => <p key={r}>{r}</p>)}
          {label && <p><a className="scw-saiba" {...link}>{label}</a></p>}
        </div>
      </div>
    </li>
  )
}

export function Respostas({ assunto, tema, mudarTema, busca, limparBusca, lista }) {
  const buscando = busca.trim() !== ''
  const chave = buscando ? `b:${busca}` : `${assunto?.id}:${tema}`
  const [aberta, setAberta] = React.useState(null)
  const [todas, setTodas] = React.useState(false)
  React.useEffect(() => { setAberta(null); setTodas(false) }, [chave])

  const visiveis = todas ? lista : lista.slice(0, T.inicial)
  const caminho = !buscando && assunto?.caminho
  const mostrarTodas = () => {
    setTodas(true)
    // O foco segue para a primeira pergunta nova: o botão deixa de existir.
    requestAnimationFrame(() => document.getElementById(`faq-b-${lista[T.inicial].id}`)?.focus())
  }

  return (
    <section id="ctt-respostas" className="ctt-respostas" aria-labelledby="ctt-respostas-titulo" data-mo-fora>
      <div className="ctt-respostas__lado">
        <div className="ctt-respostas__topo" id="ctt-respostas-titulo" tabIndex={-1}>
          <TituloSecao desenho={buscando ? 'busca' : assunto?.icone || 'duvidas'}>
            {buscando ? T.tituloBusca : assunto?.titulo || COMECE.titulo}
          </TituloSecao>
        </div>

        {buscando && (
          <p className="ctt-respostas__conta" role="status">
            {lista.length === 0 ? T.vazio : `${lista.length} ${lista.length === 1 ? 'resposta' : 'respostas'} para “${busca.trim()}”.`}
          </p>
        )}

        {caminho && (
          <div className="ctt-caminho">
            <p>{caminho.texto}</p>
            {caminho.rota && <Botao desenho={caminho.icone} className={caminho.cor} href={`#${caminho.rota}`}>{caminho.botao}</Botao>}
          </div>
        )}

        {!buscando && assunto?.cats?.length > 1 && (
          <ul className="ctt-temas" aria-label={T.abas}>
            {assunto.cats.map((c) => (
              <li key={c}><button type="button" aria-pressed={c === tema} onClick={() => mudarTema(c)}>{nomeDoTema(c)}</button></li>
            ))}
          </ul>
        )}

        {lista.length > 0 && (
          <ul className="scw-perguntas__lista">
            {visiveis.map((q) => <Pergunta key={q.id} q={q} aberta={aberta === q.id} alternar={() => setAberta(aberta === q.id ? null : q.id)} />)}
          </ul>
        )}

        {!buscando && lista.length === 0 && assunto && (
          <div className="ctt-respostas__foto"><FotoAcervo foto={fotosContato(assunto.id)} papel="cheia" /></div>
        )}

        <div className="ctt-respostas__fim">
          {visiveis.length < lista.length && <button type="button" className="scw-saiba" onClick={mostrarTodas}>{T.mostrarTodas} ({lista.length})</button>}
          {buscando
            ? <button type="button" className="scw-saiba" onClick={limparBusca}>{T.limpar}</button>
            : assunto && <a className="scw-saiba" href="#ctt-assuntos" onClick={ancora('ctt-assuntos', 'ctt-titulo')}>{T.trocar}</a>}
        </div>
      </div>

      <Mensagem assunto={assunto} />
    </section>
  )
}

export default Respostas
