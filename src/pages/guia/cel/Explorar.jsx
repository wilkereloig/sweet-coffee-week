/* A lista no celular: voltar, busca e filtros numa linha que acompanha a rolagem; os filtros abrem numa folha. Com um tipo ou
   uma ocasião só, a lista abre com o cenário dela, o mesmo da entrada. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, EXPLORAR as T } from '../../../data/conteudo/guiaApp'
import { voltar } from '../nucleo'
import { AcaoBt, CartaoCasa, Folha, CHOCO, DET } from '../partes'
import { Lugar } from '../Lugar'
import { Busca, Nada, useFiltros } from '../filtros'

const FAIXA = { lado: 0.6, sobra: 0.35 }

export default function Explorar({ dados, endereco, lista, alternar }) {
  const x = useFiltros({ dados, endereco, lista })
  const [folha, setFolha] = React.useState(false)
  const fechar = React.useCallback(() => setFolha(false), [])
  const busca = React.useRef(null)
  React.useEffect(() => { if (endereco.q.has('foco')) busca.current.focus({ preventScroll: true }) }, [endereco])
  return (
    <div className="gc-lista">
      <div className="gc-lista__alto">
        <button type="button" className="gc-lista__volta" onClick={voltar} aria-label={APP.voltar}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={26} /></button>
        <Busca ref={busca} valor={x.f.q} mudar={(v) => x.mudar('q', v)} />
        <button type="button" className="gc-lista__filtros" onClick={() => setFolha(true)} aria-label={x.n ? `${T.filtros}: ${x.n}` : T.filtros}><IconeSCW nome="filtro" cor="#FEF0DD" cor2="#FDBB1A" tamanho={26} />{x.n > 0 && <b>{x.n}</b>}</button>
      </div>
      {x.lugar && <Lugar {...x.lugar} topo className="gd-lugar--faixa" cel={FAIXA} />}
      <div className="gc-lista__res">
        <div className="gc-lista__topo">
          {x.lugar ? <p aria-live="polite">{x.quantas}</p> : <h1 aria-live="polite">{x.quantas}</h1>}
          {(x.n > 0 || x.f.q) && <button type="button" className="gd-lk" onClick={x.limpar}>{T.limpar}</button>}
        </div>
        {x.marcados.length > (x.lugar ? 1 : 0) && (
          <div className="gc-lista__marcados">{x.marcados.map(([k, v, nome]) => <button key={k + v} type="button" className="gd-ficha" aria-pressed="true" aria-label={`Tirar ${nome}`} onClick={() => x.tirar(k, v)}>{nome}<IconeSCW nome="fechar" cor="#FEF0DD" tamanho={18} /></button>)}</div>
        )}
        {x.perto && <p className="gd-aviso" role="status">{T.semGeo}</p>}
        {x.casas.length ? <ul className="gd-linhas">{x.casas.map((c) => <li key={c.id}><CartaoCasa casa={c} titulo="h2" linha salva={lista.includes(c.id)} alternar={alternar} dist={c._d} /></li>)}</ul> : <Nada q={x.f.q} />}
      </div>
      {folha && <Folha titulo={T.filtros} fechar={fechar} rodape={<><button type="button" className="gd-lk" onClick={x.limpar}>{T.limpar}</button><AcaoBt onClick={fechar}>{T.ver(x.casas.length)}</AcaoBt></>}>{x.grupos(true)}</Folha>}
    </div>
  )
}
