/* Início do Guia: busca, tipos de casa, "Para quê?", aberto agora, roteiros, novas,
   produtos e notícias. Sem casas (estado real), mostra a espera e como funciona. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, ABERTURA, ESPERA, ROTEIROS, PRODUTOS, NOTICIAS, DEMO, NATAL } from '../../../data/conteudo/guia'
import { INSTAGRAM_URL } from '../../../config/channels'
import { link, ir, saudacao, estaAberta } from '../nucleo'
import { CartaoCasa, Faixa, CHOCO, DET, aoClicarLink, tocarGesto } from '../partes'

function Busca() {
  const [t, setT] = React.useState('')
  return (
    <form className="gd-busca" role="search" onSubmit={(e) => { e.preventDefault(); ir('explorar', { q: t }) }}>
      <IconeSCW nome="busca" cor={CHOCO} tamanho={22} />
      <input type="search" value={t} onChange={(e) => setT(e.target.value)} placeholder={APP.busca} aria-label={APP.busca} enterKeyHint="search" />
    </form>
  )
}

function Categorias() {
  return (
    <section className="gd-cats" aria-labelledby="gd-cats-t">
      <h2 id="gd-cats-t" className="gd-h2 gd-sr">{APP.categorias.titulo}</h2>
      <ul className="gd-cats__trilho">
        {APP.categorias.lista.map((c) => {
          const href = link('explorar', { tipo: c.id })
          return (
            <li key={c.id}>
              <a href={href} onClick={aoClicarLink(href)} onPointerDown={tocarGesto} className="gd-cat ic-anima">
                <span className="gd-cat__ic"><IconeSCW nome={c.desenho} cor={CHOCO} cor2={DET} tamanho={34} /></span>
                <span className="gd-cat__nome">{c.id}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

// Fundo claro (amarelo, ciano) pede texto chocolate; o creme não lê.
const CREME = '#FEF0DD'
const CLARAS = ['#FDBB1A', '#01AFCC']

function Ocasioes() {
  return (
    <section className="gd-ocas" aria-labelledby="gd-ocas-t">
      <h2 id="gd-ocas-t" className="gd-h2"><IconeSCW nome="festa" cor={CHOCO} cor2={DET} tamanho={26} />{APP.ocasioes.titulo}</h2>
      <ul className="gd-ocas__grade">
        {APP.ocasioes.lista.map((o) => {
          const href = o.id === 'Natal' ? link('natal') : link('explorar', { para: o.id })
          return (
            <li key={o.id}>
              <a href={href} onClick={aoClicarLink(href)} onPointerDown={tocarGesto} className="gd-oca ic-anima" style={{ '--gd-oca': o.cor, '--gd-oca-txt': CLARAS.includes(o.cor) ? CHOCO : CREME }}>
                <IconeSCW nome={o.desenho} cor={CLARAS.includes(o.cor) ? CHOCO : CREME} cor2={CLARAS.includes(o.cor) ? CHOCO : CREME} tamanho={30} />
                <span>{o.id}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Roteiros({ roteiros, casas }) {
  const porId = Object.fromEntries(casas.map((c) => [c.id, c]))
  return (
    <Faixa id="gd-rot-t" titulo={ROTEIROS.titulo} desenho="trajeto">
      {roteiros.map((r) => (
        <article key={r.id} className="gd-rot">
          <div className="gd-rot__fotos" aria-hidden="true">
            {r.casas.slice(0, 3).map((id) => <img key={id} src={porId[id]?.foto.mini} alt="" loading="lazy" />)}
          </div>
          <h3 className="gd-rot__nome">{r.nome}</h3>
          <p className="gd-rot__txt">{r.resumo}</p>
          <ol className="gd-rot__paradas">
            {r.casas.map((id, i) => {
              const href = link('casa', { id })
              return <li key={id}><span className="gd-rot__n">{i + 1}</span><a href={href} onClick={aoClicarLink(href)}>{porId[id]?.nome}</a></li>
            })}
          </ol>
        </article>
      ))}
    </Faixa>
  )
}

function Produtos({ produtos, casas }) {
  const porId = Object.fromEntries(casas.map((c) => [c.id, c]))
  return (
    <Faixa id="gd-prod-t" titulo={PRODUTOS.titulo} desenho="fatia-de-torta">
      {produtos.map((p) => {
        const href = link('casa', { id: p.casa })
        return (
          <a key={p.id} href={href} onClick={aoClicarLink(href)} className="gd-prod">
            <span className="gd-prod__foto"><img src={p.foto.mini} alt={p.alt} loading="lazy" /></span>
            <span className="gd-prod__nome">{p.nome}</span>
            <span className="gd-prod__casa">{porId[p.casa]?.nome}</span>
          </a>
        )
      })}
    </Faixa>
  )
}

function Noticias({ noticias }) {
  return (
    <section className="gd-noticias" aria-labelledby="gd-not-t">
      <h2 id="gd-not-t" className="gd-h2"><IconeSCW nome="imprensa" cor={CHOCO} cor2={DET} tamanho={26} />{NOTICIAS.titulo}</h2>
      <ul>
        {noticias.map((n) => (
          <li key={n.titulo}><span className="gd-noticias__data">{n.data}</span><strong>{n.titulo}</strong><span>{n.texto}</span></li>
        ))}
      </ul>
    </section>
  )
}

function ChamadaNatal() {
  const href = link('natal')
  return (
    <a href={href} onClick={aoClicarLink(href)} className="gd-natal-chamada">
      <IconeSCW nome="arvore-natal" cor={CREME} cor2="#FDBB1A" tamanho={48} />
      <span><strong>{NATAL.chamada}</strong><span>{NATAL.chamadaTexto}</span></span>
      <IconeSCW nome="seta-direita" cor={CREME} tamanho={24} />
    </a>
  )
}

function CartaoSobre() {
  const href = link('sobre')
  return (
    <a href={href} onClick={aoClicarLink(href)} className="gd-sobre-cartao">
      <IconeSCW nome="guia-docura" cor="#FEF0DD" cor2={DET} tamanho={44} />
      <span><strong>{APP.sobre.titulo}</strong><span>{APP.sobre.texto}</span></span>
      <IconeSCW nome="seta-direita" cor="#FEF0DD" tamanho={22} />
    </a>
  )
}

export default function Inicio({ dados, lista, alternar }) {
  const { casas, roteiros, produtos, noticias } = dados
  if (!casas.length) {
    return (
      <div className="gd-tela gd-inicio">
        <header className="gd-ola">
          <h1 className="gd-h1">{ABERTURA.preparo.titulo}</h1>
          <p className="gd-lead">{ABERTURA.preparo.lead}</p>
        </header>
        <div className="gd-espera">
          <IconeSCW nome="relogio" cor={CHOCO} cor2={DET} tamanho={36} />
          <div><h2 className="gd-h2">{ESPERA.titulo}</h2><p>{ESPERA.texto}</p>
            <a className="gd-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{ABERTURA.instagram}</a></div>
        </div>
        <CartaoSobre />
      </div>
    )
  }
  const abertas = casas.filter(estaAberta)
  const novas = casas.filter((c) => c.selos.includes('nova'))
  return (
    <div className="gd-tela gd-inicio">
      <header className="gd-ola">
        <p className="gd-ola__oi">{saudacao()}</p>
        <h1 className="gd-h1">{APP.pergunta}</h1>
        <Busca />
      </header>
      {casas.some((c) => c.natal) && <ChamadaNatal />}
      <Categorias />
      <Ocasioes />
      {abertas.length > 0 && (
        <Faixa id="gd-ab-t" titulo={APP.abertoPerto} desenho="relogio" verTudo={link('explorar', { aberto: 1 })}>
          {abertas.map((c) => <CartaoCasa key={c.id} casa={c} salva={lista.includes(c.id)} alternar={alternar} />)}
        </Faixa>
      )}
      {roteiros.length > 0 && <Roteiros roteiros={roteiros} casas={casas} />}
      {novas.length > 0 && (
        <Faixa id="gd-nov-t" titulo={APP.novas} desenho="novo" verTudo={link('explorar', { selo: 'nova' })}>
          {novas.map((c) => <CartaoCasa key={c.id} casa={c} salva={lista.includes(c.id)} alternar={alternar} />)}
        </Faixa>
      )}
      {produtos.length > 0 && <Produtos produtos={produtos} casas={casas} />}
      {noticias.length > 0 && <Noticias noticias={noticias} />}
      <CartaoSobre />
      {dados.demo && <p className="gd-demo-nota">{DEMO.faixa}</p>}
    </div>
  )
}
