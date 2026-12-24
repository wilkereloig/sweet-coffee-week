import React from 'react'
import { fotoAte } from '../../../data/imageLibrary'

/* Uma edição num cartão da cor dela: foto de um lado, ano e tema do outro. Abre
   a edição no celular (grade da abertura e "Próxima edição"). */
export function CartaoEdicao({ e, ir, largo = false }) {
  return (
    <a className={`ed-cartao${largo ? ' is-largo' : ''}`} data-cor={e.cor} href={`/edicoes/${e.code}`} onClick={ir(e.code)}>
      <img src={fotoAte(e.capa.src, largo ? 960 : 480)} alt="" loading="lazy" decoding="async" style={{ objectPosition: e.capa.position }} />
      <span className="ed-cartao__texto"><b>{e.ano}</b><span>{e.tema}</span></span>
    </a>
  )
}

export default CartaoEdicao
