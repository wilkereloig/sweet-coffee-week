/* Explorar. Celular: busca e filtros rápidos fixos no alto, folha com todos os filtros
   e a lista. Computador: busca e todos os filtros à esquerda (sem folha), casas em grade
   com foto à direita. Ordem: por bairro, ou mais perto quando "Perto de mim" está
   ligado. Nunca por nota (o Guia não tem ranking). O estado vive no endereço. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, LISTA, SELOS } from '../../../data/conteudo/guia'
import { casaCombina, estaAberta, distancia, usePosicao, link } from '../nucleo'
import { CartaoCasa, Folha, CHOCO } from '../partes'

const LISTAS = ['tipo', 'para', 'rest', 'amb', 'selo']
const LARGO = '(min-width: 901px)'
function useLargo() {
  const [l, setL] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(LARGO).matches)
  React.useEffect(() => {
    const m = window.matchMedia(LARGO)
    const muda = () => setL(m.matches)
    m.addEventListener('change', muda)
    return () => m.removeEventListener('change', muda)
  }, [])
  return l
}
function lerFiltros(q) {
  const f = { q: q.get('q') || '', aberto: q.has('aberto'), perto: q.has('perto'), encomenda: q.has('encomenda') }
  LISTAS.forEach((k) => { f[k] = q.get(k) ? q.get(k).split(',') : [] })
  return f
}
function gravar(f) {
  const p = {}
  if (f.q) p.q = f.q
  ;['aberto', 'perto', 'encomenda'].forEach((k) => { if (f[k]) p[k] = 1 })
  LISTAS.forEach((k) => { if (f[k].length) p[k] = f[k].join(',') })
  window.history.replaceState(window.history.state, '', link('explorar', p))
}

const RESTRICOES = LISTA.filtros.restricao.opcoes
function aplicar(casas, f, pos) {
  let r = casas.filter((c) => casaCombina(c, f.q)
    && (!f.aberto || estaAberta(c))
    && (!f.encomenda || c.encomenda)
    && (!f.tipo.length || f.tipo.includes(c.tipo))
    && (!f.para.length || f.para.some((o) => c.ocasioes.includes(o)))
    && (!f.rest.length || f.rest.every((o) => c.restricoes.includes(o)))
    && (!f.amb.length || f.amb.some((o) => (c.ambiente || []).includes(o)))
    && (!f.selo.length || f.selo.some((o) => c.selos.includes(o))))
  if (f.perto && pos) r = r.map((c) => ({ ...c, _d: distancia(pos, c) })).sort((a, b) => a._d - b._d)
  else r = [...r].sort((a, b) => a.bairro.localeCompare(b.bairro, 'pt') || a.nome.localeCompare(b.nome, 'pt'))
  return r
}

function Grupo({ rotulo, opcoes, marcadas, alternar, nota }) {
  return (
    <fieldset className="gd-grupo">
      <legend>{rotulo}</legend>
      <div className="gd-chips gd-chips--quebra">
        {opcoes.map((o) => {
          const id = typeof o === 'string' ? o : o.id
          const nome = typeof o === 'string' ? o : o.nome
          return <button key={id} type="button" className="gd-chip" aria-pressed={marcadas.includes(id)} onClick={() => alternar(id)}>{nome}</button>
        })}
      </div>
      {nota && <p className="gd-grupo__nota">{nota}</p>}
    </fieldset>
  )
}

export default function Explorar({ dados, endereco, lista, alternar }) {
  const [f, setF] = React.useState(() => lerFiltros(endereco.q))
  const [folha, setFolha] = React.useState(false)
  const { pos, falhou, pedir } = usePosicao()
  const busca = React.useRef(null)
  const largo = useLargo()

  React.useEffect(() => { gravar(f) }, [f])
  React.useEffect(() => { if (f.perto) pedir() }, [f.perto, pedir])
  React.useEffect(() => { if (endereco.q.has('foco')) busca.current?.focus() }, [endereco])

  const mudar = (k, v) => setF((x) => ({ ...x, [k]: v }))
  const alternarEm = (k) => (id) => setF((x) => ({ ...x, [k]: x[k].includes(id) ? x[k].filter((y) => y !== id) : [...x[k], id] }))
  const rapido = (id) => {
    if (['aberto', 'perto', 'encomenda'].includes(id)) mudar(id, !f[id])
    else alternarEm('rest')(id)
  }
  const ligado = (id) => (['aberto', 'perto', 'encomenda'].includes(id) ? f[id] : f.rest.includes(id))
  const nFiltros = LISTAS.reduce((n, k) => n + f[k].length, 0) + ['aberto', 'perto', 'encomenda'].filter((k) => f[k]).length
  const casas = aplicar(dados.casas, f, pos)
  const limpar = () => setF({ ...lerFiltros(new URLSearchParams()), q: f.q })

  if (!dados.casas.length) {
    return (
      <div className="gd-tela gd-explorar">
        <h1 className="gd-h1 gd-h1--tela">{APP.explorar.titulo}</h1>
        <p className="gd-vazio">{APP.vazioReal}</p>
      </div>
    )
  }

  const campoBusca = (
    <form className="gd-busca" role="search" onSubmit={(e) => { e.preventDefault(); busca.current?.blur() }}>
      <IconeSCW nome="busca" cor={CHOCO} tamanho={22} />
      <input ref={busca} type="search" value={f.q} onChange={(e) => mudar('q', e.target.value)} placeholder={APP.busca} aria-label={APP.busca} enterKeyHint="search" />
      {f.q && <button type="button" className="gd-busca__limpar" onClick={() => mudar('q', '')} aria-label="Limpar busca"><IconeSCW nome="fechar" cor={CHOCO} tamanho={18} /></button>}
    </form>
  )
  const rapidos = (lista) => lista.map((r) => (
    <button key={r.id} type="button" className="gd-chip gd-chip--ic" aria-pressed={ligado(r.id)} onClick={() => rapido(r.id)}>
      <IconeSCW nome={r.desenho} cor={ligado(r.id) ? '#FEF0DD' : CHOCO} tamanho={20} contorno={!ligado(r.id)} />{r.rotulo}
    </button>
  ))
  const grupos = (
    <>
      <Grupo rotulo={LISTA.filtros.tipo.rotulo} opcoes={APP.categorias.lista.map((c) => c.id)} marcadas={f.tipo} alternar={alternarEm('tipo')} />
      <Grupo rotulo={APP.ocasioes.titulo} opcoes={APP.ocasioes.lista.map((o) => o.id)} marcadas={f.para} alternar={alternarEm('para')} />
      <Grupo rotulo={LISTA.filtros.restricao.rotulo} opcoes={RESTRICOES} marcadas={f.rest} alternar={alternarEm('rest')} nota={LISTA.filtros.restricao.nota} />
      <Grupo rotulo={APP.explorar.ambiente.rotulo} opcoes={APP.explorar.ambiente.opcoes} marcadas={f.amb} alternar={alternarEm('amb')} />
      <Grupo rotulo={SELOS.titulo} opcoes={SELOS.tematicos.map((s) => ({ id: s.id, nome: s.nome }))} marcadas={f.selo} alternar={alternarEm('selo')} />
    </>
  )
  const SITUACAO = ['aberto', 'perto', 'encomenda']

  return (
    <div className="gd-tela gd-explorar">
      <h1 className="gd-sr">{APP.explorar.titulo}</h1>
      <p className="gd-sr" aria-live="polite">{APP.explorar.resultado(casas.length)}</p>
      {largo ? (
        <aside className="gd-explorar__lado" aria-label={APP.explorar.filtros}>
          {campoBusca}
          <div className="gd-chips gd-chips--quebra">{rapidos(APP.explorar.rapidos.filter((r) => SITUACAO.includes(r.id)))}</div>
          {grupos}
          {nFiltros > 0 && <button type="button" className="gd-link gd-explorar__limpar" onClick={limpar}>{LISTA.limpar}</button>}
        </aside>
      ) : (
        <div className="gd-explorar__fixo">
          {campoBusca}
          <div className="gd-chips gd-chips--trilho">
            <button type="button" className={`gd-chip gd-chip--filtros${nFiltros ? ' is-ativo' : ''}`} onClick={() => setFolha(true)}>
              {APP.explorar.filtros}{nFiltros > 0 && <span className="gd-chip__n">{nFiltros}</span>}
            </button>
            {rapidos(APP.explorar.rapidos)}
          </div>
          {(f.tipo.length > 0 || f.para.length > 0) && (
            <div className="gd-chips gd-chips--trilho gd-chips--escolhidos">
              {[...f.tipo.map((v) => ['tipo', v]), ...f.para.map((v) => ['para', v])].map(([k, v]) => (
                <button key={k + v} type="button" className="gd-chip gd-chip--escolhido" onClick={() => alternarEm(k)(v)} aria-label={`Tirar ${v}`}>
                  {v}<IconeSCW nome="fechar" cor="#FEF0DD" tamanho={16} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="gd-explorar__res">
        {f.perto && falhou && <p className="gd-aviso">{APP.explorar.semGeo}</p>}
        {casas.length ? (
          <ul className={`gd-lista${largo ? ' gd-lista--grade' : ''}`}>
            {casas.map((c) => (
              <li key={c.id}>
                {largo
                  ? <CartaoCasa casa={c} salva={lista.includes(c.id)} alternar={alternar} dist={c._d} extra={<span className="gd-cartao__pedir">{c.pedir[0]}</span>} />
                  : <CartaoCasa casa={c} linha salva={lista.includes(c.id)} alternar={alternar} dist={c._d} />}
              </li>
            ))}
          </ul>
        ) : (
          <div className="gd-vazio"><p>{LISTA.nenhuma}</p><button type="button" className="gd-link" onClick={limpar}>{LISTA.limpar}</button></div>
        )}
      </div>

      {folha && !largo && (
        <Folha
          titulo={APP.explorar.filtros}
          fechar={() => setFolha(false)}
          rodape={(<>
            <button type="button" className="gd-link" onClick={limpar}>{LISTA.limpar}</button>
            <button type="button" className="gd-bt" onClick={() => setFolha(false)}>{APP.explorar.ver(casas.length)}</button>
          </>)}
        >
          {grupos}
        </Folha>
      )}
    </div>
  )
}
