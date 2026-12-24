import React from 'react'
import { CardGaleria } from '../../../components/blocos/CardGaleria'
import { fotoPremiado } from '../../../data/imageLibrary'
import { logoDe } from './GaleriaPremiados'

/* Celular: o pódio de uma categoria num card só (Wilker, 24/12/2026), com o 1º, o 2º
   e o 3º lugar passando sozinhos. */
export function PodioGaleria({ cat, code }) {
  const itens = cat.pod.flatMap((p) => p.nomes.map((marca) => ({ ...fotoPremiado(code, cat.nome, marca), lugar: p.pos, nome: marca, logo: logoDe(marca) })))
  return (
    <div className="hm-podio">
      <h3 className="scw-podio__nome">{cat.nome}</h3>
      <CardGaleria itens={itens} nome={`Pódio de ${cat.nome}`} />
    </div>
  )
}

export default PodioGaleria
