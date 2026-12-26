/* O jogo, que abre a página (Wilker, 25/12/2026): dez perguntas, uma de cada vez, sempre na mesma tela. Cada acerto é uma camada do bolo;
   a nota é a altura dele. "Quando eu clicar na resposta, depois de um tempo, automaticamente já pode seguir para a próxima pergunta":
   o botão enche enquanto a resposta é lida e, cheio, passa sozinho. Dá para passar antes ou pausar. Fora da tela, espera; com
   movimento reduzido, só passa no clique. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMidia } from '../../components/blocos/useMidia'
import { Botao, Pausa } from '../../components/pecas'
import { editionMark } from '../../data/editionAssets'
import { logoDaMarca } from '../../data/imageLibrary'
import { curiosidades as T } from '../../data/conteudo/textos/curiosidades.js'
import { marcasDoFestival, teste } from './consulta'
import { useMandar } from './mandar'
import { Mesa } from './Mesa'

const PERGUNTAS = teste(marcasDoFestival())
const TOTAL = PERGUNTAS.length
const VAZIA = { dadas: [], ultima: null, vendo: false }
const imagemDa = (o) => (o.edicao ? editionMark(o.edicao).logo : o.marca ? logoDaMarca(o.nome) : null)
const minuscula = (nome) => nome.replace(/^(O|A|Um|Uma) /, (x) => x.toLowerCase())
/* O tempo de ler a resposta: cresce com o texto, entre 3,6 e 6,5 segundos. */
const tempoDe = (texto) => Math.round(Math.min(6500, Math.max(3600, 2400 + 42 * texto.length)))

function Passos({ dadas, n }) {
  return (
    <div className="pp-cur-passos" aria-hidden="true">
      <span>{T.teste.contagem(n + 1, TOTAL)}</span>
      <ol>{PERGUNTAS.map((q, i) => <li key={q.id} data-estado={i < dadas.length ? (dadas[i] ? 'certa' : 'errada') : i === n ? 'agora' : undefined} />)}</ol>
    </div>
  )
}

function Vez({ n, jogada, apostar, seguir, tempo, pausar, titulo }) {
  const q = PERGUNTAS[n]
  const certa = q.opcoes.find((o) => o.certa)
  const abriu = jogada.vendo
  const acertou = jogada.ultima === certa.nome
  const conta = `${acertou ? '' : `${T.teste.errou.texto(minuscula(certa.nome))} `}${T.teste.perguntas[q.id].conta(certa)}`
  return (
    <div className="pp-cur-vez" data-aberta={abriu || undefined} data-abre={n === 0 || undefined}>
      {n === 0 && <header className="pp-cur-abre"><h1 id="pp-cur-tit">{T.jogo.titulo}</h1><p>{T.jogo.lead}</p></header>}
      <Passos dadas={jogada.dadas} n={n} />
      <h2 ref={titulo} className="pp-cur-pergunta" tabIndex={-1}><span className="scw-sr">{T.teste.leitorContagem(n + 1, TOTAL)} </span><span>{T.teste.perguntas[q.id].texto(certa)}</span></h2>
      <div className="pp-cur-lance">
        <ul className="pp-cur-opcoes" data-tipo={imagemDa(q.opcoes[0]) ? 'marca' : /^\d+$/.test(certa.nome) ? 'numero' : 'frase'}>
          {q.opcoes.map((o) => {
            const estado = abriu ? (o.certa ? 'certa' : jogada.ultima === o.nome ? 'errada' : 'fora') : undefined
            return (
              <li key={o.nome} data-estado={estado}>
                <button type="button" aria-pressed={abriu && jogada.ultima === o.nome} aria-disabled={abriu || undefined} onClick={() => { if (!abriu) apostar(o.nome) }}>
                  {imagemDa(o) && <img src={imagemDa(o)} alt="" width="96" height="96" className={o.edicao ? 'is-selo' : undefined} />}
                  <span>{o.nome}</span>
                  {(estado === 'certa' || estado === 'errada') && <i><IconeSCW nome={estado === 'certa' ? 'feito' : 'erro'} tamanho="100%" cor={estado === 'certa' ? '#3D1308' : '#F10767'} cor2="#FEF0DD" /></i>}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="pp-cur-resposta">
          <div role="status">{abriu && <><b>{acertou ? T.teste.acertou : T.teste.errou.titulo}</b><p>{conta}</p></>}</div>
          {abriu && (
            <div className="pp-cur-seguir">
              <Botao tom="choco" onClick={seguir}>
                {tempo && <i className="pp-cur-tempo" aria-hidden="true" data-segura={tempo.segura || undefined} style={{ '--t': `${tempoDe(conta)}ms` }} onAnimationEnd={seguir} />}
                {n === TOTAL - 1 ? T.teste.verNota : T.teste.proxima}
              </Botao>
              {tempo && <Pausa sobre="cor" pausado={tempo.parado} aoTrocar={pausar} oQue={T.teste.oQuePassa} />}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Nota({ acertos, titulo, recomecar, irHistorias }) {
  const [copiou, enviar] = useMandar()
  const C = T.nota
  const nivel = C.niveis.find((x) => acertos >= x.de)
  return (
    <div className="pp-cur-nota">
      <p className="pp-cur-nota__valor"><span className="scw-sr">{C.nota(acertos, TOTAL)}</span><b aria-hidden="true">{acertos}</b><span aria-hidden="true">{T.nota.de(TOTAL)}</span></p>
      <h2 ref={titulo} tabIndex={-1}>{nivel.titulo}</h2>
      <p className="pp-cur-nota__texto">{nivel.texto}</p>
      <div className="pp-cur-nota__acoes">
        <Botao icone={copiou ? 'feito' : 'compartilhar'} tom="choco" onClick={() => enviar(C.mensagem(acertos), '/curiosidades/teste')}>{copiou ? C.colar : C.botao.texto}</Botao>
        <button type="button" className="pp-link" onClick={recomecar}>{C.denovo}</button>
        <a className="pp-link" href="#historias" onClick={irHistorias}>{C.historias}</a>
      </div>
      <span className="scw-sr" role="status">{copiou && C.copiado}</span>
    </div>
  )
}

export function Jogo({ celular, irHistorias }) {
  const [jogada, setJogada] = React.useState(VAZIA)
  const [parado, setParado] = React.useState(false)
  const [vista, setVista] = React.useState(true)
  const calmo = useMidia('(prefers-reduced-motion: reduce)')
  const baixa = useMidia('(max-width: 900px) and (max-height: 600px)') // celular baixo: só a pergunta cabe
  const secao = React.useRef(null)
  const titulo = React.useRef(null)
  const { dadas, vendo } = jogada
  const n = vendo ? dadas.length - 1 : dadas.length
  const fim = n >= TOTAL
  const certas = dadas.filter(Boolean).length

  const apostar = (nome) => setJogada((j) => (j.vendo ? j : { dadas: [...j.dadas, Boolean(PERGUNTAS[j.dadas.length].opcoes.find((o) => o.nome === nome).certa)], ultima: nome, vendo: true }))
  const seguir = () => setJogada((j) => ({ ...j, vendo: false }))

  /* Fora da tela, ou com a aba escondida, a resposta espera. */
  React.useEffect(() => {
    let naTela = true
    const diz = () => setVista(naTela && !document.hidden)
    const o = new IntersectionObserver((e) => { naTela = e.at(-1).intersectionRatio >= 0.5; diz() }, { threshold: [0, 0.5, 1] })
    o.observe(secao.current)
    document.addEventListener('visibilitychange', diz)
    return () => { o.disconnect(); document.removeEventListener('visibilitychange', diz) }
  }, [])

  /* Pergunta nova: o foco vai para ela, só se já estava no jogo (ou se perdeu com o botão que saiu). */
  const antes = React.useRef(n)
  React.useEffect(() => {
    if (antes.current === n) return
    antes.current = n
    const foco = document.activeElement
    if (!foco || foco === document.body || secao.current.contains(foco)) titulo.current?.focus({ preventScroll: true })
  }, [n])

  return (
    <section ref={secao} id={T.jogo.ancora} className="pp-cur-jogo" data-tela="" data-fundo="amarelo" data-mo-fora aria-labelledby="pp-cur-tit">
      {n > 0 && <h1 id="pp-cur-tit" className="scw-sr">{T.jogo.titulo}</h1>}
      {!baixa && <Mesa certas={certas} erradas={dadas.length - certas} fim={fim} celular={celular} alt={fim ? T.nota.leitorCena(certas) : T.jogo.leitorCena} />}
      <div className="pp-cur-fala">
        {fim
          ? <Nota key="nota" acertos={certas} titulo={titulo} recomecar={() => setJogada(VAZIA)} irHistorias={irHistorias} />
          : <Vez key={PERGUNTAS[n].id} n={n} jogada={jogada} apostar={apostar} seguir={seguir} titulo={titulo} tempo={calmo ? null : { parado, segura: parado || !vista }} pausar={setParado} />}
      </div>
    </section>
  )
}

export default Jogo
