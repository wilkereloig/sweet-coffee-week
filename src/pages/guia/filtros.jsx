/* A busca do Guia: o que está marcado, a conta e as fichas. O estado vive no endereço: dá para voltar e compartilhar.
   Ordem da lista: por bairro, ou a mais perto de você. Nunca por nota (o Guia não tem ranking).
   As telas (cel/Explorar.jsx, cel/Mapa.jsx e pc/Explorar.jsx) decidem onde cada coisa aparece. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { APP, EXPLORAR as T, TIPOS, OCASIOES, SELOS, NOME_DO_SELO } from '../../data/conteudo/guiaApp'
import { casaCombina, distancia, usePosicao, link, gravarFiltro, porBairro } from './nucleo'
import { CHOCO, DET } from './partes'

const LISTAS = ['tipo', 'para', 'rest', 'amb', 'selo']
const SIMPLES = ['perto', 'encomenda', 'lista']
const lerFiltros = (q) => ({
  q: q.get('q') || '',
  ...Object.fromEntries(SIMPLES.map((k) => [k, q.has(k)])),
  ...Object.fromEntries(LISTAS.map((k) => [k, q.get(k)?.split(',') || []])),
})
const VAZIO = lerFiltros(new URLSearchParams())
const enderecoDe = (tela, f) => link(tela, { q: f.q, ...Object.fromEntries(SIMPLES.map((k) => [k, f[k] ? 1 : ''])), ...Object.fromEntries(LISTAS.map((k) => [k, f[k].join(',')])) })

function filtrar(casas, f, lista) {
  const algum = (marcados, tem) => !marcados.length || marcados.some((o) => tem.includes(o))
  return casas.filter((c) => casaCombina(c, f.q, NOME_DO_SELO) && (!f.lista || lista.includes(c.id)) && (!f.encomenda || c.encomenda) && algum(f.tipo, [c.tipo]) && algum(f.para, c.ocasioes)
    && f.rest.every((o) => c.restricoes.includes(o)) && algum(f.amb, c.ambiente) && algum(f.selo, c.selos))
}

export const Ficha = ({ on, desenho, children, ...resto }) => (
  <button type="button" className="gd-ficha" aria-pressed={on} {...resto}>{desenho && <IconeSCW nome={desenho} cor={on ? '#FEF0DD' : CHOCO} cor2={on ? '#FDBB1A' : DET} tamanho={28} />}{children}</button>
)
const Grupo = ({ nome, nota, children }) => <fieldset className="gd-grupo"><legend>{nome}</legend><div>{children}</div>{nota && <p>{nota}</p>}</fieldset>

/** O cenário da lista: vale quando ela é de um tipo só ou, sem tipo, de uma ocasião só. */
function lugarDe(f) {
  if (f.q || f.lista) return null
  const [cena, lista, [id, ...mais]] = f.tipo.length ? ['hoje', TIPOS, f.tipo] : ['ocasiao', OCASIOES, f.para]
  const so = mais.length ? -1 : lista.findIndex((o) => o.id === id)
  return so < 0 ? null : { cena, so, titulo: id }
}

export function useFiltros({ dados, endereco, lista }) {
  const { tela, q } = endereco
  const [f, setF] = React.useState(() => lerFiltros(q))
  const { pos, falhou, pedir } = usePosicao()
  const veio = React.useRef(q)
  /* Endereço novo com a tela já aberta (busca do alto, no computador): vale o que veio nele. */
  React.useEffect(() => { if (veio.current !== q) { veio.current = q; setF(lerFiltros(q)) } }, [q])
  React.useEffect(() => { gravarFiltro(enderecoDe(tela, f)) }, [tela, f])
  React.useEffect(() => { if (f.perto) pedir() }, [f.perto, pedir])

  const casas = React.useMemo(() => {
    const r = porBairro(filtrar(dados.casas, f, lista))
    return pos ? r.map((c) => ({ ...c, _d: distancia(pos, c) })).sort((a, b) => a._d - b._d) : r
  }, [dados.casas, f, lista, pos])
  const mudar = (k, v) => setF((x) => ({ ...x, [k]: v }))
  const troca = (k, id) => setF((x) => ({ ...x, [k]: x[k].includes(id) ? x[k].filter((y) => y !== id) : [...x[k], id] }))
  const n = LISTAS.reduce((s, k) => s + f[k].length, 0) + SIMPLES.filter((k) => f[k]).length
  /* A ficha some quando nenhuma casa do Guia tem aquilo: filtro nunca leva a lista vazia sozinho. */
  const fichas = (k, opcoes, tem) => opcoes.filter(([id]) => dados.casas.some((c) => tem(c).includes(id)))
    .map(([id, desenho, nome]) => <Ficha key={id} on={f[k].includes(id)} desenho={desenho} onClick={() => troca(k, id)}>{nome || id}</Ficha>)
  const tipos = fichas('tipo', TIPOS.map((t) => [t.id, t.desenho]), (c) => [c.tipo])
  return {
    f, casas, n, pos, pedir, mudar, troca, tipos, perto: f.perto && falhou, semPosicao: falhou,
    limpar: () => setF(VAZIO),
    lugar: lugarDe(f),
    quantas: T.titulo(casas.length, n > 0 || !!f.q),
    marcados: [...LISTAS.flatMap((k) => f[k].map((v) => [k, v, NOME_DO_SELO[v] || v])), ...SIMPLES.filter((k) => f[k] && T[k]).map((k) => [k, null, T[k]])],
    tirar: (k, v) => (v ? troca(k, v) : mudar(k, false)),
    grupos: (comTipo) => (
      <>
        <div className="gd-grupo gd-grupo--solto">
          <Ficha on={f.perto} desenho="pin" onClick={() => mudar('perto', !f.perto)}>{T.perto}</Ficha>
          <Ficha on={f.encomenda} desenho="caixa-bolo" onClick={() => mudar('encomenda', !f.encomenda)}>{T.encomenda}</Ficha>
        </div>
        {comTipo && <Grupo nome={T.tipo}>{tipos}</Grupo>}
        <Grupo nome={T.para}>{fichas('para', OCASIOES.map((o) => [o.id, o.desenho]), (c) => c.ocasioes)}</Grupo>
        <Grupo nome={T.restricao} nota={T.notaRestricao}>{fichas('rest', T.restricoes, (c) => c.restricoes)}</Grupo>
        <Grupo nome={T.ambiente}>{fichas('amb', T.ambientes, (c) => c.ambiente)}</Grupo>
        <Grupo nome={T.selo}>{fichas('selo', SELOS.map((s) => [s.id, s.desenho, s.nome]), (c) => c.selos)}</Grupo>
      </>
    ),
  }
}

/** O campo de busca. Enter fecha o teclado; o X limpa e deixa o cursor no lugar. */
export const Busca = React.forwardRef(function Busca({ valor, mudar, aoEnviar, className = '' }, fora) {
  const dentro = React.useRef(null)
  React.useImperativeHandle(fora, () => dentro.current)
  return (
    <form className={`gd-busca ${className}`.trim()} role="search" onSubmit={(e) => { e.preventDefault(); if (aoEnviar) aoEnviar(); else dentro.current.blur() }}>
      <IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={24} />
      <input ref={dentro} type="search" value={valor} onChange={(e) => mudar(e.target.value)} placeholder={APP.buscar} aria-label={APP.buscar} enterKeyHint="search" autoComplete="off" />
      {valor && <button type="button" onClick={() => { mudar(''); dentro.current.focus() }} aria-label={T.limparBusca}><IconeSCW nome="fechar" cor={CHOCO} tamanho={20} /></button>}
    </form>
  )
})
export const Nada = ({ q }) => <p className="gd-nada"><b>{q ? T.nadaBusca(q) : T.nadaFiltro}</b> {q ? T.dicaBusca : T.dicaFiltro}</p>
