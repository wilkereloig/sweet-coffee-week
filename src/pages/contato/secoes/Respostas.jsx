/*
 * O painel da central: as respostas do assunto escolhido logo acima. As perguntas
 * passam em páginas que já contam com a resposta aberta (usePaginas.js). Quem não
 * achou escreve na tela seguinte.
 *
 * Link de resposta só aparece quando existe em FAQ_DADOS.links; `null` (mapa,
 * regulamentos, press kit) some sozinho, não é defeito.
 */
import React from 'react'
import FAQ_DADOS from '../../../data/faqCentral'
import { fotosContato } from '../../../data/imageLibrary'
import { Botao } from '../../../components/Botao'
import { ControleFaixa } from '../../../components/ControleFaixa'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { TituloSecao } from '../../../components/TituloSecao'
import { COMECE, FORMULARIO, RESPOSTAS as T } from '../../../data/conteudo/contato'
import { nomeDoTema } from '../respostas'
import { ancora } from '../rolar'
import { usePaginas } from '../usePaginas'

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
    <li data-pergunta={q.id} className={aberta ? 'is-aberta' : undefined}>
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

/* A lista de um assunto (remonta quando ele muda). A primeira pergunta de cada
   página já vem aberta: mostra como funciona e ocupa o lugar da resposta. */
function Lista({ lista, children }) {
  const area = React.useRef(null)
  const faixa = React.useRef(null)
  const { paginas, linhas, minimo } = usePaginas(area, lista)
  const [aberta, setAberta] = React.useState(lista[0].id)
  const pagina = React.useRef(0)
  const cortes = paginas.map((g) => g.length).join()

  React.useEffect(() => {
    pagina.current = 0
    faixa.current.scrollLeft = 0
    setAberta(lista[0].id)
  }, [cortes, lista[0].id]) // eslint-disable-line react-hooks/exhaustive-deps

  const aoRolar = (e) => {
    const n = Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)
    if (n === pagina.current || !paginas[n]) return
    pagina.current = n
    setAberta(paginas[n][0].id)
  }

  return (
    <>
      <div ref={area} className="ctt-respostas__area" data-alta={minimo ? '' : undefined} style={{ minHeight: minimo || undefined }}>
        <div ref={faixa} className="scw-faixa" onScroll={aoRolar}>
          {paginas.map((g, n) => (
            <ul className="scw-perguntas__lista" key={g[0].id} style={{ '--linha': `${linhas[n] || 52}px` }}>
              {g.map((q) => <Pergunta key={q.id} q={q} aberta={aberta === q.id} alternar={() => setAberta(aberta === q.id ? null : q.id)} />)}
            </ul>
          ))}
        </div>
      </div>
      <div className="ctt-respostas__fim">
        <ControleFaixa alvo={faixa} nome="perguntas" />
        {children}
      </div>
    </>
  )
}

export function Respostas({ aba, assunto, tema, mudarTema, busca, limparBusca, lista }) {
  const buscando = busca.trim() !== ''
  const caminho = !buscando && assunto?.caminho
  const foto = fotosContato((!buscando && assunto?.id) || 'provar')
  const escrever = { href: '#mensagem', onClick: ancora('mensagem', 'ctt-form-titulo') }
  const saida = buscando && <button type="button" className="scw-saiba" onClick={limparBusca}>{T.limpar}</button>

  return (
    <div id="ctt-respostas" className="ctt-respostas" data-escolhido={assunto && !buscando ? '' : undefined} {...(aba ? { role: 'tabpanel', 'aria-labelledby': aba } : { role: 'region', 'aria-labelledby': 'ctt-respostas-titulo' })}>
      <div className={`ctt-respostas__tela${lista.length ? '' : ' is-vazia'}`}>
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
          {!buscando && lista.length === 0 && assunto?.dica && <p className="ctt-respostas__conta">{assunto.dica}</p>}

          {caminho && (
            <div className="ctt-caminho">
              <p>{caminho.texto}</p>
              {caminho.rota && <Botao desenho={caminho.icone} className={caminho.cor} href={caminho.rota}>{caminho.botao}</Botao>}
            </div>
          )}

          {!buscando && assunto?.cats?.length > 1 && (
            <ul className="ctt-temas" aria-label={T.abas}>
              {assunto.cats.map((c) => (
                <li key={c}><button type="button" aria-pressed={c === tema} onClick={() => mudarTema(c)}>{nomeDoTema(c)}</button></li>
              ))}
            </ul>
          )}

          {/* No celular os temas viram um seletor: as pílulas tomavam o lugar das perguntas. */}
          {!buscando && assunto?.cats?.length > 1 && (
            <select className="ctt-temas-cel" aria-label={T.abas} value={tema} onChange={(e) => mudarTema(e.target.value)}>
              {assunto.cats.map((c) => <option key={c} value={c}>{nomeDoTema(c)}</option>)}
            </select>
          )}

          {foto && <div className="ctt-respostas__foto"><FotoAcervo foto={foto} papel="cheia" /></div>}
        </div>

        {lista.length > 0
          ? <Lista key={buscando ? 'busca' : `${assunto?.id}:${tema}`} lista={lista}>{saida}</Lista>
          : (
            <div className="ctt-respostas__fim">
              <Botao desenho="envelope" className="d-contato" {...escrever}>{FORMULARIO.titulo}</Botao>
              {saida}
            </div>
          )}
      </div>
    </div>
  )
}

export default Respostas
