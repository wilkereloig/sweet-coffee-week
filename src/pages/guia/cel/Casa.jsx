/* A casa no celular: a foto sangra no alto, com voltar, compartilhar e guardar por cima; a página sobe sobre ela com a beira
   em onda; Como chegar e Avaliar ficam no pé da tela, no lugar das abas. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, AVAL, CASA as T } from '../../../data/conteudo/guiaApp'
import { rotaNoMapa, voltar } from '../nucleo'
import { emTexto } from '../notas'
import { Avaliacoes } from '../Avaliacoes'
import { Rosquinhas } from '../Rosquinhas'
import { Acao, AcaoBt, Coracao, Ir, CHOCO, DET } from '../partes'
import { comCasa, useFicha, Galeria, Compartilhar, Selos, QuePedir, DaEpoca, Perto } from '../casa'

export default comCasa(function Ficha({ casa, dados, endereco, lista, alternar, aoAvaliar, aoCarimbar }) {
  const F = useFicha({ casa, dados, endereco })
  const { r } = F
  return (
    <article className="gc-casa">
      <Galeria casa={casa}>
        <div className="gc-casa__alto">
          <button type="button" className="gc-redondo" onClick={voltar} aria-label={APP.voltar}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={26} /></button>
          <Compartilhar casa={casa} className="gc-redondo" soIcone />
          <Coracao casa={casa} salva={lista.includes(casa.id)} alternar={alternar} />
        </div>
      </Galeria>
      <div className="gc-casa__folha">
        <h1>{casa.nome}</h1>
        <p className="gd-meta">{T.de(casa.tipo, casa.bairro, casa.cidade)}</p>
        <a className="gc-casa__nota" href="#avaliacoes" aria-label={AVAL.nota(emTexto(r.nota), r.pessoas)} onClick={(e) => { e.preventDefault(); e.stopPropagation(); document.getElementById('avaliacoes').scrollIntoView({ behavior: 'smooth' }) }}><b>{emTexto(r.nota)}</b><Rosquinhas nota={r.nota} tamanho={24} /><span>{AVAL.pessoas(r.pessoas)}</span></a>
        <Selos casa={casa} />

        <section className="gc-casa__porque">
          <h2>{T.porque}</h2>
          <p>{casa.porque}</p>
          <Ir tela="como-avaliamos" className="gd-lk">{T.passou}</Ir>
        </section>
        <section><h2>{T.pedir}</h2><QuePedir r={r} /></section>
        <DaEpoca F={F} />
        <Avaliacoes casa={casa} r={r} aoAvaliar={aoAvaliar} />

        <section>
          <h2>{T.onde}</h2>
          <p>{casa.endereco}, {casa.bairro}</p>
          <ul className="gc-casa__canais">
            <li><button type="button" onClick={() => F.exemplo('horario')}><IconeSCW nome="relogio" cor={CHOCO} cor2={DET} tamanho={28} />{T.horario}</button></li>
            {casa.encomenda && <li><button type="button" onClick={() => F.exemplo('pedido')}><IconeSCW nome="caixa-bolo" cor={CHOCO} cor2={DET} tamanho={28} />{T.pedido}</button></li>}
            <li><button type="button" onClick={() => F.exemplo('instagram')}><IconeSCW nome="instagram" cor={CHOCO} cor2={DET} tamanho={28} />{T.instagram}</button></li>
          </ul>
        </section>
        <section><h2>{T.bom}</h2><p>{F.bom}</p>{F.alergia && <p className="gd-meta">{F.alergia}</p>}</section>

        <section className="gd-carimbo-c">
          <IconeSCW nome="carimbo" cor={CHOCO} cor2={DET} tamanho={48} />
          <div>
            <h2>{F.carimbo.titulo}</h2>
            <p>{F.carimbo.texto}</p>
            {!F.visita && <button type="button" className="gd-lk" onClick={() => aoCarimbar(casa.id)}>{T.carimbo.simular}</button>}
          </div>
        </section>
        <Perto F={F} linha lista={lista} alternar={alternar} />
      </div>
      <div className="gc-casa__acoes">
        <Acao desenho="trajeto" href={rotaNoMapa([casa])} target="_blank" rel="noopener noreferrer">{T.chegar}</Acao>
        <AcaoBt tipo="fio" desenho="donut" onClick={() => aoAvaliar(casa.id)}>{AVAL.avaliar}</AcaoBt>
      </div>
      {F.folha}
    </article>
  )
})
