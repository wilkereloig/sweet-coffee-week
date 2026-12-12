import React from 'react'
import casa from '../../docs/manual-marca/icones/source/casa.svg?raw'
import laco from '../../docs/manual-marca/icones/source/laco.svg?raw'
import medalha from '../../docs/manual-marca/icones/source/medalha.svg?raw'
import loja from '../../docs/manual-marca/icones/source/loja.svg?raw'
import megafone from '../../docs/manual-marca/icones/source/megafone.svg?raw'
import envelope from '../../docs/manual-marca/icones/source/envelope.svg?raw'
import usuario from '../../docs/manual-marca/icones/source/usuario.svg?raw'
import mais from '../../docs/manual-marca/icones/source/mais.svg?raw'
import cafe from '../../docs/manual-marca/icones/source/cafe.svg?raw'
import '../../docs/manual-marca/icones.js'

/* Ícones do manual (block, grade 24, duas cores): só os que a casca usa vão no
   pacote. O desenho e a 2ª cor vêm de docs/manual-marca/icones.js, a fonte única. */
window.SCW_ICONES_SRC = Object.assign(window.SCW_ICONES_SRC || {}, {
  casa, laco, medalha, loja, megafone, envelope, usuario, mais, cafe,
})

export default function IconeSCW({ nome, cor, cor2, tamanho = 24, contorno = false }) {
  const ref = React.useRef(null)
  React.useEffect(() => { window.scwDesenharIcone?.(ref.current) }, [nome, cor, cor2])
  return (
    <i
      ref={ref}
      className="ic"
      data-ic={nome}
      data-cor={cor}
      data-cor2={cor2 || cor}
      data-contorno={contorno ? '' : undefined}
      style={{ width: tamanho, height: tamanho, display: 'inline-flex', flex: '0 0 auto' }}
      aria-hidden="true"
    />
  )
}

/* Par contorno + cheio: o contorno lê bem em repouso; o cheio, em duas cores,
   aparece quando o item está aberto ou recebe o mouse (CSS em .ic-duplo). */
export function IconeDuplo({ nome, cor, cor2, tamanho = 24 }) {
  return (
    <span className="ic-duplo" aria-hidden="true">
      <span className="ic-duplo__contorno"><IconeSCW nome={nome} cor={cor} cor2={cor2} tamanho={tamanho} contorno /></span>
      <span className="ic-duplo__cheio"><IconeSCW nome={nome} cor={cor} cor2={cor2} tamanho={tamanho} /></span>
    </span>
  )
}
