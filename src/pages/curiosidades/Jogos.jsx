import React from 'react'
import { TituloSecao } from '../../components/TituloSecao'
import { Botao } from '../../components/Botao'
import { logoDaMarca } from '../../data/imageLibrary'
import { editionMark } from '../../data/editionAssets'
import { JOGOS as T } from '../../data/conteudo/curiosidades'
import { totalEdicoes } from './consulta'

/* ============================================================================
   Os joguinhos de Curiosidades (Wilker 22/12: "a gente pode fazer esses
   joguinhos na própria página de curiosidades"). Uma pergunta por vez; tocar
   numa opção mostra a resposta de todas. Perguntas e respostas saem das contas
   de consulta.js (`jogos`), nada digitado. Vem antes do ranking, que entrega a
   primeira resposta. CSS: `.cu-jogo*` em scw-blocos.css.
   ========================================================================= */
const imagem = (o) => (o.edicao ? editionMark(o.edicao).logo : logoDaMarca(o.nome))

export function Jogos({ jogos }) {
  const [n, setN] = React.useState(0)
  const [aposta, setAposta] = React.useState(null)
  const [acertos, setAcertos] = React.useState(0)
  const pergunta = React.useRef(null)
  const j = jogos[n]
  const certa = j.opcoes.find((o) => o.certa)
  const abriu = aposta !== null
  const ultima = n === jogos.length - 1
  const apostar = (o) => {
    if (abriu) return
    setAposta(o.nome)
    if (o.certa) setAcertos((a) => a + 1)
  }
  const seguir = (e) => {
    e.preventDefault()
    if (ultima) setAcertos(0)
    setN(ultima ? 0 : n + 1)
    setAposta(null)
    pergunta.current?.focus({ preventScroll: true })
  }
  return (
    <section className="scw-secao cu-jogo" aria-labelledby="cu-jogo-titulo" id="jogos">
      <TituloSecao id="cu-jogo-titulo" desenho="duvidas" cor="#FEF0DD" det="#FDBB1A">{T.titulo}</TituloSecao>
      <h3 className="cu-jogo__pergunta" ref={pergunta} tabIndex={-1}><span className="scw-sr">{T.passo(n + 1, jogos.length)} </span>{T.perguntas[j.id](certa, totalEdicoes)}</h3>
      <ul className="cu-jogo__lista" data-aberta={abriu || undefined} key={j.id}>
        {j.opcoes.map((o) => (
          <li key={o.nome} data-certa={(abriu && o.certa) || undefined} data-aposta={aposta === o.nome || undefined}>
            <button type="button" aria-pressed={aposta === o.nome} aria-disabled={abriu || undefined} onClick={() => apostar(o)}>
              <img src={imagem(o)} alt="" width="160" height="160" loading="lazy" decoding="async" className={o.edicao ? 'is-selo' : undefined} />
              <span className="cu-jogo__nome">{o.nome}</span>
              <span className="cu-jogo__conta" aria-hidden={!abriu}>
                {j.id === 'mais' && <span className="cu-jogo__pontos">{Array.from({ length: totalEdicoes }, (_, i) => <i key={i} className={i < o.n ? 'is-cheio' : undefined} style={{ '--i': i }} />)}</span>}
                {T.respostas[j.id](o)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="cu-jogo__fim">
        <p role="status">{!abriu ? T.dica : `${aposta === certa.nome ? T.acertou(certa.nome) : T.errou(certa.nome)}${ultima ? ` ${T.placar(acertos, jogos.length)}` : ''}`}</p>
        <span className="cu-jogo__passos" aria-hidden="true">{jogos.map((x, i) => <i key={x.id} className={i <= n ? 'is-cheio' : undefined} />)}</span>
        {abriu && <Botao desenho={ultima ? 'estrela' : 'seta-direita'} claro href="#jogos" role="button" onClick={seguir}>{ultima ? T.denovo : T.proxima}</Botao>}
      </div>
    </section>
  )
}

export default Jogos
