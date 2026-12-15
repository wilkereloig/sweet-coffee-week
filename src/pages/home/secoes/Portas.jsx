import React from 'react'
import { PARTICIPAR as T } from '../../../data/conteudo/home'
import { fotosHome } from '../../../data/imageLibrary'
import { Portas as BlocoPortas } from '../../../components/blocos/Portas'

/* ============================================================================
   07 Quero participar (site cinza, 12/12; crítica 12/12): as três portas da
   Home no bloco B18 do sistema (components/blocos/Portas.jsx). A casa (quem
   converte) é a porta grande; empresa e Sweet Lover se empilham ao lado.
   ========================================================================= */
const FOTOS = fotosHome('portas')

export function Portas({ ir }) {
  const portas = T.portas.map((p) => ({
    ...p,
    foto: FOTOS[p.id],
    tamanho: p.id === 'casa' ? 'g' : 'p',
    href: p.rota,
    aoClicar: p.externo ? undefined : ir(p.rota),
  }))
  return <BlocoPortas id="hm-tres-titulo" titulo={T.titulo} portas={portas} />
}

export default Portas
