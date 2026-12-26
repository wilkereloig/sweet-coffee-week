/* CURIOSIDADES (Wilker, 25/12/2026: "é para você planejar melhor a página inteira"). Três telas:
     o jogo              dez perguntas; cada acerto é uma camada do bolo (./Jogo.jsx, com a cena de ./Mesa.jsx)
     as doze histórias   um objeto desenhado para cada uma; tocar abre a folha (./Historias.jsx)
     ache a sua casa     a busca, quem mais participou e o que cada casa criou (./Casas.jsx)
   Endereços: /curiosidades · /curiosidades/teste (o do jogo, que se compartilha com a nota) · /curiosidades/casas/<casa>.
   Texto: data/conteudo/textos/curiosidades.js. CSS: styles/paginas/curiosidades.css (prefixo pp-cur-). */
import React from 'react'
import '../../styles/paginas/curiosidades.css'
import { useMidia } from '../../components/blocos/useMidia'
import { irParaTela } from '../../hooks/useTelas'
import { curiosidades as T } from '../../data/conteudo/textos/curiosidades.js'
import { Casas, Participaram, casaDaRota, casaDeEntrada, rotaDaCasa } from './Casas'
import { Historias } from './Historias'
import { Jogo } from './Jogo'

const irAte = (id) => { const s = document.getElementById(id); if (!s) return; irParaTela(s); const t = s.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }) } }

export function CuriosidadesPage({ navigate, path = '/curiosidades' }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate(rota) }
  const celular = useMidia('(max-width: 900px)')
  const [marca, setMarca] = React.useState(() => casaDaRota(path) || casaDeEntrada(celular))
  /* Escolher uma casa troca o endereço sem sair do lugar: copiar a barra já leva a ela. */
  const escolher = (m) => { setMarca(m); history.replaceState(history.state, '', rotaDaCasa(m) + location.search) }
  const abrir = (m) => { escolher(m); irAte(T.casas.ancora) }
  /* Endereço que aponta para dentro da página: a casa compartilhada, #casas ou #historias. */
  React.useEffect(() => {
    const casa = casaDaRota(path)
    const id = casa ? T.casas.ancora : /^#(casas|historias)$/.exec(location.hash)?.[1]
    if (casa) setMarca(casa)
    if (!id) return undefined
    const t = setTimeout(() => irAte(id), 120)
    return () => clearTimeout(t)
  }, [path])

  return (
    <div className="pp-cur" data-leitura="">
      <Jogo celular={celular} irHistorias={(e) => { e.preventDefault(); irAte(T.historias.ancora) }} />
      <Historias ir={ir} />
      <Casas marca={marca} escolher={escolher} ir={ir} celular={celular} />
      {celular && <Participaram abrir={abrir} ir={ir} />}
    </div>
  )
}
