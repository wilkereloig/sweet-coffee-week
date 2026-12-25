/* Busca e filtros. Computador: filtros à esquerda, casas em grade. Celular: busca fixa no
   alto, filtros numa folha. Com um tipo ou uma ocasião só, a lista abre com o cenário dela, o mesmo da entrada. O estado vive no endereço: dá para voltar e compartilhar.
   Ordem: por bairro, ou a mais perto de você. Nunca por nota (o Guia não tem ranking). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { useMidia } from '../../../components/blocos/useMidia'
import { APP, EXPLORAR as T, TIPOS, OCASIOES, SELOS, NOME_DO_SELO } from '../../../data/conteudo/guiaApp'
import { casaCombina, distancia, usePosicao, link, gravarFiltro, porBairro } from '../nucleo'
import { AcaoBt, CartaoCasa, Folha, CHOCO, DET } from '../partes'
import { Lugar } from '../Lugar'

const LISTAS = ['tipo', 'para', 'rest', 'amb', 'selo']
const SIMPLES = ['perto', 'encomenda']
const lerFiltros = (q) => ({
  q: q.get('q') || '',
  ...Object.fromEntries(SIMPLES.map((k) => [k, q.has(k)])),
  ...Object.fromEntries(LISTAS.map((k) => [k, q.get(k)?.split(',') || []])),
})
const VAZIO = lerFiltros(new URLSearchParams())
const enderecoDe = (f) => link('explorar', { q: f.q, ...Object.fromEntries(SIMPLES.map((k) => [k, f[k] ? 1 : ''])), ...Object.fromEntries(LISTAS.map((k) => [k, f[k].join(',')])) })

function filtrar(casas, f) {
  const algum = (marcados, tem) => !marcados.length || marcados.some((o) => tem.includes(o))
  return casas.filter((c) => casaCombina(c, f.q, NOME_DO_SELO) && (!f.encomenda || c.encomenda) && algum(f.tipo, [c.tipo]) && algum(f.para, c.ocasioes)
    && f.rest.every((o) => c.restricoes.includes(o)) && algum(f.amb, c.ambiente) && algum(f.selo, c.selos))
}

const Ficha = ({ on, desenho, children, ...resto }) => (
  <button type="button" className="gd-ficha" aria-pressed={on} {...resto}>{desenho && <IconeSCW nome={desenho} cor={on ? '#FEF0DD' : CHOCO} cor2={on ? '#FDBB1A' : DET} tamanho={28} />}{children}</button>
)
const Grupo = ({ nome, nota, children }) => <fieldset className="gd-grupo"><legend>{nome}</legend><div>{children}</div>{nota && <p>{nota}</p>}</fieldset>

/** O cenário da lista: vale quando ela é de um tipo só ou, sem tipo, de uma ocasião só. */
function lugarDe(f) {
  if (f.q) return null
  const [cena, lista, [id, ...mais]] = f.tipo.length ? ['hoje', TIPOS, f.tipo] : ['ocasiao', OCASIOES, f.para]
  const so = mais.length ? -1 : lista.findIndex((o) => o.id === id)
  return so < 0 ? null : { cena, so, titulo: id }
}
const FAIXA = { pc: { lado: 0.78, vaga: 0.62 }, cel: { lado: 0.6, sobra: 0.35 } }

export default function Explorar({ dados, endereco, lista, alternar }) {
  const [f, setF] = React.useState(() => lerFiltros(endereco.q))
  const [folha, setFolha] = React.useState(false)
  const fechar = React.useCallback(() => setFolha(false), [])
  const largo = useMidia('(min-width: 901px)')
  const busca = React.useRef(null)
  const { pos, falhou, pedir } = usePosicao()

  React.useEffect(() => { gravarFiltro(enderecoDe(f)) }, [f])
  React.useEffect(() => { if (f.perto) pedir() }, [f.perto, pedir])
  React.useEffect(() => { if (endereco.q.has('foco')) busca.current.focus({ preventScroll: true }) }, [endereco])

  const nFiltros = LISTAS.reduce((n, k) => n + f[k].length, 0) + SIMPLES.filter((k) => f[k]).length
  let casas = porBairro(filtrar(dados.casas, f))
  if (f.perto && pos) casas = casas.map((c) => ({ ...c, _d: distancia(pos, c) })).sort((a, b) => a._d - b._d)
  const limpar = () => setF(VAZIO)
  const mudar = (k, v) => setF((x) => ({ ...x, [k]: v }))
  const troca = (k, id) => setF((x) => ({ ...x, [k]: x[k].includes(id) ? x[k].filter((y) => y !== id) : [...x[k], id] }))
  /* A ficha some quando nenhuma casa do Guia tem aquilo: filtro nunca leva a lista vazia sozinho. */
  const fichas = (k, opcoes, tem) => opcoes.filter(([id]) => dados.casas.some((c) => tem(c).includes(id)))
    .map(([id, desenho, nome]) => <Ficha key={id} on={f[k].includes(id)} desenho={desenho} onClick={() => troca(k, id)}>{nome || id}</Ficha>)

  const filtros = (
    <>
      <div className="gd-grupo gd-grupo--solto">
        <Ficha on={f.perto} desenho="pin" onClick={() => mudar('perto', !f.perto)}>{T.perto}</Ficha>
        <Ficha on={f.encomenda} desenho="caixa-bolo" onClick={() => mudar('encomenda', !f.encomenda)}>{T.encomenda}</Ficha>
      </div>
      <Grupo nome={T.tipo}>{fichas('tipo', TIPOS.map((t) => [t.id, t.desenho]), (c) => [c.tipo])}</Grupo>
      <Grupo nome={T.para}>{fichas('para', OCASIOES.map((o) => [o.id, o.desenho]), (c) => c.ocasioes)}</Grupo>
      <Grupo nome={T.restricao} nota={T.notaRestricao}>{fichas('rest', T.restricoes, (c) => c.restricoes)}</Grupo>
      <Grupo nome={T.ambiente}>{fichas('amb', T.ambientes, (c) => c.ambiente)}</Grupo>
      <Grupo nome={T.selo}>{fichas('selo', SELOS.map((s) => [s.id, s.desenho, s.nome]), (c) => c.selos)}</Grupo>
    </>
  )
  const lugar = lugarDe(f)
  const quantas = T.titulo(casas.length, nFiltros > 0 || !!f.q)
  const marcados = [...LISTAS.flatMap((k) => f[k].map((v) => [k, v, NOME_DO_SELO[v] || v])), ...SIMPLES.filter((k) => f[k]).map((k) => [k, null, T[k]])]

  return (
    <div className="gd-explorar">
      <div className="gd-explorar__busca">
        <form className="gd-busca" role="search" onSubmit={(e) => { e.preventDefault(); busca.current.blur() }}>
          <IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={24} />
          <input ref={busca} type="search" value={f.q} onChange={(e) => mudar('q', e.target.value)} placeholder={APP.buscar} aria-label={APP.buscar} enterKeyHint="search" autoComplete="off" />
          {f.q && <button type="button" onClick={() => { mudar('q', ''); busca.current.focus() }} aria-label={T.limparBusca}><IconeSCW nome="fechar" cor={CHOCO} tamanho={20} /></button>}
        </form>
        {!largo && <button type="button" className="gd-explorar__abre" onClick={() => setFolha(true)}>{T.filtros}{nFiltros > 0 && <b>{nFiltros}</b>}</button>}
      </div>
      {largo && <aside aria-label={T.filtros}>{filtros}</aside>}
      <div className="gd-explorar__res">
        {lugar && <Lugar {...lugar} topo className="gd-lugar--faixa" pc={FAIXA.pc} cel={FAIXA.cel} />}
        <div className="gd-explorar__topo">
          {lugar ? <p className="gd-explorar__n" aria-live="polite">{quantas}</p> : <h1 aria-live="polite">{quantas}</h1>}
          {(nFiltros > 0 || f.q) && <button type="button" className="gd-lk" onClick={limpar}>{T.limpar}</button>}
        </div>
        {!largo && marcados.length > (lugar ? 1 : 0) && (
          <div className="gd-explorar__marcados">{marcados.map(([k, v, nome]) => <button key={k + v} type="button" className="gd-ficha" aria-pressed="true" aria-label={`Tirar ${nome}`} onClick={() => (v ? troca(k, v) : mudar(k, false))}>{nome}<IconeSCW nome="fechar" cor="#FEF0DD" tamanho={18} /></button>)}</div>
        )}
        {f.perto && falhou && <p className="gd-aviso" role="status">{T.semGeo}</p>}
        {casas.length ? (
          <ul className="gd-grade">{casas.map((c) => <li key={c.id}><CartaoCasa casa={c} titulo="h2" linha={!largo} salva={lista.includes(c.id)} alternar={alternar} dist={c._d} sizes="24vw" /></li>)}</ul>
        ) : (
          <p className="gd-nada"><b>{f.q ? T.nadaBusca(f.q) : T.nadaFiltro}</b> {f.q ? T.dicaBusca : T.dicaFiltro}</p>
        )}
      </div>
      {folha && !largo && (
        <Folha titulo={T.filtros} fechar={fechar} rodape={<><button type="button" className="gd-lk" onClick={limpar}>{T.limpar}</button><AcaoBt onClick={fechar}>{T.ver(casas.length)}</AcaoBt></>}>{filtros}</Folha>
      )}
    </div>
  )
}
