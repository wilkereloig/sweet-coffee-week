import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { useContagem } from '../../hooks/useContagem'

/* ============================================================================
   B6 · Números (manual §15 e §14). Tipografia grande, um número por linha; a
   unidade leva a cor da linha e o que mede fica ao lado. O "+" e o "R$" vão na
   metade do tamanho (manual §14; Wilker 14/12). Número dentro da forma fluida
   foi reprovado (Wilker 12/12).
   `numeros` = [{ chave, antes, valor, depois, mede, decimais }]: o valor sobe
   contando quando a faixa entra na tela. `grupo` = uma segunda leva, pequena,
   em grade ({ titulo, itens: [{ texto, mede }] }). `pagina` = bloco na cor da
   página, tinta chocolate (a Home usa o chocolate).
   ========================================================================= */
const CORES = ['var(--scw-amarelo)', 'var(--scw-ciano)', 'var(--scw-magenta)']

export function Numeros({ id, titulo, desenho = 'pin', numeros, frase, nota, grupo, pagina = false, clara = false }) {
  const faixa = React.useRef(null)
  /* Constante por montagem: a contagem não reinicia a cada render. */
  const alvos = React.useMemo(() => numeros.map((n) => Math.round(n.valor * 10 ** (n.decimais || 0))), [numeros])
  const contagens = useContagem(alvos, faixa)
  const escrever = (n, i) => (contagens[i] / 10 ** (n.decimais || 0))
    .toLocaleString('pt-BR', { minimumFractionDigits: n.decimais || 0, maximumFractionDigits: n.decimais || 0 })
  return (
    <section className={`scw-secao scw-numeros${pagina ? ' scw-numeros--pagina' : ''}${clara ? ' scw-numeros--clara' : ''}`} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} cor={pagina || clara ? '#3D1308' : '#FEF0DD'} det={pagina ? '#FEF0DD' : clara ? '#F10767' : '#FDBB1A'}>{titulo}</TituloSecao>
      <ul className="scw-numeros__linhas" ref={faixa}>
        {numeros.map((n, i) => (
          <li key={n.chave} style={{ '--n': CORES[i % CORES.length] }}>
            <strong className="scw-numeros__valor">
              {n.antes && <small className="scw-numeros__antes">{n.antes.trim()}</small>}
              {escrever(n, i)}
              {n.depois && <small>{n.depois.trim()}</small>}
            </strong>
            <span className="scw-numeros__mede">{n.mede}</span>
          </li>
        ))}
      </ul>
      {grupo && (
        <div className="scw-numeros__grupo">
          <h3>{grupo.titulo}</h3>
          <ul>
            {grupo.itens.map((g) => <li key={g.mede}><b>{g.texto}</b><span>{g.mede}</span></li>)}
          </ul>
        </div>
      )}
      {frase && <p className="scw-numeros__frase">{frase}</p>}
      {nota && <p className="scw-numeros__nota">{nota}</p>}
    </section>
  )
}

export default Numeros
