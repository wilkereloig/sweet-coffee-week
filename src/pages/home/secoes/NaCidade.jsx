import React from 'react'
import { festivalFacts as F, partesDoFato } from '../../../data/festivalFacts'
import { NATAL as T } from '../../../data/conteudo/home'
import { fotosHome } from '../../../data/imageLibrary'
import { TituloSecao } from '../../../components/TituloSecao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Botao } from '../../../components/Botao'
import { useContagem } from '../../../hooks/useContagem'

/* ============================================================================
   O festival em Natal (refeita em 22/12, pedido do Wilker): cada número ao lado
   da cena real que ele conta: a mesa, os combos, a casa cheia e a equipe.
   Foto e card alternados em xadrez, a foto com o dobro da largura. O número
   sobe contando ao entrar na tela. Leva a Curiosidades, onde os dez anos moram.
   Dado de festivalFacts (fonte única). CSS: `.hm-cid*` em scw-home.css.
   ========================================================================= */
const FOTOS = fotosHome('cidade')
const ITENS = T.numeros
  .map(([chave, mede]) => ({
    chave, mede, foto: FOTOS[chave],
    partes: chave === 'returnRate' ? { valor: F.returnRate.value, depois: '%' } : partesDoFato(F[chave] || null, { longo: true }),
  }))
  .filter((n) => n.partes)
const ALVOS = ITENS.map((n) => n.partes.valor)

export function NaCidade({ ir }) {
  const lista = React.useRef(null)
  const valores = useContagem(ALVOS, lista)
  return (
    <section className="scw-secao hm-cid" aria-labelledby="hm-natal-titulo">
      <TituloSecao id="hm-natal-titulo" desenho="pin" cor="#FEF0DD" det="#FDBB1A">{T.titulo}</TituloSecao>
      <ul className="hm-cid__lista" ref={lista}>
        {ITENS.map((n, i) => (
          <li key={n.chave} className={`hm-cid__par hm-cid__par--${i + 1}`}>
            {Array.isArray(n.foto)
              ? <div className="hm-cid__foto hm-cid__foto--combos">{n.foto.map((f) => <span key={f.src}><FotoAcervo foto={f} papel="miniatura" /></span>)}</div>
              : <div className="hm-cid__foto"><FotoAcervo foto={n.foto} papel="cartao" /></div>}
            <p className="hm-cid__card">
              <strong>
                {n.partes.antes && <small>{n.partes.antes.trim()} </small>}
                {valores[i].toLocaleString('pt-BR')}
                {n.partes.depois && (n.partes.depois === '%' ? <small>%</small> : <small className="hm-cid__unidade"> {n.partes.depois.trim()}</small>)}
              </strong>
              {n.mede}
            </p>
          </li>
        ))}
      </ul>
      <div className="hm-cid__fim">
        <p>{T.nota}</p>
        <Botao desenho="estrela" className="d-curiosidades" href="/curiosidades" onClick={ir('/curiosidades')}>{T.botao}</Botao>
      </div>
    </section>
  )
}

export default NaCidade
