import React from 'react'
import IconeSCW from './IconeSCW'

/* Título de seção (peça do sistema, manual §16) com o ícone do assunto antes do texto (Wilker 12/12:
   "usa os ícones nos títulos"). Ícone cheio, duas cores, do tamanho da letra. */
export function TituloSecao({ id, desenho, cor = '#3D1308', det = '#F10767', className = '', nivel = 2, children }) {
  const Tit = `h${nivel}`
  return (
    <Tit id={id} className={`scw-tit scw-tit--ic ${className}`.trim()}>
      <span className="scw-tit__ic" aria-hidden="true"><IconeSCW nome={desenho} cor={cor} cor2={det} tamanho="100%" /></span>
      <span>{children}</span>
    </Tit>
  )
}

export default TituloSecao
