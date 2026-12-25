import React from 'react'
import { destaqueEdicao, destaqueValido } from '../../../data/destaqueEdicao'
import { fotoAte } from '../../../data/imageLibrary'
import { useAbertura } from '../../../components/blocos/Abertura'
import { ABERTURA as T } from '../../../data/conteudo/home'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Seta } from '../../../components/Seta'
import { Botao } from '../../../components/Botao'
import ScwIcon from '../../../components/IconeSite'

/* ============================================================================
   01 Abertura — dois modos, uma decisão só: `destaqueValido()`.
   · sem destaque válido (o estado normal): abertura do FESTIVAL, permanente e
     completa — a cena desenhada de Natal servida à mesa, o que é e dois caminhos;
   · com destaque válido (ligado desde 13/10/2026): a EDIÇÃO assume a abertura
     — tema em lettering oficial, período, uma frase e as ações; tema e datas
     vêm de proximaEdicao.js — e o resto da Home segue igual, logo abaixo.
   Nunca decidir por `ativo` direto: um campo faltando abriria bloco vazio.
   A classe `.scw-abre` fica nos dois modos — scw-motion.css coreografa por ela.
   ========================================================================= */

export function Abertura({ ir, rolarPara, destaque = destaqueEdicao }) {
  return destaqueValido(destaque)
    ? <AberturaDestaque d={destaque} ir={ir} rolarPara={rolarPara} />
    : <AberturaFestival ir={ir} rolarPara={rolarPara} />
}

/* Desenho no lugar da foto (Wilker, 25/12/2026): a seção inteira é uma cena. A frase tem o mesmo tamanho e a
   mesma cor nas três linhas ("tem que estar na mesma hierarquia"), em pé na borda da mesa; "Natal à mesa"
   cai palavra por palavra. Bloco e medidas: components/blocos/Abertura.jsx. CSS: styles/telas/home-a.css. */
function AberturaFestival({ ir, rolarPara }) {
  const { quadro, P, medidas, cena, pausa } = useAbertura('servida', T.cena)
  const [o, festival, ...resto] = T.titulo.antes.trim().split(' ')
  return (
    <section className="hm-abre" data-tela="" data-mo-fora aria-labelledby="hm-abre-titulo">
      <div ref={quadro} className="scw-quadro" style={medidas} data-linhas={P?.linhas} data-curto={P?.curto || undefined}>
        {cena}
        <h1 id="hm-abre-titulo"><span>{o} {festival}</span> <span>{resto.join(' ')}</span> <em>{(T.titulo.destaque + T.titulo.depois).split(' ').map((p, i) => <React.Fragment key={p}>{i > 0 && ' '}<i style={{ '--i': i }}>{p}</i></React.Fragment>)}</em></h1>
        <div className="hm-abre__acao">
          <p>{T.lead}</p>
          <div className="hm-abre__botoes">
            <Botao desenho="laco" className="d-mesma" href="/edicoes" onClick={ir('/edicoes')}>{T.acaoPrincipal}</Botao>
            <Botao desenho="combo" className="d-festival" href="#festival" onClick={rolarPara('festival')}>{T.acaoSecundaria}</Botao>
            {pausa}
          </div>
        </div>
      </div>
    </section>
  )
}

/* Abertura da EDIÇÃO (13/10/2026): composição própria, com força de anúncio.
   Hierarquia: rótulo → nome do festival → TEMA (o lettering oficial, o maior
   peso da tela) → período → uma frase → ações. Ao lado, o vídeo de lançamento
   e o botão para o reel no Instagram. Só peças da edição nova: nenhuma foto de
   edição anterior. O fundo ilustrado (gerado com o vídeo como referência de
   estilo) fica só aqui — o KV da edição não sai para o resto do site.
   O vídeo não toca sozinho: `preload="none"` e capa; quem dá o play é a pessoa,
   com som e controles nativos (nada de laço sem pausa, §6.15). */
function AberturaDestaque({ d, ir, rolarPara }) {
  const acao = d.acao
  /* Rota do SPA navega sem recarregar; página estática (barra final, §10.4-b)
     e endereço externo seguem como link de navegador. */
  const interna = !!acao && acao.href.startsWith('/') && !acao.href.endsWith('/')
  /* Mesmo arranjo do HeroFotos: as duas urls como propriedade custom e o CSS
     escolhe pela tela (style inline venceria a media query, §10.4). */
  const fundo = d.fundo
    ? { '--fundo': `url("${d.fundo.src}")`, '--fundo-mobile': `url("${fotoAte(d.fundo.src, 960)}")` }
    : undefined
  return (
    <section
      className={'scw-abre scw-abre--edicao' + (d.fundo ? ' tem-fundo' : '')}
      style={fundo}
      data-mo-fora
      aria-labelledby="scw-abre-titulo"
    >
      <div className="scw-abre__texto hm-ed">
        <h1 id="scw-abre-titulo" className="scw-abre__titulo hm-ed__titulo">
          <span className="hm-ed__festival">{d.titulo}</span>
          {d.marca
            ? <FotoAcervo foto={d.marca} papel="cheia" prioridade className="hm-ed__tema" />
            : <span className="hm-ed__tema hm-ed__tema--texto">{d.tema}</span>}
        </h1>
        <p className="hm-ed__data">{d.periodo}</p>
        <p className="scw-abre__lead hm-ed__apoio">{d.texto}</p>
        <div className="scw-acoes">
          {acao && (
            <a className="scw-btn hm-btn--choco" href={acao.href} onClick={interna ? ir(acao.href) : undefined}>
              {acao.rotulo} <Seta />
            </a>
          )}
          <a
            className={'scw-btn ' + (acao ? 'scw-btn--contorno-escuro' : 'hm-btn--choco')}
            href="#festival"
            onClick={rolarPara('festival')}
          >
            {T.destaqueSecundaria}
          </a>
        </div>
      </div>

      {d.video && (
        <figure className="scw-abre__fotos hm-ed__video">
          <div className="hm-ed__tela">
            <video
              className="hm-ed__player"
              src={d.video.src}
              poster={d.video.capa}
              preload="none"
              controls
              playsInline
              aria-label={d.video.titulo}
            />
          </div>
          <figcaption className="hm-ed__video-pe">
            <a
              className="scw-btn hm-btn--choco hm-ed__instagram"
              href={d.video.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${d.video.rotulo} (abre em nova aba)`}
            >
              <ScwIcon nome="instagram" tamanho={24} /> {d.video.rotulo}
            </a>
          </figcaption>
        </figure>
      )}
    </section>
  )
}

export default Abertura
