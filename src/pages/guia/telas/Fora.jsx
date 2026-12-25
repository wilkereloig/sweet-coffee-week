/* Casa que saiu do Guia (a página dela sai do ar) e endereço que não existe: nunca um beco sem saída. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, FORA } from '../../../data/conteudo/guiaApp'
import { ir } from '../nucleo'
import { Acao, CHOCO, DET } from '../partes'
import { Cena } from '../Cena'

export default function Fora({ saiu }) {
  const T = saiu ? FORA.saiu : FORA.errado
  const [termo, setTermo] = React.useState('')
  return (
    <div className="gd-fora">
      <div>
        <h1>{T.titulo}</h1>
        <p>{T.texto}</p>
        {!saiu && (
          <form className="gd-busca" role="search" onSubmit={(e) => { e.preventDefault(); ir('explorar', { q: termo.trim() }) }}>
            <IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={24} />
            <input type="search" value={termo} onChange={(e) => setTermo(e.target.value)} placeholder={APP.buscar} aria-label={APP.buscar} enterKeyHint="search" autoComplete="off" />
          </form>
        )}
        <Acao tela="explorar" desenho="vitrine">{FORA.botao}</Acao>
      </div>
      <Cena nome="saiu" alt={FORA.cena} />
    </div>
  )
}
