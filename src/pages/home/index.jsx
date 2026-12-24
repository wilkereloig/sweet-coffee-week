import React from 'react'
import '../../styles/scw-home.css'
import '../../styles/telas/home-a.css'
import '../../styles/telas/home-b.css'
import '../../styles/telas/home-celular.css'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'
import { Abertura } from './secoes/Abertura'
import { UltimaEdicao } from './secoes/UltimaEdicao'
import { ComoFunciona } from './secoes/ComoFunciona'
import { TemaATema } from './secoes/TemaATema'
import { NaCidade } from './secoes/NaCidade'
import { QuemViveu } from './secoes/QuemViveu'
import { Portas } from './secoes/Portas'
import { Realizadora } from '../../components/blocos/Realizadora'
import '../../../docs/manual-marca/scw-forma.js'
import { useDestaqueTitulos } from './useHome'
import { semEncaixe } from '../../hooks/semEncaixe'

/* ============================================================================
   Home / "O festival" — ordem do site cinza (home-cinza.html, Wilker 12/12),
   visual do manual da marca (docs/manual-marca/index.html, blocos B1–B17).
   01 Abertura · 02 A Cartoon (pódio, Lovers, casas e parceiros) · 03 Como funciona · 04 Tema a tema (B17)
   · 05 O festival em Natal (B6) · 06 Quem viveu conta (B11)
   · 07 Quero participar (três portas) · 08 F2 Experience.
   Tela a tela (Wilker, 24/12: "tem muitas seções que podem estar na mesma tela"):
   04 com 05, no computador, e 07 com 08, sempre, dividem a tela.
   Celular (Wilker, 24/12): tudo à vista, sem galeria (`data-leitura`); cada
   rolada leva à próxima parada (hooks/useParadas.js). CSS: styles/telas/home-celular.css.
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
    semEncaixe()
    alvo.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' })
    alvo.querySelector('h2')?.focus({ preventScroll: true })
  }

  return (
    <div className="hm" ref={raizRef} data-leitura="">
      <Abertura ir={ir} rolarPara={rolarPara} />
      <UltimaEdicao ir={ir} />
      <ComoFunciona ir={ir} />
      <div className="hm-colecao" data-tela="">
        <TemaATema ir={ir} />
        <NaCidade ir={ir} />
      </div>
      <QuemViveu ir={ir} />
      <div className="hm-fim" data-tela="">
        <Portas ir={ir} />
        <Realizadora id="hm-f2" faixa />
      </div>
    </div>
  )
}

export default HomePage
