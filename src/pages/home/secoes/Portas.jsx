import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { PARTICIPAR as T } from '../../../data/conteudo/home'
import IconeSCW from '../../../components/IconeSCW'
import { Botao } from '../../../components/Botao'

/* ============================================================================
   07 Quero participar (site cinza, 12/12). Bloco de cor da página de destino
   (ciano, manual §16): três portas, cada uma com o ícone na forma creme, a
   pergunta, uma frase e o botão. No ciano, o botão de Participar fica creme
   (§09); o de Contato leva o magenta.
   ========================================================================= */

export function Portas({ ir }) {
  return (
    <section className="scw-secao hm-tres" aria-labelledby="hm-tres-titulo">
      <TituloSecao id="hm-tres-titulo" desenho="pessoas" det={'#FEF0DD'}>{T.titulo}</TituloSecao>
      <ul className="hm-tres__lista">
        {T.portas.map((p) => (
          <li key={p.id}>
            <scw-forma class="hm-tres__forma" cor="var(--scw-creme)"><IconeSCW nome={p.desenho} cor="#3D1308" cor2="#F10767" tamanho={44} /></scw-forma>
            <h3>{p.pergunta}</h3>
            <p>{p.texto}</p>
            {p.externo
              ? <Botao desenho={p.icone} className={p.cor} href={p.rota} target="_blank" rel="noopener noreferrer">{p.botao}</Botao>
              : <Botao className={p.cor} href={p.rota} onClick={ir(p.rota)}>{p.botao}</Botao>}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Portas
