/* Natal no Guia (temporada, Wilker 15/12/2026): prazos de encomenda, sobremesa da ceia,
   presentes doces e o roteiro de presentes. Tudo sai do dado `natal` de cada casa;
   sem casa com `natal`, a tela mostra o vazio e o Início esconde a chamada. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, NATAL } from '../../../data/conteudo/guia'
import { link } from '../nucleo'
import { CartaoCasa, CHOCO, DET, aoClicarLink } from '../partes'

const CREME = '#FEF0DD'
const dia = (d) => { const [dd, mm] = d.split('/').map(Number); return mm * 100 + dd }

export function casasDeNatal(casas) { return casas.filter((c) => c.natal) }

export default function Natal({ dados, lista, alternar }) {
  const casas = casasDeNatal(dados.casas)
  if (!casas.length) {
    return <div className="gd-tela"><h1 className="gd-h1 gd-h1--tela">{NATAL.titulo}</h1><p className="gd-vazio">{APP.vazioReal}</p></div>
  }
  const prazos = [...casas].sort((a, b) => dia(a.natal.ate) - dia(b.natal.ate))
  const roteiro = dados.roteiros.find((r) => r.id === NATAL.roteiro)
  const porId = Object.fromEntries(dados.casas.map((c) => [c.id, c]))

  return (
    <div className="gd-tela gd-natal">
      <header className="gd-natal__topo">
        <IconeSCW nome="arvore-natal" cor={CREME} cor2="#FDBB1A" tamanho={48} />
        <h1 className="gd-h1">{NATAL.titulo}</h1>
        <p className="gd-lead">{NATAL.lead}</p>
      </header>

      <section className="gd-natal__prazos" aria-labelledby="gd-prazos-t">
        <h2 id="gd-prazos-t" className="gd-h2"><IconeSCW nome="relogio" cor={CHOCO} cor2={DET} tamanho={24} />{NATAL.prazosTitulo}</h2>
        <p className="gd-natal__sub">{NATAL.prazosTexto}</p>
        <ol className="gd-prazos">
          {prazos.map((c) => {
            const href = link('casa', { id: c.id })
            return (
              <li key={c.id}>
                <a href={href} onClick={aoClicarLink(href)} className="gd-prazo">
                  <span className="gd-prazo__data">{c.natal.ate}</span>
                  <span className="gd-prazo__txt"><strong>{c.nome}</strong><span>{c.natal.itens.join(' · ')}</span></span>
                </a>
              </li>
            )
          })}
        </ol>
      </section>

      {NATAL.grupos.map((g) => {
        const doGrupo = casas.filter((c) => c.natal.grupos.includes(g.id))
        if (!doGrupo.length) return null
        return (
          <section key={g.id} className="gd-natal__grupo" aria-labelledby={`gd-natal-${g.id}`}>
            <h2 id={`gd-natal-${g.id}`} className="gd-h2"><IconeSCW nome={g.desenho} cor={CHOCO} cor2={DET} tamanho={24} />{g.nome}</h2>
            <ul className="gd-lista">
              {doGrupo.map((c) => (
                <li key={c.id}>
                  <CartaoCasa casa={c} linha salva={lista.includes(c.id)} alternar={alternar}
                    extra={<><span className="gd-cartao__pedir">{c.natal.itens.join(' · ')}</span><span className="gd-cartao__prazo">{NATAL.ate(c.natal.ate)}</span></>} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      {roteiro && (
        <section className="gd-natal__roteiro" aria-labelledby="gd-natal-rot">
          <h2 id="gd-natal-rot" className="gd-h2"><IconeSCW nome="trajeto" cor={CHOCO} cor2={DET} tamanho={24} />{roteiro.nome}</h2>
          <p className="gd-natal__sub">{roteiro.resumo}</p>
          <ol className="gd-natal__paradas">
            {roteiro.casas.map((id, i) => {
              const c = porId[id]
              if (!c) return null
              const href = link('casa', { id })
              return (
                <li key={id}>
                  <a href={href} onClick={aoClicarLink(href)}>
                    <img src={c.foto.mini} alt="" loading="lazy" />
                    <span className="gd-natal__n">{i + 1}</span>
                    <span><strong>{c.nome}</strong><span>{c.bairro}</span></span>
                  </a>
                </li>
              )
            })}
          </ol>
        </section>
      )}
    </div>
  )
}
