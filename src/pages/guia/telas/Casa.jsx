/* A página da casa: endereço próprio, para abrir, voltar e mandar para alguém. Foto limpa,
   o motivo de ela estar no Guia, o que pedir e como chegar. Casa que saiu ou endereço errado
   caem em Fora.jsx. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { useMovimentoReduzido } from '../../../hooks/useCrossfade'
import { APP, CASA as T, DEMO, SELO, TEMPORADA } from '../../../data/conteudo/guiaApp'
import { distancia, temporadaDeHoje, diaMes, rotaNoMapa, useCarimbos, dia } from '../nucleo'
import { Acao, AcaoBt, CartaoCasa, Coracao, Folha, Ir, CHOCO, DET } from '../partes'
import Fora from './Fora'

/** As fotos da casa passam sozinhas, com a barrinha do tempo e a pausa. Uma foto só: fica parada. */
function Galeria({ casa, children }) {
  const calmo = useMovimentoReduzido()
  const [n, setN] = React.useState(0)
  const [parada, setParada] = React.useState(false)
  const total = casa.fotos.length
  const anda = !calmo && !parada
  return (
    <div className={`gd-galeria${anda ? ' is-andando' : ''}`}>
      {casa.fotos.map((f, i) => <img key={f.src} src={f.src} srcSet={`${f.mini} 600w, ${f.src} 1200w`} sizes="(min-width: 901px) 54vw, 100vw" alt={i === n ? f.alt : ''} className={i === n ? 'is-atual' : ''} style={i === n ? { viewTransitionName: 'gd-foto' } : undefined} decoding="async" />)}
      {total > 1 && (
        <div className="gd-galeria__pe">
          {casa.fotos.map((f, i) => <button key={f.src} type="button" aria-label={`Foto ${i + 1} de ${total}`} aria-current={i === n || undefined} onClick={() => { setParada(true); setN(i) }}><span className={i < n || (i === n && !anda) ? 'is-cheia' : ''}>{i === n && anda && <i key={n} onAnimationEnd={() => setN((n + 1) % total)} />}</span></button>)}
          {!calmo && <button type="button" className="gd-pausa" aria-label={parada ? T.passar : T.pausar} onClick={() => setParada(!parada)}><IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} /></button>}
        </div>
      )}
      {children}
    </div>
  )
}

function Compartilhar({ casa }) {
  const [ok, setOk] = React.useState(false)
  const enviar = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: `${casa.nome} · ${APP.nome}`, url })
      else { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2200) }
    } catch { /* a pessoa desistiu de compartilhar */ }
  }
  return <button type="button" className="gd-lk" onClick={enviar}><IconeSCW nome="compartilhar" cor={CHOCO} cor2={DET} tamanho={22} /><span aria-live="polite">{ok ? T.copiado : T.compartilhar}</span></button>
}

const minusculo = (t) => t.charAt(0).toLowerCase() + t.slice(1)
const emLista = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l[0])

export default function Casa(props) {
  const casa = props.dados.casas.find((c) => c.id === props.id)
  return casa ? <Ficha {...props} casa={casa} /> : <Fora {...props} saiu={props.dados.sairam.includes(props.id)} />
}

function Ficha({ casa, dados, lista, alternar }) {
  const [exemplo, setExemplo] = React.useState(null)
  const fechar = React.useCallback(() => setExemplo(null), [])
  const visita = useCarimbos(dados.carimbos).ultimo(casa.id)
  const temporada = temporadaDeHoje(dados.temporadas)
  const daEpoca = temporada?.itens.filter((i) => i.casa === casa.id) || []
  const perto = dados.casas.filter((c) => c.id !== casa.id).map((c) => ({ c, d: distancia(casa, c) })).filter((x) => x.d <= 5).sort((a, b) => a.d - b.d).slice(0, 3)
  const [primeira, ...outras] = [...casa.ocasioes.map(minusculo)]
  const bom = emLista([primeira.charAt(0).toUpperCase() + primeira.slice(1), ...outras])

  return (
    <article className="gd-casa">
      <Galeria casa={casa}><Coracao casa={casa} salva={lista.includes(casa.id)} alternar={alternar} /></Galeria>
      <div className="gd-casa__txt">
        <h1>{casa.nome}</h1>
        <p className="gd-meta">{T.de(casa.tipo, casa.bairro, casa.cidade)}</p>
        {casa.selos.length > 0 && <ul className="gd-selos">{casa.selos.map((s) => <li key={s}><IconeSCW nome={SELO[s].desenho} cor={CHOCO} cor2={DET} tamanho={26} />{SELO[s].nome}</li>)}</ul>}
        {/* As ações ficam sempre à mão: grudam no pé da tela enquanto se lê a página (order no CSS). */}
        <div className="gd-casa__acoes">
          <Acao desenho="trajeto" href={rotaNoMapa([casa])} target="_blank" rel="noopener noreferrer">{T.chegar}</Acao>
          {casa.encomenda && <AcaoBt tipo="fio" desenho="caixa-bolo" onClick={() => setExemplo('pedido')}>{T.pedido}</AcaoBt>}
          <AcaoBt tipo="fio" desenho="instagram" onClick={() => setExemplo('instagram')}>{T.instagram}</AcaoBt>
        </div>

        <section className="gd-casa__porque">
          <h2>{T.porque}</h2>
          <p>{casa.porque}</p>
          <Ir tela="como-avaliamos" className="gd-lk">{T.passou}</Ir>
        </section>

        <section>
          <h2>{T.pedir}</h2>
          <ul className="gd-pedir">{casa.pedir.map(([nome, desenho]) => <li key={nome}><IconeSCW nome={desenho} cor={CHOCO} cor2={DET} tamanho={48} />{nome}</li>)}</ul>
        </section>

        {daEpoca.length > 0 && (
          <section>
            <h2>{temporada.naCasa}</h2>
            <ul className="gd-pedir">{daEpoca.map((i) => <li key={i.nome}><IconeSCW nome={temporada.desenho} cor={CHOCO} cor2={DET} tamanho={48} /><span>{i.nome}{i.ate && <small>{TEMPORADA.ate(diaMes(i.ate))}</small>}</span></li>)}</ul>
          </section>
        )}

        <div className="gd-casa__dupla">
          <section>
            <h2>{T.onde}</h2>
            <p>{casa.endereco}, {casa.bairro}</p>
            <button type="button" className="gd-lk" onClick={() => setExemplo('horario')}>{T.horario}</button>
          </section>
          <section>
            <h2>{T.bom}</h2>
            <p>{bom}. {[casa.encomenda && !casa.ambiente.includes('Só encomenda') && T.encomenda, ...casa.ambiente.map((a) => T.ambiente[a])].filter(Boolean).join(' ')}{casa.restricoes.length > 0 && ` Segundo a casa, tem ${emLista(casa.restricoes.map((r) => T.restricao[r]))}. Se você tem alergia, confirme antes de pedir.`}</p>
          </section>
        </div>

        <section className="gd-casa__carimbo">
          <IconeSCW nome="carimbo" cor={CHOCO} cor2={DET} tamanho={44} />
          <div>
            <h2>{visita ? T.carimbo.ja : T.carimbo.titulo}</h2>
            <p>{visita ? T.carimbo.feito(dia(visita)) : T.carimbo.texto}</p>
            {!visita && <Ir tela="carimbado" id={casa.id} className="gd-lk">{T.carimbo.simular}</Ir>}
          </div>
        </section>

        {perto.length > 0 && (
          <section>
            <h2>{T.perto}</h2>
            <ul className="gd-linhas">{perto.map(({ c, d }) => <li key={c.id}><CartaoCasa casa={c} linha dist={d} salva={lista.includes(c.id)} alternar={alternar} /></li>)}</ul>
          </section>
        )}
        <Compartilhar casa={casa} />
      </div>
      {exemplo && <Folha titulo={DEMO.exemplo[exemplo].titulo} fechar={fechar} rodape={<AcaoBt onClick={fechar}>{DEMO.exemplo.entendi}</AcaoBt>}><p className="gd-folha__recado">{DEMO.exemplo[exemplo].texto(casa.nome)}</p></Folha>}
    </article>
  )
}
