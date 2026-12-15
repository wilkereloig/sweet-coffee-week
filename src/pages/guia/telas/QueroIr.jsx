/* Quero ir: as casas guardadas neste aparelho (sem conta). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP } from '../../../data/conteudo/guia'
import { link, estaAberta } from '../nucleo'
import { CartaoCasa, Faixa, CHOCO, DET, aoClicarLink } from '../partes'

export default function QueroIr({ dados, lista, alternar }) {
  const casas = lista.map((id) => dados.casas.find((c) => c.id === id)).filter(Boolean)
  const href = link('explorar')
  return (
    <div className="gd-tela gd-quero">
      <h1 className="gd-h1 gd-h1--tela"><IconeSCW nome="pin-coracao" cor={CHOCO} cor2={DET} tamanho={30} />{APP.queroIr.titulo}</h1>
      {casas.length ? (
        <ul className="gd-lista">{casas.map((c) => <li key={c.id}><CartaoCasa casa={c} linha salva alternar={alternar} /></li>)}</ul>
      ) : (
        <>
          <div className="gd-vazio gd-vazio--ilustrado">
            <span className="gd-vazio__ic"><IconeSCW nome="pin-coracao" cor={CHOCO} cor2={DET} tamanho={48} /></span>
            <p>{APP.queroIr.vazio}</p>
            {dados.casas.length > 0 && <a className="gd-bt" href={href} onClick={aoClicarLink(href)}>{APP.queroIr.explorar}</a>}
          </div>
          {dados.casas.length > 0 && (
            <Faixa titulo={APP.queroIr.sugestao} id="gd-quero-sug">
              {[...dados.casas].sort((a, b) => Number(estaAberta(b)) - Number(estaAberta(a))).slice(0, 6).map((c) => (
                <CartaoCasa key={c.id} casa={c} salva={false} alternar={alternar} />
              ))}
            </Faixa>
          )}
        </>
      )}
    </div>
  )
}
