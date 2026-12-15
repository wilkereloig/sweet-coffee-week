/* Carimbos: a cartela (na demonstração, um exemplo) e como funciona. Grátis, sem ranking. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { CARIMBOS } from '../../../data/conteudo/guia'
import { CHOCO, DET } from '../partes'

export default function Carimbos({ dados }) {
  const porId = Object.fromEntries(dados.casas.map((c) => [c.id, c]))
  const cartela = dados.cartela
  return (
    <div className="gd-tela gd-carimbos-tela">
      <h1 className="gd-h1 gd-h1--tela"><IconeSCW nome="feito" cor={CHOCO} cor2={DET} tamanho={30} />{CARIMBOS.titulo}</h1>
      {cartela && (
        <section className="gd-cartela" aria-label={CARIMBOS.cartela}>
          <p className="gd-cartela__topo"><strong>{CARIMBOS.cartela}</strong><span>{CARIMBOS.exemplo}</span></p>
          <ol className="gd-cartela__casas">
            {Array.from({ length: cartela.marco }, (_, i) => {
              const c = porId[cartela.visitadas[i]]
              return (
                <li key={i} className={c ? 'is-feito' : ''}>
                  {c ? <><img src={c.foto.mini} alt="" /><span className="gd-cartela__selo"><IconeSCW nome="feito" cor="#FEF0DD" cor2="#FEF0DD" tamanho={22} /></span><span className="gd-cartela__nome">{c.nome}</span></>
                    : <span className="gd-cartela__vazio">{i + 1}</span>}
                </li>
              )
            })}
          </ol>
          <p className="gd-cartela__conta">{cartela.visitadas.length} de {cartela.marco}</p>
        </section>
      )}
      <ol className="gd-passos-app">
        {CARIMBOS.lista.map((p, i) => (
          <li key={p.titulo}><span className="gd-passos-app__n">{i + 1}</span><div><h2 className="gd-h3">{p.titulo}</h2><p>{p.texto}</p></div></li>
        ))}
      </ol>
      <p className="gd-nota">{CARIMBOS.nota}</p>
    </div>
  )
}
