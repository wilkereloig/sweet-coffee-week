/* Quero ir: as casas guardadas neste aparelho, sem conta. Cada casa guardada põe um doce na
   caixa. Tirar uma avisa e deixa desfazer. */
import React from 'react'
import { QUERO as T } from '../../../data/conteudo/guiaApp'
import { porBairro } from '../nucleo'
import { Acao, CartaoCasa } from '../partes'
import { Cena } from '../Cena'

export default function QueroIr({ dados, lista, alternar }) {
  const [tirada, setTirada] = React.useState(null)
  const casas = porBairro(dados.casas.filter((c) => lista.includes(c.id)))
  const sugestoes = dados.novas.filter((id) => !lista.includes(id)).slice(0, 3 - Math.min(2, casas.length)).map((id) => dados.casas.find((c) => c.id === id))
  React.useEffect(() => {
    if (!tirada) return undefined
    const t = setTimeout(() => setTirada(null), 6000)
    return () => clearTimeout(t)
  }, [tirada])
  const tirar = (id) => { alternar(id); setTirada(dados.casas.find((c) => c.id === id)) }
  const linhas = (l, salva, aoTocar) => <ul className="gd-linhas">{l.map((c) => <li key={c.id}><CartaoCasa casa={c} linha salva={salva} alternar={aoTocar} /></li>)}</ul>

  return (
    <div className="gd-quero">
      <Cena nome="guardar" alt={T.cena(casas.length)} valor={casas.length} />
      <div className="gd-quero__lado">
        <h1 aria-live="polite">{T.titulo(casas.length)}</h1>
        <p>{casas.length ? T.cheia : T.vazia}</p>
        {casas.length > 0 && <><Acao tela="mapa" params={{ lista: 1 }} desenho="mapa-rota">{T.mapa}</Acao>{linhas(casas, true, tirar)}</>}
        {casas.length < 3 && <section><h2>{casas.length ? T.mais : T.comecar}</h2>{linhas(sugestoes, false, alternar)}</section>}
      </div>
      <div className="gd-desfaz" role="status">
        {tirada && !lista.includes(tirada.id) && <p><span>{T.tirada(tirada.nome)}</span><button type="button" onClick={() => { alternar(tirada.id); setTirada(null) }}>{T.desfazer}</button></p>}
      </div>
    </div>
  )
}
