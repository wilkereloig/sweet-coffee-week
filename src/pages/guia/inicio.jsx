/* Dois blocos da entrada que são os mesmos no celular e no computador: a temporada do momento e os roteiros. */
import React from 'react'
import { INICIO as T, ROTEIRO, TEMPORADA } from '../../data/conteudo/guiaApp'
import { temporadaDeHoje, diaMes, km } from './nucleo'
import { Acao, Caminho, Ir, percurso } from './partes'
import { Lugar } from './Lugar'

export function DaTemporada({ dados }) {
  const t = temporadaDeHoje(dados.temporadas)
  if (!t) return null
  const nome = (id) => dados.casas.find((c) => c.id === id).nome
  if (t.cena !== undefined) return (
    <section aria-labelledby="gd-temp-t">
      <Lugar so={t.cena} titulo={t.nome} titulo2="h2" id="gd-temp-t" className="gd-lugar--alto">
        <p>{t.resumo}</p>
        <Acao tela="temporada" tipo="creme" desenho={t.desenho}>{T.verTemporada}</Acao>
      </Lugar>
    </section>
  )
  return (
    <section className={`gd-temp gd-cor--${t.cor}`} aria-labelledby="gd-temp-t">
      <div className="gd-temp__txt">
        <h2 id="gd-temp-t">{t.nome}</h2>
        <p>{t.resumo}</p>
        <ul>{t.itens.slice(0, 3).map((i) => <li key={i.nome}><b>{i.nome}</b><span>{nome(i.casa)}</span>{i.ate && <span className="gd-temp__ate">{TEMPORADA.ate(diaMes(i.ate))}</span>}</li>)}</ul>
        <Acao tela="temporada" tipo="creme" desenho={t.desenho}>{T.verTemporada}</Acao>
      </div>
      <img src={t.foto.src} alt={t.foto.alt} loading="lazy" decoding="async" />
    </section>
  )
}

export function Roteiros({ dados }) {
  return (
    <section className="gd-roteiros" aria-labelledby="gd-rot-t">
      <h2 id="gd-rot-t">{T.roteiros}</h2>
      <ul>{dados.roteiros.map((r) => {
        const paradas = r.casas.map((id) => dados.casas.find((c) => c.id === id))
        return (
          <li key={r.id}>
            <Ir tela="roteiro" id={r.id}>
              <span className="gd-roteiros__fotos">{paradas.map((c) => <img key={c.id} src={c.fotos[0].mini} alt="" loading="lazy" decoding="async" />)}</span>
              <span className="gd-roteiros__txt">
                <h3>{r.nome}</h3>
                <p>{r.resumo}</p>
                <Caminho casas={paradas} />
                <small>{ROTEIRO.resumo(paradas.length, km(percurso(paradas)))}</small>
              </span>
            </Ir>
          </li>
        )
      })}</ul>
    </section>
  )
}
