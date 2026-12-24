import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { ESTANTE } from '../../data/conteudo/sweetAwards'

/* Folha do celular (<dialog> nativo) com a lista completa: edições ou categorias.
   `abrir` = o conteúdo do botão que a chama; `children(fechar)` = a lista. */
export function Folha({ id, titulo, rotulo, className, abrir, children }) {
  const folha = React.useRef(null)
  const fechar = () => folha.current.close()
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" aria-label={rotulo} onClick={() => folha.current.showModal()}>{abrir}</button>
      {/* Sem respiro no <dialog>: clique nele = clique no véu. */}
      <dialog ref={folha} className="aw-folha" aria-labelledby={id} onClick={(e) => { if (e.target === folha.current) fechar() }}>
        <div className="aw-folha__corpo">
          <div className="aw-folha__topo">
            <h2 id={id}>{titulo}</h2>
            <button type="button" aria-label={ESTANTE.fechar} onClick={fechar}><IconeSCW nome="fechar" tamanho={24} /></button>
          </div>
          {children(fechar)}
        </div>
      </dialog>
    </>
  )
}

export default Folha
