/*
 * QUERO PARTICIPAR (ciano): dois assuntos que não se misturam (Wilker, 22/12/2026),
 * cada um no seu endereço, para o voltar do navegador e os links funcionarem:
 *   /participar         → Entrada: tenho uma casa × quero patrocinar ou apoiar
 *   /participar/casas   → Casas: a venda da participação, até o registro de interesse
 *   /participar/marcas  → Marcas: patrocínio e apoio, até a proposta
 * Uma página nunca traz conteúdo da outra; no fim de cada uma há a troca.
 * Texto: data/conteudo/queroParticipar.js (entrada) e data/conteudo/textos/ (casas e marcas).
 */
import React from 'react'
import '../../styles/scw-participar.css'
import '../../styles/telas/participar.css'
import '../../styles/telas/participar-celular.css'
import { Entrada } from './secoes/Entrada'
import Casas from './Casas'
import Marcas from './Marcas'

const PAGINAS = { casas: Casas, marcas: Marcas }

/** 'casas' | 'marcas' | null (a escolha), para um caminho sem '#'. */
const lado = (path) => /^\/participar\/(casas|marcas)\/?(?:[?#]|$)/.exec(path)?.[1] || null

export function ParticiparPage({ path = '/participar', navigate }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const qual = lado(path)
  /* As três telas são a mesma rota no App: ao trocar, o topo e o foco são daqui. */
  const antes = React.useRef(qual)
  React.useEffect(() => {
    if (antes.current === qual) return
    antes.current = qual
    window.scrollTo(0, 0)
    const h1 = document.querySelector('main h1')
    h1?.setAttribute('tabindex', '-1')
    h1?.focus({ preventScroll: true })
  }, [qual])
  const Pagina = PAGINAS[qual]
  if (Pagina) return <Pagina key={qual} ir={ir} />
  return <div className="scw-pg scw-pg--participar" data-leitura=""><Entrada ir={ir} /></div>
}

export default ParticiparPage
