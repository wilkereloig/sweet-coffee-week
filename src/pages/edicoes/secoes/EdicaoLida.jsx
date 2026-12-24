import React from 'react'
import { Botao } from '../../../components/Botao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { PodioLista } from '../../../components/blocos/PodioLista'
import { AWARDS_DADOS } from '../../../data/handoff/awardsData'
import { fotoDoPodio, instagramDaMarca, logoDaMarca } from '../../../data/imageLibrary'
import { resolveParticipant } from '../../../data/participantAssets'
import { PODIOS } from '../../../data/conteudo/sweetAwards'
import { PAGINA, TEXTOS } from '../../../data/conteudo/edicoes'
import { catsComNome } from '../../sweet-awards/consulta'
import { EDICOES, detalhe, fichaCurta, rotuloMarcas } from '../acervo'
import { FOTOS_EM_PE, Apoio, Historias, Numeros } from './partes'
import { COM_LOGO } from './Participantes'
import { CartaoEdicao } from './CartaoEdicao'
import { GaleriaEdicao } from './GaleriaEdicao'
import { Lancamento } from './Lancamento'

/*
 * UMA EDIÇÃO NO CELULAR (Wilker, 24/12/2026: "não fazer muitos cliques para ver o
 * conteúdo da seção"): lida de cima a baixo, sem aba. História e foto → quem venceu
 * → combos → marcas → quem apoiou → o que ficou → próxima edição. Só uma por vez na
 * página (index.jsx). Os ids `painel-<aba>-<código>` são os do computador, para
 * `?aba=` levar ao mesmo assunto.
 */
const D = PAGINA.detalhe
const C = PAGINA.celular
/* Proporção dos arquivos [capa, foto da história, foto do que ficou], para o lugar
   já nascer do tamanho certo. */
const PROPORCAO = {
  '2016': ['1', '1', '1'], '2017.1': ['1', '1', '1'], '2018.2': ['4/5'], '2020.1': ['4/5'], '2020.2': ['10/9'], '2021.1': ['4/5', '4/5'],
  '2021.2': ['3/2', '4/5'], '2022': ['4/5', '4/5'], '2023': ['3/2', '4/5'], '2024': ['3/2', '4/5'], '2026.2': ['4/5', '4/5'],
}
const Foto = ({ foto, forma = '3/2', ...resto }) => (foto ? <figure className="ed-lida__foto" style={{ aspectRatio: forma }}><FotoAcervo foto={foto} papel="cheia" {...resto} /></figure> : null)

function Marcas({ d }) {
  const logos = COM_LOGO.has(d.code)
  return (
    <ul className="ed-lida__marcas">
      {d.participantes.map((nome) => {
        const ig = instagramDaMarca(nome)
        const p = logos ? resolveParticipant(nome) : null
        const quem = <>{p?.logo && <img src={p.logo} alt="" loading="lazy" decoding="async" />}<span>{nome}</span></>
        return <li key={nome}>{ig ? <a href={ig.href} target="_blank" rel="noopener noreferrer">{quem}<span className="scw-sr"> no Instagram, {ig.arroba}</span></a> : <div>{quem}</div>}</li>
      })}
    </ul>
  )
}

export function EdicaoLida({ code, ir, aoTopo, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const N = d.narrativa
  const awards = AWARDS_DADOS.edicoes.find((e) => e.code === code)
  const [f0, f1, f2] = PROPORCAO[code] || []
  const vizinha = d.proxima || d.anterior
  const ids = (aba) => ({ id: `painel-${aba}-${code}`, 'aria-labelledby': `lida-${aba}-${code}` })
  return (
    <article id={`ed-${code}`} className="ed-edicao ed-lida" data-tela="" data-edicao={code} data-cor={d.cor} aria-labelledby={`ed-${code}-t`}>
      <header className="ed-lida__topo">
        <p className="ed-lida__ano">{d.ano}</p>
        {d.marca.logo && <img className="ed-lida__selo" src={d.cor === 'choco' ? d.marca.logoNoEscuro : d.marca.logo} alt="" decoding="async" />}
        <h2 id={`ed-${code}-t`} tabIndex={-1}>{d.tema}</h2>
        <p className="ed-lida__ficha">{fichaCurta(d)}</p>
      </header>
      <Foto foto={d.capa} forma={f0} prioridade />
      <section className="ed-lida__parte" {...ids('edicao')}>
        <p className="ed-lida__lead">{N.lead}</p>
        <h3 id={`lida-edicao-${code}`} className="scw-h2">{D.marcou}</h3>
        <p className="ed-lida__texto">{N.marco}</p>
        <Foto foto={d.fotosHeroi[0]} forma={f1} />
        <h3 className="scw-h2">{D.historias}</h3>
        <Historias itens={d.curiosidades} />
        {!d.proxima && <Numeros />}
      </section>
      {awards?.cats.length > 0 && (
        <section className="ed-lida__parte is-podio" {...ids('podio')}>
          <h3 id={`lida-podio-${code}`} className="scw-h2">{PAGINA.abas.podio[0]}</h3>
          <PodioLista deitada={code !== '2026.2'} cats={catsComNome(awards.cats)} trilhas={PODIOS.trilhas} fotoDe={(cat, marca) => fotoDoPodio(code, cat.nome, marca)} logoDe={logoDaMarca} />
          {awards.mencao && <p className="ed-lida__nota"><b>{PODIOS.mencao(awards.mencao.categoria)}</b> {awards.mencao.nomes.join(', ')}.</p>}
        </section>
      )}
      <div id={`painel-combos-${code}`} className="ed-lida__parte is-combos">
        <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} code={code} tema={d.tema} ano={d.ano} ilustrativa={d.ilustrativa} emPe={FOTOS_EM_PE.has(code)} />
      </div>
      <section className="ed-lida__parte is-marcas" {...ids('marcas')}>
        <h3 id={`lida-marcas-${code}`} className="scw-h2">{d.n != null ? `${rotuloMarcas(d.n)} participantes` : 'Marcas participantes'}</h3>
        {d.participantes.length ? <Marcas d={d} /> : <p className="ed-lida__texto">{TEXTOS.marcasPendentes}</p>}
      </section>
      {d.parceiros && <div className="ed-lida__parte is-apoio"><Apoio P={d.parceiros} porte={1.2} /></div>}
      {d.lancamento && <div id={`painel-lancamento-${code}`} className="ed-lida__parte is-lancamento"><Lancamento video={d.lancamento} tema={d.tema} aberta /></div>}
      <section className="ed-lida__parte is-ficou" aria-labelledby={`lida-ficou-${code}`}>
        <h3 id={`lida-ficou-${code}`} className="scw-h2">{N.legado ? D.ficou : D.sugestao(d.tema)}</h3>
        {N.legado ? <p className="ed-lida__texto">{N.legado}</p>
          : <Botao desenho="envelope" claro href="/contato" onClick={(e) => { e.preventDefault(); navigate?.('/contato') }}>{D.escrever}</Botao>}
        {!d.porMarca && <Foto foto={d.fotosHeroi[1]} forma={f2} />} {/* nas outras, as fotos já estão na galeria */}
      </section>
      <nav className="ed-lida__parte is-segue" aria-labelledby={`lida-segue-${code}`}>
        <h3 id={`lida-segue-${code}`} className="scw-h2">{d.proxima ? C.proxima : C.anterior}</h3>
        <CartaoEdicao e={vizinha} ir={ir} largo />
        <Botao desenho="edicao" claro href="/edicoes" onClick={aoTopo}>{C.todas(EDICOES.length)}</Botao>
      </nav>
    </article>
  )
}

export default EdicaoLida
