/* Quero ir: as casas guardadas neste aparelho, sem conta. O alto é o balcão de embrulho: cada casa guardada põe
   um doce na caixa. No computador ele fica parado ao lado e a lista rola. A lista vem na ordem de visitar, com a distância
   até a próxima, e abre pronta no Google Maps. Tirar uma casa avisa e deixa desfazer. */
import React from 'react'
import { QUERO as T, ROTEIRO } from '../../../data/conteudo/guiaApp'
import { distancia, emRota, km, rotaNoMapa } from '../nucleo'
import { Acao, CartaoCasa, percurso } from '../partes'
import { Lugar } from '../Lugar'

const NO_MEIO = {}
const CABE = 4 // paradas que o Google Maps aceita no navegador do celular

export default function QueroIr({ dados, lista, alternar }) {
  const [tirada, setTirada] = React.useState(null)
  const casas = emRota(dados.casas.filter((c) => lista.includes(c.id)))
  const rota = casas.length > 1 && casas.length <= CABE
  const sugestoes = dados.novas.filter((id) => !lista.includes(id)).slice(0, 3 - Math.min(2, casas.length)).map((id) => dados.casas.find((c) => c.id === id))
  React.useEffect(() => {
    if (!tirada) return undefined
    const t = setTimeout(() => setTirada(null), 6000)
    return () => clearTimeout(t)
  }, [tirada])
  const tirar = (id) => { alternar(id); setTirada(dados.casas.find((c) => c.id === id)) }
  const linhas = (l, salva, aoTocar) => l.map((c, i) => <li key={c.id}><CartaoCasa casa={c} linha titulo={salva ? 'h2' : 'h3'} salva={salva} alternar={aoTocar} />{salva && l[i + 1] && <p className="gd-ate">{ROTEIRO.ate(km(distancia(c, l[i + 1])))}</p>}</li>)

  return (
    <div className="gd-quero">
      <Lugar cena="guardar" titulo={T.titulo(casas.length)} aviso valor={casas.length} alt={T.cena(casas.length)} pc={NO_MEIO} topo>
        <p>{casas.length ? `${casas.length > 1 ? `${T.caminho(km(percurso(casas)))} ` : ''}${T.cheia}` : T.vazia}</p>
        {rota && <Acao href={rotaNoMapa(casas)} target="_blank" rel="noopener noreferrer" desenho="trajeto" tipo="amarelo">{T.rota}</Acao>}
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
