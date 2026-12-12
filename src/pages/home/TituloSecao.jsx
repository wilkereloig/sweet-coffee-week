import React from 'react'
import IconeSCW from '../../components/IconeSCW'

/* Título de seção da Home com o ícone do assunto antes do texto (Wilker 12/12:
   "usa os ícones nos títulos"). Ícone cheio, duas cores, do tamanho da letra. */
export function TituloSecao({ id, desenho, cor = '#3D1308', det = '#F10767', className = '', children }) {
  return (
    <h2 id={id} className={`hm-h2 hm-h2--ic ${className}`.trim()}>
      <span className="hm-h2__ic" aria-hidden="true"><IconeSCW nome={desenho} cor={cor} cor2={det} tamanho="100%" /></span>
      <span>{children}</span>
    </h2>
  )
}

export default TituloSecao
