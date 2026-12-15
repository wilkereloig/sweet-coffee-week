import React from 'react'
import { TituloSecao } from '../../components/TituloSecao'
import { CURIOSIDADES } from '../../data/conteudo/curiosidades'
import { EDICOES } from '../edicoes/acervo'
import { buscar, letraDe } from './consulta'
import { instagramDaMarca } from '../../data/imageLibrary'
import IconeSCW from '../../components/IconeSCW'

/*
 * TODAS AS MARCAS, DE A A Z — as que já participaram, com busca por parte do
 * nome (sem acento) e o índice de letras. Tocar numa marca abre as edições de
 * que ela participou, cada uma com a porta para a página da edição.
 */
const T = CURIOSIDADES.marcas
const TEMA = Object.fromEntries(EDICOES.map((e) => [e.code, e.tema]))

export function TodasAsMarcas({ marcas, navigate }) {
  const [termo, setTermo] = React.useState('')
  const [aberta, setAberta] = React.useState(null)
  const achadas = React.useMemo(() => buscar(marcas, termo), [marcas, termo])
  const grupos = React.useMemo(() => {
    const g = new Map()
    for (const m of achadas) {
      const l = letraDe(m.nome)
      if (!g.has(l)) g.set(l, [])
      g.get(l).push(m)
    }
    return [...g.entries()]
  }, [achadas])
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const irLetra = (l) => (e) => { e.preventDefault(); document.getElementById(`cu-letra-${l}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

  return (
    <section id="marcas" className="scw-secao scw-cu-marcas" aria-labelledby="cu-marcas-titulo">
      <TituloSecao id="cu-marcas-titulo" desenho="loja">{T.titulo}</TituloSecao>
      <div className="scw-cu-busca">
        <label htmlFor="cu-busca">{T.rotuloBusca}</label>
        <input id="cu-busca" type="search" value={termo} placeholder={T.dica} autoComplete="off"
          onChange={(e) => { setTermo(e.target.value); setAberta(null) }} />
        <p aria-live="polite">{T.contagem(achadas.length, marcas.length)}</p>
      </div>
      {grupos.length > 1 && (
        <nav className="scw-cu-letras" aria-label={T.indice}>
          {grupos.map(([l]) => <a key={l} href={`#cu-letra-${l}`} onClick={irLetra(l)}>{l}</a>)}
        </nav>
      )}
      {achadas.length === 0 && <p className="scw-cu-vazio">{T.vazio(termo)}</p>}
      <div className="scw-cu-grupos">
        {grupos.map(([l, lista]) => (
          <div key={l} className="scw-cu-grupo">
            <h3 id={`cu-letra-${l}`}>{l}</h3>
            <ul>
              {lista.map((m) => {
                const aqui = aberta === m.nome
                const id = `cu-ed-${m.nome.replace(/[^a-z0-9]+/gi, '-')}`
                return (
                  <li key={m.nome} className={aqui ? 'is-aberta' : undefined}>
                    <button type="button" aria-expanded={aqui} aria-controls={id} aria-label={T.abrir(m.nome)} onClick={() => setAberta(aqui ? null : m.nome)}>
                      <span>{m.nome}</span><small>{T.edicoes(m.n)}</small>
                    </button>
                    {aqui && (
                      <div id={id}>
                        <ul className="scw-cu-eds">
                          {m.edicoes.map((c) => (
                            <li key={c}><a href={`/edicoes/${c}`} onClick={ir(`/edicoes/${c}`)}><b>{c}</b> {TEMA[c] || ''}</a></li>
                          ))}
                        </ul>
                        {(() => { const ig = instagramDaMarca(m.nome); return ig && (
                          <a className="scw-ig" href={ig.href} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" tamanho={18} />{ig.arroba}</a>
                        ) })()}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TodasAsMarcas
