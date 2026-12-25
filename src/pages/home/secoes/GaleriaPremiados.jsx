import React from 'react'
import { Podio } from '../../../components/blocos/Podio'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { fotoPremiado } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO as T } from '../../../data/conteudo/home'

/* O pódio da última edição na Home: o bloco B9 (components/blocos/Podio) com as
   fotos de cada item premiado e as logos da Cartoon. */
export const logoDe = (marca) => {
  const casa = CARTOON_PARTICIPANTES.find((x) => x.nome === marca)
  return casa ? logoCartoon(casa.slug) : null
}

export function GaleriaPremiados({ cats, code, acao }) {
  return <Podio cats={cats} categorias={T.categorias} chave={code} acao={acao} fotoDe={(cat, marca) => fotoPremiado(code, cat.nome, marca)} logoDe={logoDe} />
}

export default GaleriaPremiados
