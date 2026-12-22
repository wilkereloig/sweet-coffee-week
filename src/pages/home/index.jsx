import React from 'react'
import '../../styles/scw-home.css'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'
import { Abertura } from './secoes/Abertura'
import { UltimaEdicao } from './secoes/UltimaEdicao'
import { ComoFunciona } from './secoes/ComoFunciona'
import { TemaATema } from './secoes/TemaATema'
import { NaCidade } from './secoes/NaCidade'
import { QuemViveu } from './secoes/QuemViveu'
import { Portas } from './secoes/Portas'
import { Adivinhe } from './secoes/Adivinhe'
import { Estante } from './secoes/Estante'
import { Pergunte } from './secoes/Pergunte'
import { Realizadora } from '../../components/blocos/Realizadora'
import '../../../docs/manual-marca/scw-forma.js'
import { useDestaqueTitulos } from './useHome'

/* ============================================================================
   Home / "O festival" — ordem do site cinza (home-cinza.html, Wilker 12/12),
   visual do manual da marca (docs/manual-marca/index.html, blocos B1–B17).
   01 Abertura · 02 A Cartoon (pódio, Lovers, casas e parceiros) · 03 Como funciona · 04 O festival em Natal (B6).
   Depois, a prévia de cada página, na ordem do menu (Wilker 22/12): 05 Edições (os selos) · 06 Curiosidades (adivinhe)
   · 07 Sweet Awards (a estante) · 08 Quero participar (quem viveu conta + as três portas) · 09 Contato (pergunte)
   · 10 F2 Experience.
   Texto: src/data/conteudo/home.js. Dado: festivalFacts, base histórica.
   ========================================================================= */

export function HomePage({ navigate }) {
  const raizRef = React.useRef(null)
  const reduzido = useMovimentoReduzido()
  useDestaqueTitulos(raizRef)

  const ir = (rota) => (evento) => {
    evento.preventDefault()
    navigate(rota)
  }
  /* Âncora na mesma página: o roteador é por hash, então `#festival` mudaria
     a rota — rola até a seção sem tocar no endereço. */
  const rolarPara = (id) => (evento) => {
    evento.preventDefault()
    const alvo = document.getElementById(id)
    if (!alvo) return
    alvo.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' })
    alvo.querySelector('h2')?.focus({ preventScroll: true })
  }

  return (
    <div className="hm" ref={raizRef}>
      <Abertura ir={ir} rolarPara={rolarPara} />
      <UltimaEdicao ir={ir} />
      <ComoFunciona ir={ir} />
      <NaCidade />
      <TemaATema ir={ir} />
      <Adivinhe ir={ir} />
      <Estante ir={ir} />
      <QuemViveu />
      <Portas ir={ir} />
      <Pergunte ir={ir} />
      <Realizadora id="hm-f2" />
    </div>
  )
}

export default HomePage
