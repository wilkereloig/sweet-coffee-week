import React from 'react'
import { Botao } from '../../components/Botao'
import { FotoAcervo } from '../../components/FotoAcervo'
import { fotosCuriosidades, logoDaMarca } from '../../data/imageLibrary'
import { editionMark } from '../../data/editionAssets'
import { TESTE as T } from '../../data/conteudo/curiosidades'

/* O teste de conhecimento (Wilker 22/12): dez perguntas, uma por tela, e a nota
   no fim. `primeira` = a resposta que a pessoa já deu no convite da página.
   Perguntas e certas saem de consulta.js (`teste`). CSS: `.cu-teste*`. */
const FOTOS = fotosCuriosidades('teste')
const imagem = (o) => (o.edicao ? editionMark(o.edicao).logo : o.marca ? logoDaMarca(o.nome) : null)

export function Teste({ perguntas, primeira = null, ir }) {
  const [n, setN] = React.useState(0)
  const [aposta, setAposta] = React.useState(primeira ? primeira.nome : null)
  const [certos, setCertos] = React.useState(primeira ? [Boolean(primeira.certa)] : [])
  const titulo = React.useRef(null)
  /* O foco vai à pergunta em toda troca; só não rouba o de quem abriu o link direto. */
  const jogando = React.useRef(Boolean(primeira))
  const pe = React.useRef(null)
  const total = perguntas.length
  const fim = n === total
  React.useEffect(() => { if (jogando.current) { window.scrollTo(0, 0); titulo.current?.focus({ preventScroll: true }) } }, [n])

  /* No celular a resposta abre abaixo da dobra: a tela acompanha. */
  React.useEffect(() => {
    if (aposta === null || !pe.current) return
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    pe.current.scrollIntoView({ block: 'nearest', behavior: calmo ? 'auto' : 'smooth' })
  }, [aposta])

  if (fim) {
    const nota = certos.filter(Boolean).length
    const nivel = T.niveis.find((x) => nota >= x.de)
    return (
      <section className="cu-tela cu-nota" data-tela="" aria-labelledby="cu-nota-titulo">
        <div className="cu-nota__texto">
          <p className="cu-nota__valor"><span className="scw-sr">{T.nota(nota, total)}</span><b aria-hidden="true">{nota}</b><span aria-hidden="true">{T.de(total)}</span></p>
          <h1 id="cu-nota-titulo" ref={titulo} tabIndex={-1}>{nivel.titulo}</h1>
          <p className="cu-nota__lead">{nivel.texto}</p>
          <div className="scw-acoes">
            <Botao desenho="estrela" claro href="/curiosidades" onClick={ir('/curiosidades')}>{T.ver}</Botao>
            <button type="button" className="cu-nota__denovo" onClick={() => { setN(0); setAposta(null); setCertos([]); window.scrollTo(0, 0) }}>{T.denovo}</button>
          </div>
        </div>
        <div className="cu-nota__foto"><FotoAcervo foto={fotosCuriosidades('nota')} prioridade /></div>
      </section>
    )
  }

  const q = perguntas[n]
  const certa = q.opcoes.find((o) => o.certa)
  const abriu = aposta !== null
  const apostar = (o) => { if (!abriu) { setAposta(o.nome); setCertos((c) => [...c, Boolean(o.certa)]) } }
  const seguir = () => { jogando.current = true; setAposta(null); setN(n + 1) }
  return (
    <section className="cu-tela cu-teste" data-tela="" data-aberta={abriu || undefined} aria-labelledby="cu-pergunta">
      <ol className="cu-teste__passos" aria-hidden="true">
        {perguntas.map((x, i) => <li key={x.id} data-estado={i < certos.length ? (certos[i] ? 'certo' : 'errado') : i === n ? 'agora' : undefined} />)}
      </ol>
      <div className="cu-teste__corpo" key={q.id}>
        <div className="cu-teste__foto"><FotoAcervo foto={FOTOS[q.id]} alt={T.fotoAlt} prioridade /></div>
        <div className="cu-teste__lado">
          <h1 id="cu-pergunta" ref={titulo} tabIndex={-1}><span className="scw-sr">{T.passo(n + 1, total)} </span>{T.perguntas[q.id].texto(certa)}</h1>
          <ul className="cu-teste__opcoes" data-aberta={abriu || undefined}>
            {q.opcoes.map((o) => (
              <li key={o.nome} data-certa={(abriu && o.certa) || undefined} data-errada={(abriu && !o.certa && aposta === o.nome) || undefined}>
                <button type="button" aria-pressed={aposta === o.nome} aria-disabled={abriu || undefined} onClick={() => apostar(o)}>
                  {imagem(o) && <img src={imagem(o)} alt="" width="72" height="72" className={o.edicao ? 'is-selo' : undefined} />}
                  <span>{o.nome}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="cu-teste__fim" ref={pe} data-aberta={abriu || undefined}>
            <p role="status">{abriu && <><b>{aposta === certa.nome ? T.acertou : T.errou(certa.nome)}</b> {T.perguntas[q.id].conta(certa)}</>}</p>
            {abriu && <button type="button" className="scw-bt" onClick={seguir}><span className="scw-bt__texto">{n === total - 1 ? T.verNota : T.proxima}</span></button>}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Teste
