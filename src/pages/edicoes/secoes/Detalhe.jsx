import React from 'react'
import { Botao } from '../../../components/Botao'
import { TituloSecao } from '../../../components/TituloSecao'
import { HeroiForma } from '../../../components/blocos/HeroiForma'
import { FotoTexto } from '../../../components/blocos/FotoTexto'
import { Numeros } from '../../../components/blocos/Numeros'
import { Podio } from '../../../components/blocos/Podio'
import { Portas } from '../../../components/blocos/Portas'
import { Chamada } from '../../../components/blocos/Chamada'
import { AWARDS_DADOS } from '../../../data/handoff/awardsData'
import { fotoDoPodio, logoDaMarca } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../../data/conteudo/home'
import { PODIOS, numero } from '../../../data/conteudo/sweetAwards'
import { PAGINA, TEXTOS } from '../../../data/conteudo/edicoes'
import { identidade } from '../../sweet-awards/consulta'
import { EDICOES, detalhe, rotuloMarcas } from '../acervo'
import { GaleriaEdicao } from './GaleriaEdicao'
import { Participantes } from './Participantes'
import { Lancamento } from './Lancamento'

/*
 * DETALHE DE UMA EDIÇÃO — /edicoes/<código>, com os blocos do sistema
 * (15/12/2026). Ordem: Herói (B2, tema, frase e ficha) · A história da edição
 * (B4) · a edição em números (B6, só na mais recente) · os combos (galeria com
 * foto ampliada) · o lançamento (quando o acervo tem o vídeo) ·
 * Sweet Awards (B9, em chocolate) · as marcas · antes e depois
 * (B18) · chamada de sugestão (B15, só na mais recente).
 *
 * Ao abrir, o foco vai para o título (o App só move o foco quando a ROTA muda,
 * e aqui a rota continua sendo 'edicoes'). As seções alternam creme e bege.
 */
const D = PAGINA.detalhe
const RECENTE = EDICOES[EDICOES.length - 1].code
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
/* Números só da edição que os tem publicados (edicaoCartoon, festivalFacts). */
const NUMEROS_RECENTE = ['avaliacoes', 'avaliadores', 'notaMedia'].map(numero)

export function Detalhe({ code, navigate }) {
  const d = React.useMemo(() => detalhe(code), [code])
  const awards = AWARDS_DADOS.edicoes.find((e) => e.code === code)
  const recente = code === RECENTE
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }

  React.useEffect(() => {
    const h = document.getElementById('ed-det-titulo')
    if (!h) return
    h.setAttribute('tabindex', '-1')
    h.focus({ preventScroll: true })
  }, [d])

  /* Alternância creme/bege depois do herói (creme). */
  let n = 0
  const fundo = () => ((n++ % 2 === 0) ? 'scw-secao--bege' : '')
  const temDuas = awards ? awards.cats.some((c) => c.trilha === 'juri_tecnico') : false
  const irPodio = (e) => { e.preventDefault(); document.getElementById('podio')?.scrollIntoView({ behavior: 'smooth' }) }
  const temHistoria = d.narrativa.marco || d.narrativa.legado

  const vizinhas = [
    d.anterior && { ed: d.anterior, id: 'anterior', pergunta: `${d.anterior.tema} · ${d.anterior.code}`, botao: D.verAnterior, icone: 'seta-esquerda' },
    d.proxima && { ed: d.proxima, id: 'proxima', pergunta: `${d.proxima.tema} · ${d.proxima.code}`, botao: D.verProxima, icone: 'seta-direita' },
  ].filter(Boolean).map((v) => ({
    id: v.id, pergunta: v.pergunta, texto: v.ed.etapa, botao: v.botao, botaoIcone: v.icone, cor: recente ? 'd-edicoes' : 'scw-bt--claro',
    foto: v.ed.capa, href: `/edicoes/${v.ed.code}`, aoClicar: ir(`/edicoes/${v.ed.code}`), tamanho: 'p',
  }))

  return (
    <article className="scw-pg scw-pg--edicoes scw-ed-det" aria-labelledby="ed-det-titulo">
      <HeroiForma
        id="ed-det-titulo"
        fotos={d.fotosHeroi}
        titulo={d.marca.logo ? (
          <span className="scw-ed-titulo">
            <img src={d.marca.logo} alt="" className={d.marca.apresentacao.superficie ? 'is-choco' : undefined} />
            <span>{d.tema}</span>
          </span>
        ) : d.tema}
        lead={d.narrativa.lead}
        ficha={[
          ['Período', d.periodo || 'Não registrado no acervo'],
          ['Marcas', d.n != null ? rotuloMarcas(d.n) : TEXTOS.marcasPendentes],
          ['Sweet Awards', d.premiacao.resumo],
        ]}
        acoes={<>
          <Botao desenho="seta-esquerda" className="d-edicoes" href="/edicoes" onClick={ir('/edicoes')}>{D.todas}</Botao>
          {d.premiacao.teve && <Botao desenho="medalha" claro href="#podio" onClick={irPodio}>{D.podio}</Botao>}
        </>}
      />

      {temHistoria && (
        <FotoTexto
          id="ed-hist-titulo"
          className={fundo()}
          titulo={TEXTOS.historia}
          desenho="tema"
          foto={d.capa}
          texto={<>
            {d.narrativa.marco && <p>{d.narrativa.marco}</p>}
            {d.narrativa.legado && <p>{d.narrativa.legado}</p>}
          </>}
        >
          {d.curiosidades.length > 0 && (
            <dl className="scw-ed-curios">
              {d.curiosidades.map((c) => <div key={c.t}><dt>{c.t}</dt><dd>{c.x}</dd></div>)}
            </dl>
          )}
        </FotoTexto>
      )}

      {recente && (
        <Numeros id="ed-det-numeros" titulo={D.numeros(d.tema)} desenho="estrela" numeros={NUMEROS_RECENTE} nota={D.notaNumeros(d.tema, d.periodo)} pagina />
      )}

      <div className={`scw-secao scw-ed-galeria ${fundo()}`.trim()}>
        <GaleriaEdicao fotos={d.fotos} porMarca={d.porMarca} marcas={d.n} tema={d.tema} ano={d.ano} ilustrativa={d.ilustrativa} />
      </div>

      <section id="podio" className={`scw-secao scw-ed-podio ${awards ? 'scw-secao--choco' : fundo()}`} aria-labelledby="ed-podio-titulo">
        <TituloSecao id="ed-podio-titulo" desenho="medalha" cor={awards ? '#FEF0DD' : '#3D1308'} det={awards ? '#FDBB1A' : '#F10767'}>{TEXTOS.premiacao}</TituloSecao>
        {awards ? (
          <>
            {awards.nota && <p className="scw-ed-podio__nota">{awards.nota}</p>}
            <Podio
              cats={awards.cats}
              categorias={CATEGORIAS}
              trilhas={temDuas ? PODIOS.trilhas : {}}
              chave={code}
              fotoDe={(cat, marca) => fotoDoPodio(code, cat.nome, marca, identidade(marca))}
              logoDe={logoDaMarca}
            />
            {awards.mencao && (
              <p className="scw-ed-podio__nota"><b>{PODIOS.mencao(awards.mencao.categoria)}</b> {awards.mencao.nomes.join(', ')}.</p>
            )}
          </>
        ) : d.premiacao.emApuracao ? (
          <p className="scw-ed-podio__nota">{TEXTOS.apuracao.texto}</p>
        ) : (
          <p className="scw-ed-podio__nota">{D.semPremio}</p>
        )}
        <a className="scw-saiba" href="/sweet-awards" onClick={ir('/sweet-awards')}>{D.todoAwards}</a>
      </section>

      <div className={`scw-ed-marcas ${fundo()}`.trim()}>
        <Participantes participantes={d.participantes} n={d.n} code={d.code} />
      </div>

      {d.lancamento && (
        <div className={`scw-ed-lanc ${fundo()}`.trim()}>
          <Lancamento video={d.lancamento} tema={d.tema} />
        </div>
      )}

      {vizinhas.length > 0 && (
        <Portas id="ed-vizinhas-titulo" titulo={D.vizinhas} desenho="edicao" portas={vizinhas} par clara={recente} pagina det="#FEF0DD" />
      )}

      {recente && (
        <Chamada
          id="ed-chamada-titulo"
          titulo={D.sugestao(d.tema)}
          desenho="depoimento"
          tinta="#3D1308"
          det="#FEF0DD"
          acao={<Botao desenho="envelope" claro href="/contato" onClick={ir('/contato')}>{D.escrever}</Botao>}
        />
      )}
    </article>
  )
}

export default Detalhe
