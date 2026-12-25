/* Casas (a entrada do Guia): a pergunta e a busca, os tipos, as novas, a temporada do momento,
   as ocasiões e os roteiros. Nada de "aberto agora": horário quem diz é a casa, no Google. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, INICIO as T, TIPOS, OCASIOES, TEMPORADA } from '../../../data/conteudo/guiaApp'
import { temporadaDeHoje, diaMes, semMovimento } from '../nucleo'
import { Acao, CartaoCasa, Ir, CHOCO, DET } from '../partes'
import { Cena } from '../Cena'

/** Computador: quatro casas por vez, com setas. Celular: uma embaixo da outra. */
function Novas({ casas, total, lista, alternar }) {
  const trilho = React.useRef(null)
  const [ponta, setPonta] = React.useState('inicio')
  const ler = () => { const t = trilho.current; setPonta(t.scrollLeft < 8 ? 'inicio' : t.scrollLeft > t.scrollWidth - t.clientWidth - 8 ? 'fim' : '') }
  const andar = (d) => trilho.current.scrollBy({ left: d * trilho.current.clientWidth, behavior: semMovimento() ? 'instant' : 'smooth' })
  return (
    <section className="gd-novas" aria-labelledby="gd-novas-t">
      <div className="gd-cab">
        <h2 id="gd-novas-t">{T.novas}</h2>
        <Ir tela="explorar" className="gd-lk">{APP.verTodas(total)}</Ir>
        <div className="gd-setas">
          <button type="button" aria-label={T.anterior} disabled={ponta === 'inicio'} onClick={() => andar(-1)}><IconeSCW nome="seta-esquerda" cor="currentColor" tamanho={22} /></button>
          <button type="button" aria-label={T.proxima} disabled={ponta === 'fim'} onClick={() => andar(1)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={22} /></button>
        </div>
      </div>
      <ul ref={trilho} className="gd-trilho" onScroll={ler}>
        {casas.map((c) => <li key={c.id}><CartaoCasa casa={c} salva={lista.includes(c.id)} alternar={alternar} sizes="(min-width: 901px) 23vw, 92vw" /></li>)}
      </ul>
      <Acao tela="explorar" desenho="vitrine" className="gd-novas__todas">{APP.verTodas(total)}</Acao>
    </section>
  )
}

/** A pergunta do balcão: atrás dele passam oito cenários, um para cada tipo de casa. O tipo aceso é o do
    cenário à vista; o mouse ou o foco num tipo traz o cenário dele; tocar ou arrastar o desenho passa ao seguinte. */
const BALCAO = { pc: { lado: 0.72 }, cel: {} }
function Abertura() {
  const secao = React.useRef(null)
  const tipos = React.useRef(null)
  const manda = React.useRef(null)
  const mexeu = React.useRef(false)
  const [agora, setAgora] = React.useState('')
  const acende = (i, claro) => {
    secao.current?.toggleAttribute('data-claro', claro)
    ;[...tipos.current?.children ?? []].forEach((a, j) => a.toggleAttribute('data-frente', j === i))
    if (mexeu.current) { mexeu.current = false; setAgora(TIPOS[i].id) } // o leitor de tela só ouve a troca que a pessoa pediu
  }
  return (
    <section ref={secao} className="gd-abre" aria-labelledby="gd-abre-t">
      <Cena nome="hoje" alt={T.cena} pc={BALCAO.pc} cel={BALCAO.cel} aoPassar={acende} comando={manda} passar={{ rotulo: T.passar, ao: () => { mexeu.current = true } }} />
      <h1 id="gd-abre-t">{T.titulo}</h1>
      <Ir tela="explorar" params={{ foco: 1 }} className="gd-busca"><IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={24} /><span>{APP.buscar}</span></Ir>
      <nav ref={tipos} className="gd-tipos" aria-label={T.tipos} onPointerLeave={() => manda.current?.(-1)} onBlur={() => manda.current?.(-1)}>
        {TIPOS.map((t, i) => (
          <Ir key={t.id} tela="explorar" params={{ tipo: t.id }} className="ic-anima"
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') manda.current?.(i) }} onFocus={() => manda.current?.(i)}>
            <IconeSCW nome={t.desenho} cor="currentColor" cor2={DET} tamanho={34} />{t.id}
          </Ir>
        ))}
      </nav>
      <p className="gd-sr" role="status">{agora}</p>
    </section>
  )
}

export default function Inicio({ dados, lista, alternar }) {
  const casa = (id) => dados.casas.find((c) => c.id === id)
  const temporada = temporadaDeHoje(dados.temporadas)
  return (
    <div className="gd-inicio">
      <Abertura />

      <Novas casas={dados.novas.map(casa)} total={dados.casas.length} lista={lista} alternar={alternar} />

      {temporada && (
        <section className={`gd-temp gd-cor--${temporada.cor}`} aria-labelledby="gd-temp-t">
          <div className="gd-temp__txt">
            <h2 id="gd-temp-t">{temporada.nome}</h2>
            <p>{temporada.resumo}</p>
            <ul>{temporada.itens.slice(0, 3).map((i) => <li key={i.nome}><b>{i.nome}</b><span>{casa(i.casa).nome}</span>{i.ate && <span className="gd-temp__ate">{TEMPORADA.ate(diaMes(i.ate))}</span>}</li>)}</ul>
            <Acao tela="temporada" tipo="creme" desenho={temporada.desenho}>{T.verTemporada}</Acao>
          </div>
          <img src={temporada.foto.src} alt={temporada.foto.alt} loading="lazy" decoding="async" />
        </section>
      )}

      <section className="gd-quando" aria-labelledby="gd-quando-t">
        <h2 id="gd-quando-t">{T.paraQue}</h2>
        <ul>{OCASIOES.map((o) => <li key={o.id}><Ir tela="explorar" params={{ para: o.id }} className="ic-anima"><IconeSCW nome={o.desenho} cor={CHOCO} cor2={DET} tamanho={44} /><span>{o.id}</span></Ir></li>)}</ul>
      </section>

      <section className="gd-roteiros" aria-labelledby="gd-rot-t">
        <h2 id="gd-rot-t">{T.roteiros}</h2>
        <ul>{dados.roteiros.map((r) => (
          <li key={r.id}>
            <Ir tela="roteiro" id={r.id}>
              <span className="gd-roteiros__fotos">{r.casas.map((id) => <img key={id} src={casa(id).fotos[0].mini} alt="" loading="lazy" decoding="async" />)}</span>
              <h3>{r.nome}</h3>
              <p>{r.resumo}</p>
            </Ir>
          </li>
        ))}</ul>
      </section>

      <section className="gd-prova" aria-labelledby="gd-prova-t">
        <h2 id="gd-prova-t">{T.prova.titulo}</h2>
        <p>{T.prova.texto}</p>
        <Acao tela="como-avaliamos" desenho="avaliacao">{T.prova.botao}</Acao>
      </section>
    </div>
  )
}
