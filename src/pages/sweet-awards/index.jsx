/*
 * SWEET AWARDS (`/sweet-awards`, roxo). Rotas #/sweet-awards e
 * #/historico-sweet-awards (route 'historico-awards'); entrada compatível em
 * src/pages/institutional/HistoricoAwards.jsx. Montada com os blocos do sistema
 * em 15/12/2026 (docs/manual-marca/SISTEMA.md; src/components/blocos/).
 *
 * Ordem (manual §16, estrutura do site cinza):
 * 01 Herói (B2) · 02 Todos os pódios com seletor de edição (B9) · 03 A última
 * edição em números (B6) · 04 Quem prova dá a nota (B10) · 05 Super Sweet
 * Lover · 06 Quem mais subiu ao pódio, ranking inteiro (B8) · 07 Chamada final (B15).
 * Toda a premiação mora aqui, não em Curiosidades (Wilker, 15/12/2026).
 *
 * DADOS: nada digitado aqui. Pódios de awardsData.js (todas as edições
 * premiadas); contas em consulta.js (testadas em tests/sweet-awards.test.mjs);
 * fotos e logos em imageLibrary.js; texto em src/data/conteudo/sweetAwards.js.
 */
import React from 'react'
import { Botao } from '../../components/Botao'
import { TituloSecao } from '../../components/TituloSecao'
import { HeroiForma } from '../../components/blocos/HeroiForma'
import { Podio } from '../../components/blocos/Podio'
import { Numeros } from '../../components/blocos/Numeros'
import { Passos } from '../../components/blocos/Passos'
import { Pessoas } from '../../components/blocos/Pessoas'
import { Ranking } from '../../components/blocos/Ranking'
import { Chamada } from '../../components/blocos/Chamada'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { fotoDoPodio, fotoSuperLover, heroPhotos, logoDaMarca } from '../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { HEROI, PODIOS, NUMEROS, COMO, LOVERS, HALL, CHAMADA } from '../../data/conteudo/sweetAwards'
import { estatisticas, identidade, ranking } from './consulta'
import { SeletorEdicao } from './SeletorEdicao'

/* Da mais recente para a mais antiga; a primeira abre o pódio. */
const EDICOES = AWARDS_DADOS.edicoes.slice().reverse()
const RECENTE = EDICOES[0]
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }
/* O herói usa as fotos da entrega que a Quero participar não usa. */
const FOTOS_HEROI = heroPhotos('historico-awards').slice(3)
const LOVERS_FOTOS = ULTIMA_EDICAO.lovers.pessoas.map(([nome, slug]) => fotoSuperLover(slug, nome))
const CONTAS = estatisticas(AWARDS_DADOS.edicoes)
/* O ranking inteiro (Wilker, 15/12: toda a premiação fica nesta página). */
const HALL_ITENS = ranking(AWARDS_DADOS.edicoes).map((r) => ({
  nome: r.nome, logo: logoDaMarca(r.nome), valor: HALL.valor(r), detalhe: HALL.detalhe(r),
}))

const irPara = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

export function HistoricoAwardsPage({ navigate }) {
  const [code, setCode] = React.useState(RECENTE.code)
  const [todas, setTodas] = React.useState(false)
  const ed = EDICOES.find((e) => e.code === code)
  const temDuas = ed.cats.some((c) => c.trilha === 'juri_tecnico')
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const verVencedores = (e) => { setCode(RECENTE.code); irPara('podios')(e) }

  return (
    <div className="scw-pg scw-pg--awards">
      <HeroiForma
        id="sa-titulo"
        fotos={FOTOS_HEROI}
        titulo={<>{HEROI.titulo.antes}<em className="scw-abre__enfase">{HEROI.titulo.destaque}</em>{HEROI.titulo.depois}</>}
        lead={HEROI.lead}
        acoes={<>
          <Botao desenho="medalha" className="d-awards" href="#podios" onClick={verVencedores}>{HEROI.acao(RECENTE.tema)}</Botao>
          <Botao desenho="estrela" claro href="#como" onClick={irPara('como')}>{HEROI.secundaria}</Botao>
        </>}
      />

      <section id="podios" className="scw-secao scw-sa-podios" aria-labelledby="sa-podios-titulo">
        <TituloSecao id="sa-podios-titulo" desenho="medalha" cor="#FEF0DD" det="#FDBB1A">{PODIOS.titulo}</TituloSecao>
        <div className="scw-sa-podios__edicao">
          <SeletorEdicao edicoes={EDICOES} atual={code} escolher={setCode} textos={PODIOS} />
          <p>{ed.periodo}. {ed.nota}</p>
          <a className="scw-saiba" href={`/edicoes/${code}`} onClick={ir(`/edicoes/${code}`)}>{PODIOS.verEdicao}</a>
        </div>
        <Podio
          cats={ed.cats}
          categorias={CATEGORIAS}
          trilhas={temDuas ? PODIOS.trilhas : {}}
          chave={code}
          fotoDe={(cat, marca) => fotoDoPodio(code, cat.nome, marca, identidade(marca))}
          logoDe={logoDaMarca}
        />
        {ed.mencao && (
          <p className="scw-sa-podios__mencao"><b>{PODIOS.mencao(ed.mencao.categoria)}</b> {ed.mencao.nomes.join(', ')}.</p>
        )}
        <p className="scw-sa-podios__nota">{PODIOS.nota}{code === '2026.2' ? ` ${PODIOS.ilustrativas}` : ''}</p>
      </section>

      <Numeros id="sa-numeros-titulo" titulo={NUMEROS.titulo} desenho="estrela" numeros={NUMEROS.numeros} nota={NUMEROS.nota} clara />

      <Passos id="sa-como-titulo" ancora="como" className="scw-secao--bege" titulo={COMO.titulo} desenho="pessoas" passos={COMO.passos}>
        <div className="scw-sa-como">
          <p className="scw-sa-como__combo">{COMO.combo}</p>
          <h3>{COMO.historiaTitulo}</h3>
          <dl>{COMO.historia.map((h) => <div key={h.quando}><dt>{h.quando}</dt><dd>{h.texto}</dd></div>)}</dl>
          <a className="scw-saiba" href="/contato" onClick={ir('/contato')}>{COMO.perguntas}</a>
        </div>
      </Passos>

      <section className="scw-secao scw-sa-lovers" aria-labelledby="sa-lovers-titulo">
        <TituloSecao id="sa-lovers-titulo" desenho="coracao">{LOVERS.titulo}</TituloSecao>
        <Pessoas texto={LOVERS.texto} pessoas={LOVERS_FOTOS} />
      </section>

      <Ranking id="sa-hall-titulo" ancora="ranking" className="scw-secao--bege" titulo={HALL.titulo} apoio={HALL.apoio(CONTAS)}
        itens={todas ? HALL_ITENS : HALL_ITENS.slice(0, HALL.inicio)}>
        <button type="button" className="scw-saiba scw-ranking__mais" aria-expanded={todas} onClick={() => setTodas(!todas)}>
          {todas ? HALL.menos : HALL.todas(HALL_ITENS.length)}
        </button>
        <p className="scw-ranking__nota">{HALL.nota}</p>
      </Ranking>

      <Chamada
        id="sa-chamada-titulo"
        titulo={CHAMADA.titulo}
        desenho="medalha"
        det="#FDBB1A"
        acao={<Botao claro href="/participar" onClick={ir('/participar')}>{CHAMADA.acao}</Botao>}
      >
        <a className="scw-saiba scw-chamada__link" href="/contato" onClick={ir('/contato')}>{CHAMADA.escrever}</a>
      </Chamada>
    </div>
  )
}

export default HistoricoAwardsPage
