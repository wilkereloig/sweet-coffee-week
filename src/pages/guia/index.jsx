/*
 * GUIA DA DOÇURA (`/guia-da-docura`): produto separado da edição (Wilker, 10/12/2026):
 * recomendação na ideia do Michelin; casa só entra provada e aprovada; selo =
 * aprovada E assinante; sem lista anual, sem níveis, sem ranking.
 *
 * Dois estados, o mesmo código:
 *  - SEM casas (o que está no ar até a primeira casa fechar): abertura, espera,
 *    como uma casa entra, os selos, os carimbos, perguntas e chamada para casas.
 *  - DEMONSTRAÇÃO (`?demo` no endereço; nenhum link leva até ela): as mesmas
 *    seções com casas FICTÍCIAS (src/data/guiaDemo.js), lista com busca e filtros,
 *    ficha em folha, mapa, produtos, roteiros e notícias. Faixa "Demonstração" no topo.
 *
 * Ordem (demo): 01 Abertura · 02 As casas · 03 No mapa · 04 Produtos · 05 Roteiros ·
 * 06 Como uma casa entra (B10) · 07 Selos · 08 Carimbos · 09 Do Guia · 10 Perguntas (B12) ·
 * 11 Chamada (B15). Texto em src/data/conteudo/guia.js.
 * Pendência da marca: desenho do selo, ícones dos selos temáticos, cor da página
 * (chocolate provisório). Ícones usados aqui são os do conjunto aprovado.
 */
import React from 'react'
import '../../../docs/manual-marca/scw-forma.js'
import IconeSCW from '../../components/IconeSCW'
import { Botao } from '../../components/Botao'
import { TituloSecao } from '../../components/TituloSecao'
import { Passos } from '../../components/blocos/Passos'
import { Perguntas } from '../../components/blocos/Perguntas'
import { Chamada } from '../../components/blocos/Chamada'
import { INSTAGRAM_URL } from '../../config/channels'
import {
  ABERTURA, ESPERA, LISTA, MAPA, PRODUTOS, ROTEIROS, NOTICIAS, COMO, SELOS, CARIMBOS, PERGUNTAS, CHAMADA, DEMO,
} from '../../data/conteudo/guia'
import { Ficha, SelosDaCasa } from './Ficha'
import './icones'
import '../../styles/scw-guia.css'

const MapaGuia = React.lazy(() => import('./MapaGuia'))

const DET = '#F10767'
const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const distancia = (a, b) => {
  const r = (g) => (g * Math.PI) / 180
  const d = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(d))
}
const km = (n) => (n < 1 ? `${Math.round(n * 1000)} m` : `${n.toFixed(1).replace('.', ',')} km`)

function useDemo() {
  const [dados, setDados] = React.useState(null)
  const ligada = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo')
  React.useEffect(() => { if (ligada) import('../../data/guiaDemo').then(setDados) }, [ligada])
  return ligada ? dados : null
}

function useLista() {
  const [lista, setLista] = React.useState(() => { try { return JSON.parse(localStorage.getItem('scw-guia-lista') || '[]') } catch { return [] } })
  const alternar = (id) => setLista((l) => {
    const n = l.includes(id) ? l.filter((x) => x !== id) : [...l, id]
    try { localStorage.setItem('scw-guia-lista', JSON.stringify(n)) } catch { /* sem armazenamento: vale só nesta visita */ }
    return n
  })
  return [lista, alternar]
}

/* A bússola da abertura: a agulha procura o norte ao chegar, ao voltar à tela e no toque. */
function Bussola({ tamanho = 120 }) {
  const ref = React.useRef(null)
  const girar = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    el.classList.remove('is-girando'); void el.offsetWidth; el.classList.add('is-girando')
  }, [])
  React.useEffect(() => {
    const t = setTimeout(girar, 500)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) girar() }, { threshold: 0.6 })
    io.observe(ref.current)
    return () => { clearTimeout(t); io.disconnect() }
  }, [girar])
  return (
    <figure className="gd-abre__icone" aria-hidden="true" onPointerEnter={girar} onClick={girar}>
      <span className="gd-forma"><scw-forma cor="var(--scw-creme)" /></span>
      <span ref={ref} className="gd-bussola"><IconeSCW nome="guia-docura" cor="#3D1308" cor2={DET} tamanho={tamanho} /></span>
    </figure>
  )
}

function Abertura({ aberto, busca, setBusca, ocasiao, setOcasiao, irLista, navigate }) {
  const t = aberto ? ABERTURA.aberto : ABERTURA.preparo
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota); window.scrollTo(0, 0) }
  return (
    <section className="gd-abre" aria-labelledby="gd-titulo">
      <div className="gd-abre__texto">
        <h1 id="gd-titulo" className="gd-abre__titulo">{t.titulo}</h1>
        <p className="gd-abre__lead">{t.lead}</p>
        {aberto ? (
          <>
            <form className="gd-busca" role="search" onSubmit={(e) => { e.preventDefault(); irLista() }}>
              <IconeSCW nome="busca" cor="#3D1308" cor2={DET} tamanho={24} />
              <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder={ABERTURA.busca} aria-label={ABERTURA.busca} />
            </form>
            <ul className="gd-ocasioes" aria-label={LISTA.filtros.ocasiao.rotulo}>
              {LISTA.filtros.ocasiao.opcoes.map((o) => (
                <li key={o}><button type="button" aria-pressed={ocasiao === o} onClick={() => { setOcasiao(ocasiao === o ? null : o); irLista() }}>{o}</button></li>
              ))}
            </ul>
          </>
        ) : (
          <div className="scw-acoes">
            <Botao desenho="instagram" className="d-mesma" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{ABERTURA.instagram}</Botao>
            <Botao desenho="loja" className="d-contato" href="/contato" onClick={ir('/contato')}>{ABERTURA.casa}</Botao>
          </div>
        )}
      </div>
      <Bussola />
    </section>
  )
}

function Filtros({ filtros, setFiltros, total, fechar }) {
  const trocar = (grupo, valor) => setFiltros((f) => ({ ...f, [grupo]: f[grupo] === valor ? null : valor }))
  return (
    <div className="gd-folha" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) fechar() }}>
      <div className="gd-ficha gd-filtros" role="dialog" aria-modal="true" aria-labelledby="gd-filtros-tit">
        <div className="gd-ficha__alca" aria-hidden="true"><span /></div>
        <button type="button" className="gd-ficha__fechar" onClick={fechar} aria-label="Fechar"><IconeSCW nome="fechar" cor="#3D1308" tamanho={22} /></button>
        <div className="gd-ficha__rolagem gd-filtros__corpo">
          <h2 id="gd-filtros-tit" className="gd-ficha__nome">{LISTA.filtrar}</h2>
          {Object.entries(LISTA.filtros).map(([grupo, g]) => (
            <fieldset key={grupo} className="gd-filtros__grupo">
              <legend>{g.rotulo}</legend>
              <div className="gd-filtros__opcoes">
                {g.opcoes.map((o) => (
                  <button key={o} type="button" aria-pressed={filtros[grupo] === o} onClick={() => trocar(grupo, o)}>{o}</button>
                ))}
              </div>
              {g.nota && <p className="gd-filtros__nota">{g.nota}</p>}
            </fieldset>
          ))}
          <div className="gd-filtros__fim">
            <button type="button" className="scw-saiba" onClick={() => setFiltros({})}>{LISTA.limpar}</button>
            <button type="button" className="scw-bt d-mesma gd-bt-ver" onClick={fechar}>Ver {total} {total === 1 ? 'casa' : 'casas'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Casas({ casas, busca, setBusca, filtros, setFiltros, abrir, lista, alternar }) {
  const [perto, setPerto] = React.useState(null)
  const [aviso, setAviso] = React.useState('')
  const [folha, setFolha] = React.useState(false)
  const pedirPerto = () => {
    if (perto) { setPerto(null); return }
    if (!navigator.geolocation) { setAviso('Seu aparelho não deu a localização. A lista segue por bairro.'); return }
    navigator.geolocation.getCurrentPosition(
      (p) => { setPerto({ lat: p.coords.latitude, lng: p.coords.longitude }); setAviso('') },
      () => setAviso('Sem a localização, a lista segue por bairro.'),
      { timeout: 8000 },
    )
  }
  const q = semAcento(busca.trim())
  let vis = casas.filter((c) => (
    (!q || semAcento([c.nome, c.bairro, c.cidade, c.tipo, ...c.pedir].join(' ')).includes(q))
    && (!filtros.tipo || c.tipo === filtros.tipo)
    && (!filtros.ocasiao || c.ocasioes.includes(filtros.ocasiao))
    && (!filtros.restricao || c.restricoes.includes(filtros.restricao))
  ))
  vis = perto
    ? vis.map((c) => ({ ...c, dist: distancia(perto, c) })).sort((a, b) => a.dist - b.dist)
    : [...vis].sort((a, b) => a.cidade.localeCompare(b.cidade) || a.bairro.localeCompare(b.bairro))
  const ativos = Object.values(filtros).filter(Boolean)
  const rotuloFiltro = ativos.length ? ativos.join(' · ') : LISTA.todas
  return (
    <section id="gd-casas" className="scw-secao gd-casas" aria-labelledby="gd-casas-tit">
      <TituloSecao id="gd-casas-tit" desenho="loja" det={DET}>{LISTA.titulo}</TituloSecao>
      <div className="gd-casas__barra">
        <button type="button" className="gd-controle" onClick={() => setFolha(true)} aria-haspopup="dialog">
          <span>{LISTA.filtrar}:</span> <b>{rotuloFiltro}</b>
        </button>
        <div className="gd-ordem" role="group" aria-label="Ordem da lista">
          <button type="button" aria-pressed={!perto} onClick={() => setPerto(null)}>{LISTA.ordemBairro}</button>
          <button type="button" aria-pressed={!!perto} onClick={pedirPerto}><IconeSCW nome="pin" cor="currentColor" cor2={DET} tamanho={18} />{LISTA.ordemPerto}</button>
        </div>
        {busca && <button type="button" className="scw-saiba" onClick={() => setBusca('')}>Limpar busca “{busca}”</button>}
      </div>
      {aviso && <p className="gd-casas__aviso" role="status">{aviso}</p>}
      {vis.length === 0 ? (
        <p className="gd-casas__vazio">{LISTA.nenhuma} <button type="button" className="scw-saiba" onClick={() => { setFiltros({}); setBusca('') }}>{LISTA.limpar}</button></p>
      ) : (
        <ul className="gd-casas__lista">
          {vis.map((c) => (
            <li key={c.id} className="gd-casa">
              <div className="gd-casa__abrir">
                <img src={c.foto.mini} alt={c.alt} loading="lazy" decoding="async" />
              </div>
              <div className="gd-casa__texto">
                <p className="gd-casa__meta">{c.tipo} · {c.bairro}{c.cidade !== 'Natal' ? `, ${c.cidade}` : ''}{c.dist != null && <> · <b>{km(c.dist)}</b></>}</p>
                <h3><button type="button" onClick={() => abrir(c.id)}>{c.nome}</button></h3>
                <p className="gd-casa__pedir"><span>{LISTA.pedir}:</span> {c.pedir[0]}</p>
                <SelosDaCasa selos={c.selos} pequeno />
              </div>
              <button type="button" className={`gd-casa__quero${lista.includes(c.id) ? ' is-on' : ''}`} aria-pressed={lista.includes(c.id)} aria-label={`Quero ir: ${c.nome}`} onClick={() => alternar(c.id)}>
                <IconeSCW nome="coracao" cor="#3D1308" cor2={DET} tamanho={22} contorno={!lista.includes(c.id)} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {folha && <Filtros filtros={filtros} setFiltros={setFiltros} total={vis.length} fechar={() => setFolha(false)} />}
    </section>
  )
}

function Mapa({ casas, abrir }) {
  const cidades = [...new Set(casas.map((c) => c.cidade))]
  const [foco, setFoco] = React.useState('Natal')
  return (
    <section className="scw-secao scw-secao--bege gd-mapa" aria-labelledby="gd-mapa-tit">
      <TituloSecao id="gd-mapa-tit" desenho="mapa" det={DET}>{MAPA.titulo}</TituloSecao>
      <div className="gd-ordem gd-mapa__cidades" role="group" aria-label="Cidade no mapa">
        {cidades.map((c) => <button key={c} type="button" aria-pressed={foco === c} onClick={() => setFoco(c)}>{c}</button>)}
      </div>
      <div className="gd-mapa__caixa">
        <React.Suspense fallback={<div className="gd-mapa__mapa" />}><MapaGuia casas={casas} foco={foco} aoAbrir={abrir} /></React.Suspense>
      </div>
      <p className="gd-nota">{MAPA.nota}</p>
    </section>
  )
}

function Produtos({ produtos, casas, abrir }) {
  const nome = (id) => casas.find((c) => c.id === id)?.nome
  return (
    <section className="scw-secao gd-produtos" aria-labelledby="gd-produtos-tit">
      <TituloSecao id="gd-produtos-tit" desenho="cupcake" det={DET}>{PRODUTOS.titulo}</TituloSecao>
      <p className="gd-apoio">{PRODUTOS.texto}</p>
      <ul className="gd-produtos__faixa">
        {produtos.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => abrir(p.casa)}>
              <span className="gd-produtos__foto"><img src={p.foto.mini} alt={p.alt} loading="lazy" /><span className="gd-produtos__selo"><IconeSCW nome="guia-docura" cor="#3D1308" cor2={DET} tamanho={30} /></span></span>
              <b>{p.nome}</b>
              <span className="gd-produtos__casa">{nome(p.casa)}</span>
              <span className="gd-produtos__txt">{p.texto}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Roteiros({ roteiros, casas, abrir }) {
  const [ativo, setAtivo] = React.useState(roteiros[0].id)
  const r = roteiros.find((x) => x.id === ativo)
  const passos = r.casas.map((id) => casas.find((c) => c.id === id))
  return (
    <section className="scw-secao scw-secao--choco gd-roteiros" aria-labelledby="gd-roteiros-tit">
      <TituloSecao id="gd-roteiros-tit" desenho="trajeto" cor="#FEF0DD" det={DET}>{ROTEIROS.titulo}</TituloSecao>
      <div className="gd-roteiros__grade">
        <div className="gd-roteiros__lista" role="tablist" aria-label={ROTEIROS.escolher}>
          {roteiros.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={x.id === ativo} aria-controls="gd-roteiro-palco" onClick={() => setAtivo(x.id)}>
              <b>{x.nome}</b><span>{x.resumo}</span>
            </button>
          ))}
        </div>
        <ol id="gd-roteiro-palco" className="gd-roteiros__palco" role="tabpanel" key={ativo}>
          {passos.map((c, i) => (
            <li key={c.id} style={{ '--i': i }}>
              <img src={c.foto.mini} alt={c.alt} loading="lazy" />
              <div>
                <span className="gd-roteiros__n">{i + 1}.</span>
                <h3>{c.nome}</h3>
                <p>{c.bairro} · {LISTA.pedir.toLowerCase()} {c.pedir[0].toLowerCase()}</p>
                <button type="button" className="scw-saiba" onClick={() => abrir(c.id)}>Abrir a ficha</button>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Selos() {
  return (
    <section className="scw-secao gd-selos" aria-labelledby="gd-selos-tit">
      <TituloSecao id="gd-selos-tit" desenho="guia-docura" det={DET}>{SELOS.titulo}</TituloSecao>
      <ul className="gd-selos__lista">
        <li className="gd-selos__guia">
          <span className="gd-selos__marca"><span className="gd-forma"><scw-forma cor="var(--scw-choco)" /></span><IconeSCW nome="guia-docura" cor="#FEF0DD" cor2={DET} tamanho={56} /></span>
          <div><h3>{SELOS.guia.nome}</h3><p>{SELOS.guia.texto}</p></div>
        </li>
        {SELOS.tematicos.map((s) => (
          <li key={s.id}>
            <IconeSCW nome={s.desenho} cor="#3D1308" cor2={DET} tamanho={44} />
            <div><h3>{s.nome}</h3><p>{s.texto}</p></div>
          </li>
        ))}
      </ul>
      <p className="gd-nota">{SELOS.nota}</p>
    </section>
  )
}

function Carimbos({ casas, cartela }) {
  const marco = cartela?.marco || 5
  const feitas = cartela ? cartela.visitadas.map((id) => casas.find((c) => c.id === id)) : []
  return (
    <section className="scw-secao gd-carimbos" aria-labelledby="gd-carimbos-tit">
      <TituloSecao id="gd-carimbos-tit" desenho="feito" det="#FEF0DD">{CARIMBOS.titulo}</TituloSecao>
      <div className="gd-carimbos__grade">
        <ol className="gd-carimbos__passos">
          {CARIMBOS.lista.map((p, i) => <li key={p.titulo}><h3><span>{i + 1}.</span> {p.titulo}</h3><p>{p.texto}</p></li>)}
        </ol>
        <figure className="gd-cartela" aria-label={`${CARIMBOS.cartela} (${CARIMBOS.exemplo.toLowerCase()}): ${feitas.length} de ${marco} casas`}>
          <figcaption><b>{CARIMBOS.cartela}</b><span>{CARIMBOS.exemplo}</span></figcaption>
          <ul>
            {Array.from({ length: marco }, (_, i) => {
              const c = feitas[i]
              return (
                <li key={i} className={c ? 'is-feito' : undefined} style={{ '--i': i }}>
                  {c ? <><IconeSCW nome="guia-docura" cor="#FEF0DD" cor2={DET} tamanho={34} /><small>{c.nome.split(' ').slice(0, 2).join(' ')}</small></> : <small>{i + 1}</small>}
                </li>
              )
            })}
          </ul>
          <p>{feitas.length} de {marco} casas · o presente chega no marco</p>
        </figure>
      </div>
      <p className="gd-nota">{CARIMBOS.nota}</p>
    </section>
  )
}

function Noticias({ noticias }) {
  return (
    <section className="scw-secao scw-secao--bege gd-noticias" aria-labelledby="gd-noticias-tit">
      <TituloSecao id="gd-noticias-tit" desenho="imprensa" det={DET}>{NOTICIAS.titulo}</TituloSecao>
      <ul className="gd-noticias__lista">
        {noticias.map((n) => <li key={n.titulo}><time>{n.data}</time><h3>{n.titulo}</h3><p>{n.texto}</p></li>)}
      </ul>
    </section>
  )
}

export function GuiaPage({ navigate }) {
  const demo = useDemo()
  const [busca, setBusca] = React.useState('')
  const [filtros, setFiltros] = React.useState({})
  const [aberta, setAberta] = React.useState(null)
  const [lista, alternar] = useLista()
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota); window.scrollTo(0, 0) }
  const abrir = React.useCallback((id) => setAberta(id), [])
  const fechar = React.useCallback(() => setAberta(null), [])
  const irLista = () => document.getElementById('gd-casas')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  const casas = demo?.CASAS_DEMO || []
  const casa = casas.find((c) => c.id === aberta)
  return (
    <div className={`scw-pg scw-pg--guia${demo ? ' is-demo' : ''}`}>
      {demo && (
        <p className="gd-demo" role="note">
          <b>{DEMO.faixa}</b> <a className="scw-saiba" href="/guia-da-docura" onClick={ir('/guia-da-docura')}>{DEMO.voltar}</a>
        </p>
      )}
      <Abertura aberto={!!demo} busca={busca} setBusca={setBusca} ocasiao={filtros.ocasiao} setOcasiao={(o) => setFiltros((f) => ({ ...f, ocasiao: o }))} irLista={irLista} navigate={navigate} />

      {demo ? (
        <>
          <Casas casas={casas} busca={busca} setBusca={setBusca} filtros={filtros} setFiltros={setFiltros} abrir={abrir} lista={lista} alternar={alternar} />
          <Mapa casas={casas} abrir={abrir} />
          <Produtos produtos={demo.PRODUTOS_DEMO} casas={casas} abrir={abrir} />
          <Roteiros roteiros={demo.ROTEIROS_DEMO} casas={casas} abrir={abrir} />
        </>
      ) : (
        <section className="scw-secao gd-espera" aria-labelledby="gd-espera-tit">
          <h2 id="gd-espera-tit" className="gd-espera__tit">{ESPERA.titulo}</h2>
          <p>{ESPERA.texto}</p>
        </section>
      )}

      <Passos id="gd-como-tit" ancora="como-avaliamos" className="scw-secao--bege" titulo={COMO.titulo} desenho="curadoria" passos={COMO.lista} />
      <Selos />
      <Carimbos casas={casas} cartela={demo?.CARTELA_DEMO} />
      {demo && <Noticias noticias={demo.NOTICIAS_DEMO} />}
      <Perguntas id="gd-perguntas-tit" titulo={PERGUNTAS.titulo} perguntas={PERGUNTAS.lista} />
      <Chamada
        id="gd-chamada-tit"
        titulo={CHAMADA.titulo}
        desenho="guia-docura"
        cor="var(--scw-choco)"
        acao={<Botao desenho="envelope" className="d-contato" href="/contato" onClick={ir('/contato')}>{CHAMADA.acao}</Botao>}
      />

      {casa && <Ficha casa={casa} produto={demo.PRODUTOS_DEMO.find((p) => p.casa === casa.id)} salva={lista.includes(casa.id)} alternarSalva={() => alternar(casa.id)} fechar={fechar} />}
    </div>
  )
}

export default GuiaPage
