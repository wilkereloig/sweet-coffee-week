/* Temporada: aparece e some pela data. O que passou do prazo sai da lista sozinho (nucleo.js). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { TEMPORADA as T, FORA } from '../../../data/conteudo/guiaApp'
import { temporadaDeHoje, diaMes } from '../nucleo'
import { Acao, CartaoCasa, CHOCO, DET } from '../partes'
import { Lugar } from '../Lugar'

export default function Temporada({ dados, lista, alternar }) {
  const t = temporadaDeHoje(dados.temporadas)
  if (!t) return <div className="gd-vazia"><h1>{T.nada.titulo}</h1><p>{T.nada.texto}</p><Acao tela="explorar" desenho="vitrine">{FORA.botao}</Acao></div>
  return (
    <div className={`gd-temporada gd-cor--${t.cor}`}>
      {t.cena === undefined ? (
        <div className="gd-temporada__cab">
          <div><h1>{t.nome}.</h1><p>{t.resumo}</p></div>
          <img src={t.foto.src} alt={t.foto.alt} decoding="async" />
        </div>
      ) : <Lugar so={t.cena} titulo={`${t.nome}.`} topo className="gd-lugar--alto"><p>{t.resumo}</p></Lugar>}
      {t.grupos.map((g) => {
        const itens = t.itens.filter((i) => i.grupo === g.id)
        return itens.length > 0 && (
          <section key={g.id}>
            <h2><IconeSCW nome={g.desenho} cor={CHOCO} cor2={DET} tamanho={40} />{g.nome}</h2>
            <ul>{itens.map((i) => {
              const c = dados.casas.find((x) => x.id === i.casa)
              return <li key={i.nome}><CartaoCasa casa={c} salva={lista.includes(c.id)} alternar={alternar} extra={<p className="gd-peca"><b>{i.nome}</b>{i.ate && <span className="gd-prazo">{T.ate(diaMes(i.ate))}</span>}</p>} /></li>
            })}</ul>
          </section>
        )
      })}
    </div>
  )
}
