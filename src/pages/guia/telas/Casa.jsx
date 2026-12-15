/* Casa: tela própria com endereço (/guia-da-docura/casa/<id>), para abrir, voltar e
   compartilhar. Foto inteira no topo, nunca texto por cima. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, FICHA, NATAL } from '../../../data/conteudo/guia'
import { link, situacao, distancia } from '../nucleo'
import { SelosDaCasa, Coracao, CartaoCasa, Faixa, CHOCO, DET, aoClicarLink } from '../partes'

function Compartilhar({ casa }) {
  const [ok, setOk] = React.useState(false)
  const enviar = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: casa.nome, text: `${casa.nome} · Guia da Doçura`, url })
      else { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2200) }
    } catch { /* a pessoa cancelou */ }
  }
  return (
    <button type="button" className="gd-acao" onClick={enviar}>
      <IconeSCW nome="compartilhar" cor={CHOCO} cor2={DET} tamanho={24} />
      <span aria-live="polite">{ok ? APP.casa.copiado : APP.casa.compartilhar}</span>
    </button>
  )
}

export default function Casa({ dados, id, lista, alternar }) {
  const casa = dados.casas.find((c) => c.id === id)
  React.useEffect(() => { if (casa) document.title = `${casa.nome} · Guia da Doçura` }, [casa])
  if (!casa) return <div className="gd-tela"><p className="gd-vazio">{APP.vazioReal}</p></div>

  const produto = dados.produtos.find((p) => p.casa === casa.id)
  const s = situacao(casa)
  const chegar = `https://www.google.com/maps/dir/?api=1&destination=${casa.lat},${casa.lng}`
  const perto = dados.casas.filter((c) => c.id !== casa.id && c.cidade === casa.cidade)
    .map((c) => ({ c, d: distancia(casa, c) })).sort((a, b) => a.d - b.d).slice(0, 4)

  return (
    <article className="gd-tela gd-casa">
      <div className="gd-casa__foto">
        <img src={casa.foto.src} alt={casa.alt} style={{ viewTransitionName: 'gd-foto' }} />
        <Coracao salva={lista.includes(casa.id)} alternar={() => alternar(casa.id)} nome={casa.nome} claro />
      </div>

      <div className="gd-casa__corpo">
        <p className="gd-casa__meta">{casa.tipo} · {casa.bairro}, {casa.cidade}</p>
        <h1 className="gd-h1 gd-casa__nome">{casa.nome}</h1>
        {s && <p className={`gd-sit gd-sit--grande${s.aberto ? ' is-aberto' : ''}`}>{s.texto}</p>}
        <SelosDaCasa selos={casa.selos} />

        <div className="gd-acoes">
          <a className="gd-acao gd-acao--principal" href={chegar} target="_blank" rel="noopener noreferrer">
            <IconeSCW nome="trajeto" cor="#FEF0DD" cor2="#FEF0DD" tamanho={24} /><span>{FICHA.chegar}</span>
          </a>
          <button type="button" className="gd-acao" aria-pressed={lista.includes(casa.id)} onClick={() => alternar(casa.id)}>
            <IconeSCW key={lista.includes(casa.id) ? 'c' : 'o'} nome="pin-coracao" cor={CHOCO} cor2={lista.includes(casa.id) ? DET : CHOCO} contorno={!lista.includes(casa.id)} tamanho={24} />
            <span>{lista.includes(casa.id) ? FICHA.salva : FICHA.salvar}</span>
          </button>
          <Compartilhar casa={casa} />
        </div>

        {casa.natal && (
          <section className="gd-casa__bloco gd-casa__natal">
            <h2 className="gd-h3"><IconeSCW nome="arvore-natal" cor="#BE121C" cor2="#FDBB1A" tamanho={24} />{NATAL.naCasa}</h2>
            <ul className="gd-casa__pedir">{casa.natal.itens.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="gd-casa__prazo">{NATAL.ate(casa.natal.ate)}{casa.natal.dia24 ? ` · ${casa.natal.dia24}` : ''}</p>
          </section>
        )}

        <section className="gd-casa__bloco">
          <h2 className="gd-h3">{FICHA.porque}</h2>
          <p>{casa.porque}</p>
          <p className="gd-casa__assina"><IconeSCW nome="guia-docura" cor={CHOCO} cor2={DET} tamanho={20} />{FICHA.assinante}</p>
        </section>

        <section className="gd-casa__bloco">
          <h2 className="gd-h3">{FICHA.pedir}</h2>
          <ul className="gd-casa__pedir">{casa.pedir.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>

        {produto && (
          <section className="gd-casa__bloco gd-casa__produto">
            <img src={produto.foto.mini} alt={produto.alt} loading="lazy" />
            <div><h2 className="gd-h3">{FICHA.produto}</h2><strong>{produto.nome}</strong><p>{produto.texto}</p></div>
          </section>
        )}

        <section className="gd-casa__bloco">
          <h2 className="gd-h3">{APP.casa.para}</h2>
          <div className="gd-chips gd-chips--quebra">
            {casa.ocasioes.map((o) => { const href = link('explorar', { para: o }); return <a key={o} className="gd-chip" href={href} onClick={aoClicarLink(href)}>{o}</a> })}
            {casa.encomenda && <span className="gd-chip gd-chip--info">{APP.casa.encomenda}</span>}
          </div>
          {casa.restricoes.length > 0 && (<>
            <h3 className="gd-h4">{APP.casa.restricoes}</h3>
            <div className="gd-chips gd-chips--quebra">{casa.restricoes.map((r) => <span key={r} className="gd-chip gd-chip--info">{r}</span>)}</div>
          </>)}
          {casa.ambiente?.length > 0 && (<>
            <h3 className="gd-h4">{APP.casa.ambiente}</h3>
            <div className="gd-chips gd-chips--quebra">{casa.ambiente.map((r) => <span key={r} className="gd-chip gd-chip--info">{r}</span>)}</div>
          </>)}
        </section>

        <section className="gd-casa__bloco gd-casa__info">
          <p><IconeSCW nome="relogio" cor={CHOCO} cor2={DET} tamanho={22} /><span><strong>{FICHA.quando}</strong>{casa.horario}</span></p>
          <p><IconeSCW nome="pin" cor={CHOCO} cor2={DET} tamanho={22} /><span><strong>{FICHA.onde}</strong>{casa.endereco} · {casa.bairro}, {casa.cidade}</span></p>
          <p><IconeSCW nome="feito" cor={CHOCO} cor2={DET} tamanho={22} /><span>{FICHA.carimbo}</span></p>
        </section>
      </div>

      {perto.length > 0 && (
        <Faixa id="gd-perto-t" titulo={APP.casa.perto} desenho="pin">
          {perto.map(({ c, d }) => <CartaoCasa key={c.id} casa={c} dist={d} salva={lista.includes(c.id)} alternar={alternar} />)}
        </Faixa>
      )}
    </article>
  )
}
