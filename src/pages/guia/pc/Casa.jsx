/* A casa no computador: o nome e o motivo ao lado da foto grande; embaixo, o que pedir e quem avaliou à esquerda, e à direita
   um cartão que acompanha a leitura com a nota, o caminho, o pedido e o carimbo. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, AVAL, CASA as T } from '../../../data/conteudo/guiaApp'
import { rotaNoMapa, voltar } from '../nucleo'
import { emTexto } from '../notas'
import { Avaliacoes } from '../Avaliacoes'
import { Nota, Rosquinhas } from '../Rosquinhas'
import { Acao, AcaoBt, Coracao, Ir, CHOCO, DET } from '../partes'
import { comCasa, useFicha, Galeria, Compartilhar, Selos, QuePedir, DaEpoca, Perto } from '../casa'

export default comCasa(function Ficha({ casa, dados, endereco, lista, alternar, aoAvaliar, aoCarimbar }) {
  const F = useFicha({ casa, dados, endereco })
  const { r } = F
  return (
    <article className="gp-casa">
      <header className="gp-casa__alto">
        <div>
          <button type="button" className="gd-lk" onClick={voltar}><IconeSCW nome="seta-esquerda" cor={CHOCO} tamanho={22} />{APP.voltar}</button>
          <h1>{casa.nome}</h1>
          <p className="gd-meta">{T.de(casa.tipo, casa.bairro, casa.cidade)}</p>
          <Nota nota={r.nota} n={r.pessoas} tamanho={26} />
          <Selos casa={casa} />
          <h2>{T.porque}</h2>
          <p className="gp-casa__porque">{casa.porque}</p>
          <Ir tela="como-avaliamos" className="gd-lk">{T.passou}</Ir>
        </div>
        <Galeria casa={casa} sizes="58vw"><Coracao casa={casa} salva={lista.includes(casa.id)} alternar={alternar} /></Galeria>
      </header>
      <div className="gp-casa__corpo">
        <div className="gp-casa__leitura">
          <section><h2>{T.pedir}</h2><QuePedir r={r} /></section>
          <DaEpoca F={F} />
          <Avaliacoes casa={casa} r={r} aoAvaliar={aoAvaliar} />
          <section><h2>{T.bom}</h2><p>{F.bom}</p>{F.alergia && <p className="gd-meta">{F.alergia}</p>}</section>
        </div>
        <aside>
          <p className="gp-casa__nota" role="img" aria-label={AVAL.nota(emTexto(r.nota), r.pessoas)}><b>{emTexto(r.nota)}</b><span><Rosquinhas nota={r.nota} tamanho={26} /><small>{AVAL.pessoas(r.pessoas)}</small></span></p>
          <p>{casa.endereco}, {casa.bairro}</p>
          <button type="button" className="gd-lk" onClick={() => F.exemplo('horario')}>{T.horario}</button>
          <Acao desenho="trajeto" href={rotaNoMapa([casa])} target="_blank" rel="noopener noreferrer">{T.chegar}</Acao>
          {casa.encomenda && <AcaoBt tipo="fio" desenho="caixa-bolo" onClick={() => F.exemplo('pedido')}>{T.pedido}</AcaoBt>}
          <AcaoBt tipo="fio" desenho="donut" onClick={() => aoAvaliar(casa.id)}>{r.minha ? AVAL.mudar : AVAL.avaliar}</AcaoBt>
          <div className="gp-casa__links">
            <button type="button" className="gd-lk" onClick={() => F.exemplo('instagram')}><IconeSCW nome="instagram" cor={CHOCO} cor2={DET} tamanho={22} />{T.instagram}</button>
            <Compartilhar casa={casa} />
          </div>
          <div className="gd-carimbo-c">
            <IconeSCW nome="carimbo" cor={CHOCO} cor2={DET} tamanho={40} />
            <div>
              <h2>{F.carimbo.titulo}</h2>
              <p>{F.carimbo.texto}</p>
              {!F.visita && <button type="button" className="gd-lk" onClick={() => aoCarimbar(casa.id)}>{T.carimbo.simular}</button>}
            </div>
          </div>
        </aside>
      </div>
      <Perto F={F} lista={lista} alternar={alternar} />
      {F.folha}
    </article>
  )
})
