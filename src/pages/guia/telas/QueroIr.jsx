/* Quero ir: as casas guardadas neste aparelho (sem conta). Abertas agora primeiro, para
   decidir aonde ir já; atalho para ver todas no mapa. Tirar uma casa avisa e deixa desfazer.
   Computador: grade com foto, como o Explorar. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP } from '../../../data/conteudo/guia'
import { link, estaAberta } from '../nucleo'
import { CartaoCasa, Faixa, CHOCO, DET, aoClicarLink } from '../partes'

const LARGO = '(min-width: 901px)'
function useLargo() {
  const [l, setL] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(LARGO).matches)
  React.useEffect(() => {
    const m = window.matchMedia(LARGO)
    const muda = () => setL(m.matches)
    m.addEventListener('change', muda)
    return () => m.removeEventListener('change', muda)
  }, [])
  return l
}

function Grupo({ titulo, casas, largo, tirar, id }) {
  if (!casas.length) return null
  return (
    <section className="gd-quero__grupo" aria-labelledby={id}>
      <h2 id={id} className="gd-quero__sub">{titulo}</h2>
      <ul className={`gd-lista${largo ? ' gd-lista--grade' : ''}`}>
        {casas.map((c) => (
          <li key={c.id}>
            {largo
              ? <CartaoCasa casa={c} salva alternar={tirar} extra={<span className="gd-cartao__pedir">{c.pedir[0]}</span>} />
              : <CartaoCasa casa={c} linha salva alternar={tirar} />}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function QueroIr({ dados, lista, alternar }) {
  const largo = useLargo()
  const [tirada, setTirada] = React.useState(null)
  const casas = lista.map((id) => dados.casas.find((c) => c.id === id)).filter(Boolean)
  const abertas = casas.filter((c) => estaAberta(c))
  const fechadas = casas.filter((c) => !estaAberta(c))
  const explorar = link('explorar')
  const mapa = link('mapa')
  const T = APP.queroIr

  React.useEffect(() => {
    if (!tirada) return undefined
    const t = setTimeout(() => setTirada(null), 5000)
    return () => clearTimeout(t)
  }, [tirada])

  const tirar = (id) => { alternar(id); setTirada(dados.casas.find((c) => c.id === id) || null) }
  const desfazer = () => { if (tirada && !lista.includes(tirada.id)) alternar(tirada.id); setTirada(null) }

  return (
    <div className="gd-tela gd-quero">
      <div className="gd-quero__topo">
        <h1 className="gd-h1 gd-h1--tela"><IconeSCW nome="pin-coracao" cor={CHOCO} cor2={DET} tamanho={30} />{T.titulo}</h1>
        {casas.length > 0 && <a className="gd-vertudo" href={mapa} onClick={aoClicarLink(mapa)}>{T.noMapa}</a>}
      </div>
      {casas.length ? (
        <>
          <Grupo titulo={T.abertas} casas={abertas} largo={largo} tirar={tirar} id="gd-quero-abertas" />
          <Grupo titulo={T.fechadas} casas={fechadas} largo={largo} tirar={tirar} id="gd-quero-fechadas" />
        </>
      ) : (
        <>
          <div className="gd-vazio gd-vazio--ilustrado">
            <span className="gd-vazio__ic"><IconeSCW nome="pin-coracao" cor={CHOCO} cor2={DET} tamanho={48} /></span>
            <p>{T.vazio}</p>
            {dados.casas.length > 0 && <a className="gd-bt" href={explorar} onClick={aoClicarLink(explorar)}>{T.explorar}</a>}
          </div>
          {dados.casas.length > 0 && (
            <Faixa titulo={T.sugestao} id="gd-quero-sug">
              {[...dados.casas].sort((a, b) => Number(estaAberta(b)) - Number(estaAberta(a))).slice(0, 6).map((c) => (
                <CartaoCasa key={c.id} casa={c} salva={false} alternar={alternar} />
              ))}
            </Faixa>
          )}
        </>
      )}
      <div className="gd-quero__aviso" role="status" aria-live="polite">
        {tirada && (
          <p className="gd-quero__balao">
            <span>{T.tirada(tirada.nome)}</span>
            <button type="button" onClick={desfazer}>{T.desfazer}</button>
          </p>
        )}
      </div>
    </div>
  )
}
