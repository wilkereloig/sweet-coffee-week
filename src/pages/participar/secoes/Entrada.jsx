import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import IconeSite from '../../../components/IconeSite'
import { useAbertura } from '../../../components/blocos/Abertura'
import { ENTRADA as T, PERGUNTAS } from '../../../data/conteudo/queroParticipar'

/* A escolha: uma tela só, a mesa à noite (Wilker, 25/12/2026). Cada porta é um lugar vazio à mesa: a cadeira
   atrás, o prato e o jogo americano na toalha. Quem está à mesa olha para o mouse e, no teclado, para o lugar em
   foco. No celular a cadeira não cabe: ficam a gente e os dois lugares.
   Bloco e medidas: components/blocos/Abertura.jsx. CSS: styles/telas/participar.css. */
export function Entrada({ ir }) {
  const jp = PERGUNTAS.jaParticipou
  const { quadro, P, medidas, cena, pausa, olhar } = useAbertura('sentados', T.cena)
  return (
    <section className="qp-entrada" data-tela="" data-mo-fora aria-labelledby="qp-titulo" data-linhas={P?.linhas} style={medidas}>
      <div className="qp-entrada__palco">
        <div ref={quadro} className="scw-quadro">
          {cena}
          <div className="qp-entrada__texto">
            <h1 id="qp-titulo">{T.titulo.antes} <em>{T.titulo.destaque}</em>{T.titulo.depois}</h1>
            <p>{T.lead}</p>
          </div>
          <ul className="qp-lugares">
            {T.portas.map((p, n) => (
              <li key={p.id}>
                <a className={`qp-lugar qp-lugar--${p.id}`} href={p.rota} onClick={ir(p.rota)} onFocus={() => olhar(n ? -0.3 : -0.9)}>
                  <span className="qp-lugar__cadeira" aria-hidden="true"><img src={`/images/aberturas/cadeira-${p.id}.webp`} width="680" height="840" alt="" loading="lazy" decoding="async" /></span>
                  <span className="qp-lugar__prato"><IconeSCW nome={p.icone} cor="var(--scw-choco)" cor2="var(--miolo)" tamanho="100%" /></span>
                  <span className="qp-lugar__texto"><strong>{p.titulo}</strong> <span>{p.texto}</span></span>
                  <IconeSite nome="seta-direita" tamanho={24} />
                </a>
              </li>
            ))}
          </ul>
          {pausa}
        </div>
      </div>
      <div className="qp-entrada__pe">
        <p>{T.publico}</p>
        <p>{jp.texto} <a className="scw-saiba" href="/painel/">{jp.painel}</a></p>
      </div>
    </section>
  )
}

export default Entrada
