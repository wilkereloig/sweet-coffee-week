/* ERRO DE TELA. Sem cena, sem código à vista: a frase grande é a tela.
   No site é a tela do ErrorBoundary: não pode depender do que quebrou (nada de cena, foto ou dado). */
import React from 'react'
import { Botao } from './pecas'
import { erro as T } from '../data/conteudo/textos/erro.js'
import '../styles/paginas/erro.css'

export default function Erro() {
  return (
    <div className="scw-pg pp-erro" data-leitura="" data-mo-fora>
      <section className="pp-tela" data-tela="" data-fundo="amarelo" aria-labelledby="erro-titulo">
        <div className="pp-erro__fala" role="alert">
          <h1 id="erro-titulo">{T.titulo}</h1>
          <div className="pp-erro__pe">
            <p>{T.apoio}</p>
            <div className="pp-acoes">
              <Botao tom="choco" tamanho="abertura" icone="carregando" onClick={() => location.reload()}>{T.botao.texto}</Botao>
              <a className="pp-link" href={T.link.para}>{T.link.texto}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
