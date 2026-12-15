import React from 'react'
import IconeSCW from '../../components/IconeSCW'

/* Seletor de edição do pódio (manual B9: "um seletor de edição troca o pódio no
   lugar"). Um botão com a edição aberta; ele abre uma folha (manual §13) com as
   edições premiadas, da mais recente para a mais antiga. Fecha no botão, no Esc
   ou tocando fora; escolher fecha e troca o pódio. */
export function SeletorEdicao({ edicoes, atual, escolher, textos }) {
  const folha = React.useRef(null)
  const ed = edicoes.find((e) => e.code === atual)
  const abrir = () => folha.current?.showModal()
  const fechar = () => folha.current?.close()
  const foraDaFolha = (e) => { if (e.target === folha.current) fechar() }
  return (
    <>
      <button type="button" className="scw-sa-edicao" onClick={abrir} aria-haspopup="dialog">
        <IconeSCW nome="edicao" cor="currentColor" cor2="var(--scw-magenta)" tamanho={26} />
        <span><b>{ed.tema}</b> {ed.code}</span>
        <span className="scw-sr">. {textos.escolher}</span>
      </button>
      <dialog ref={folha} className="scw-sa-folha" aria-labelledby="sa-folha-titulo" onClick={foraDaFolha}>
        <div className="scw-sa-folha__dentro">
          <h3 id="sa-folha-titulo">{textos.folhaTitulo}</h3>
          <ul>
            {edicoes.map((e) => (
              <li key={e.code}>
                <button type="button" aria-pressed={e.code === atual} onClick={() => { escolher(e.code); fechar() }}>
                  <b>{e.tema}</b><span>{e.code}</span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="scw-sa-folha__fechar" onClick={fechar}>{textos.fechar}</button>
        </div>
      </dialog>
    </>
  )
}

export default SeletorEdicao
