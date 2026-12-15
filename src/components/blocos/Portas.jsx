import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { FotoAcervo } from '../FotoAcervo'
import { Botao } from '../Botao'

/* ============================================================================
   B18 · Portas (manual §15). Quando a página fala com mais de um público, cada
   um ganha a sua porta: foto real daquela gente, a pergunta como título, uma
   frase e o botão com o ícone do destino. `tamanho: 'g'` é a porta de quem a
   página mais quer convencer (maior, à esquerda); as `'p'` se empilham ao lado.
   Duas portas do mesmo peso: `par`. `clara` = sobre creme (o bloco de cor da
   página já foi usado em outra seção). `pagina` = na cor da página aberta
   (o ciano é o padrão, a cor da Home e de Quero participar).
   Cada porta: { id, pergunta, texto, botao, botaoIcone, cor, foto, cena, tamanho,
   href, externo, aoClicar }. `cena` (Cena.jsx) entra no lugar da foto.
   ========================================================================= */
export function Portas({ id, titulo, desenho = 'pessoas', portas, par = false, clara = false, pagina = false, det = '#FEF0DD' }) {
  return (
    <section className={`scw-secao scw-portas${clara ? ' scw-portas--clara' : ''}${pagina && !clara ? ' scw-portas--pagina' : ''}`} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} det={det}>{titulo}</TituloSecao>
      <ul className={`scw-portas__lista${par ? ' scw-portas__lista--par' : ''}`}>
        {portas.map((p) => (
          <li key={p.id} className={`scw-portas__porta scw-portas--${p.tamanho || 'p'}`}>
            <div className="scw-portas__foto">{p.cena || <FotoAcervo foto={p.foto} papel="cartao" />}</div>
            <div className="scw-portas__texto">
              <h3>{p.pergunta}</h3>
              <p>{p.texto}</p>
              {p.externo
                ? <Botao desenho={p.botaoIcone} className={p.cor} href={p.href} target="_blank" rel="noopener noreferrer">{p.botao}</Botao>
                : <Botao desenho={p.botaoIcone} className={p.cor} href={p.href} onClick={p.aoClicar}>{p.botao}</Botao>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Portas
