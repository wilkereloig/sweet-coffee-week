/* Quero ir: as casas guardadas neste aparelho, sem conta. O alto é o balcão de embrulho: cada casa guardada põe
   um doce na caixa. No computador ele fica parado ao lado e a lista rola. Tirar uma casa avisa e deixa desfazer. */
import React from 'react'
import { QUERO as T } from '../../../data/conteudo/guiaApp'
import { porBairro } from '../nucleo'
import { Acao, CartaoCasa } from '../partes'
import { Lugar } from '../Lugar'

const NO_MEIO = {}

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
  const linhas = (l, salva, aoTocar) => l.map((c) => <li key={c.id}><CartaoCasa casa={c} linha titulo={salva ? 'h2' : 'h3'} salva={salva} alternar={aoTocar} /></li>)

  return (
    <div className="gd-quero">
      <Lugar cena="guardar" titulo={T.titulo(casas.length)} aviso valor={casas.length} alt={T.cena(casas.length)} pc={NO_MEIO} topo>
        <p>{casas.length ? T.cheia : T.vazia}</p>
        {casas.length > 0 && <Acao tela="mapa" params={{ lista: 1 }} desenho="mapa-rota" tipo="creme">{T.mapa}</Acao>}
      </Lugar>
      <div className="gd-quero__lado">
        {casas.length > 0 && <ul className="gd-linhas" aria-label={T.lista}>{linhas(casas, true, tirar)}</ul>}
        {casas.length < 3 && <section><h2>{casas.length ? T.mais : T.comecar}</h2><ul className="gd-linhas">{linhas(sugestoes, false, alternar)}</ul></section>}
      </div>
      <div className="gd-desfaz" role="status">
        {tirada && !lista.includes(tirada.id) && <p><span>{T.tirada(tirada.nome)}</span><button type="button" onClick={() => { alternar(tirada.id); setTirada(null) }}>{T.desfazer}</button></p>}
      </div>
    </div>
  )
}
