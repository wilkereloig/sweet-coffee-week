import React from 'react'
import { Botao } from '../../../components/pecas'
import { CenaDesenhada } from '../../../components/blocos/CenaDesenhada'
import { ENTRADA as T, PERGUNTAS } from '../../../data/conteudo/queroParticipar'

/* A escolha, numa tela só (Wilker, 25/12/2026: "não gosto dessa página, planeja e construa melhor").
   Um balcão com dois lados: quem tem uma casa e quem quer patrocinar, cada um com a sua cor, o seu título e o
   seu botão; a metade inteira é o botão. O desenho é um só e passa de um lado para o outro.
   O CSS diz onde cada pessoa fica (`.qp-porta__gente`) e o desenho segue: aqui só se mede. CSS: styles/telas/participar.css. */
function useLugares() {
  const secao = React.useRef(null)
  const [lugares, setLugares] = React.useState(null)
  React.useLayoutEffect(() => {
    const el = secao.current
    const mede = () => {
      const s = el.getBoundingClientRect()
      const [a, b] = [...el.querySelectorAll('.qp-porta__gente')].map((g) => { const r = g.getBoundingClientRect(); return [r.left + r.width / 2 - s.left, r.bottom - s.top, r.width, r.height].map(Math.round).join() })
      const c = Math.round(Math.min(...[...el.querySelectorAll('.qp-porta')].map((p) => p.lastElementChild.getBoundingClientRect().bottom - p.firstElementChild.getBoundingClientRect().bottom)))
      setLugares((v) => (v?.a === a && v?.b === b && v?.c === c ? v : { a, b, c }))
    }
    mede()
    const o = new ResizeObserver(mede)
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return [secao, lugares]
}

export function Entrada({ ir }) {
  const jp = PERGUNTAS.jaParticipou
  const [secao, lugares] = useLugares()
  return (
    <section ref={secao} className="qp-entrada" data-tela="" data-mo-fora aria-labelledby="qp-titulo">
      <h1 id="qp-titulo" className="scw-sr">{T.titulo}</h1>
      <div className="qp-entrada__lados">
        {T.portas.map((p) => (
          <div key={p.id} className={`qp-porta qp-porta--${p.id}`}>
            <div className="qp-porta__texto">
              <h2>{p.titulo.map((l) => <span key={l}>{l} </span>)}</h2>
              <p>{p.texto}</p>
              <Botao href={p.rota} icone={p.icone} tom="choco" onClick={ir(p.rota)}>{p.acao}</Botao>
            </div>
            <span className="qp-porta__gente" aria-hidden="true" />
          </div>
        ))}
      </div>
      {lugares && <CenaDesenhada nome="encontro" titulo={T.cena} params={lugares} />}
      <div className="qp-entrada__pe">
        <p>{T.publico}</p>
        <p>{jp.texto} <a className="scw-saiba" href="/painel/">{jp.painel}</a></p>
      </div>
    </section>
  )
}

export default Entrada
