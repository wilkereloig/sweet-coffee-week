/*
 * SWEET AWARDS (`/sweet-awards`, roxo) — só os resultados, edição por edição
 * (Wilker, 22/12/2026). Nada de números, passo a passo ou ranking geral.
 *
 *   /sweet-awards          → a edição premiada mais recente
 *   /sweet-awards/<código> → a premiação daquela edição (link próprio)
 *
 * UMA TELA (Wilker, 24/12/2026: "tem que encaixar na mesma tela que a pessoa está
 * vendo um jeito de ela também trocar"): a edição (Estante.jsx), o júri e a categoria
 * (Abas.jsx) trocam o pódio (Resultado.jsx) no lugar, sem rolar. A categoria e o júri
 * escolhidos valem para a edição seguinte, se ela os tiver. A menção honrosa e os
 * Super Sweet Lovers da Cartoon são opções da mesma lista.
 *
 * CELULAR (24/12/2026): Lida.jsx, tudo lido de cima a baixo, sem aba.
 *
 * DADOS: pódios de awardsData.js; foto do item premiado por fotoDoPodio()
 * (scripts/awards-fotos.json); logos em imageLibrary.js; texto em
 * src/data/conteudo/sweetAwards.js; contas em consulta.js.
 * Entrada compatível: src/pages/institutional/HistoricoAwards.jsx.
 */
import React from 'react'
import '../../styles/scw-awards-resultados.css'
import '../../styles/telas/awards.css'
import '../../styles/telas/awards-celular.css'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { useMidia } from '../../components/blocos/useMidia'
import { MARCA_SWEET_AWARDS, fotoSuperLover } from '../../data/imageLibrary'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { ABRE, LOVERS, PODIOS } from '../../data/conteudo/sweetAwards'
import { EDICOES as ACERVO } from '../edicoes/acervo'
import { edicaoDaRota, gruposDaEdicao } from './consulta'
import { Abas } from './Abas'
import { Estante } from './Estante'
import { Lida } from './Lida'
import { Lovers, Mencao, Podio } from './Resultado'

/* Da mais recente para a mais antiga. */
const EDICOES = AWARDS_DADOS.edicoes.slice().reverse().map((e) => {
  const a = ACERVO.find((x) => x.code === e.code)
  return { ...e, ano: e.code.slice(0, 4), logo: a?.marca?.logo || null }
})
const RECENTE = EDICOES[0].code
const LOVERS_FOTOS = ULTIMA_EDICAO.lovers.pessoas.map(([nome, slug]) => fotoSuperLover(slug, nome))
const CATEGORIAS = { ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }

/* As opções de um júri: as categorias dele e, no último, a menção honrosa de 2021.1
   (do Encantamento em Loja, à parte do pódio) ou os Super Sweet Lovers da Cartoon. */
function opcoesDe({ mencao, code }, grupo) {
  const opcoes = grupo.cats.map((cat) => {
    const [rotulo, icone] = CATEGORIAS[cat.nome] || [cat.nome.replace(/^Melhor\s+/, ''), 'medalha']
    return { rotulo, icone, titulo: cat.nome, cat }
  })
  if (mencao && grupo.ultimo) opcoes.push({ rotulo: PODIOS.mencaoCurto, icone: 'coracao', titulo: PODIOS.mencaoTitulo(mencao.categoria), mencao })
  if (code === '2026.2') opcoes.push({ rotulo: LOVERS.titulo, icone: 'pessoas', titulo: LOVERS.titulo, lovers: true })
  return opcoes.map((o, n) => ({ ...o, id: `${grupo.trilha}-${n}` }))
}

export function HistoricoAwardsPage({ path = '/sweet-awards', navigate }) {
  const code = edicaoDaRota(path, EDICOES) || RECENTE
  const ed = EDICOES.find((e) => e.code === code)
  const grupos = React.useMemo(() => gruposDaEdicao(ed.cats).map((g) => ({ ...g, id: g.trilha, rotulo: PODIOS.trilhas[g.trilha], opcoes: opcoesDe(ed, g) })), [ed])
  const todas = grupos.flatMap((g) => g.opcoes)
  /* O que a pessoa pediu; edição sem esse júri ou categoria mostra o primeiro. */
  const [pedido, setPedido] = React.useState(() => {
    const alvo = todas.find((o) => `#${o.id}` === window.location.hash)
    return { trilha: alvo && grupos.find((g) => g.opcoes.includes(alvo)).trilha, categoria: alvo?.rotulo }
  })
  const cel = useMidia('(max-width: 900px)')
  const grupo = grupos.find((g) => g.trilha === pedido.trilha) || grupos[0]
  const opcao = grupo.opcoes.find((o) => o.rotulo === pedido.categoria) || grupo.opcoes[0]

  /* O roteador leva toda navegação ao topo; aqui a troca acontece no lugar. */
  const altura = React.useRef(null)
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const escolher = (c) => (e) => {
    if (c === code) { e.preventDefault(); return }
    altura.current = window.scrollY
    ir(`/sweet-awards/${c}`)(e)
  }
  React.useEffect(() => {
    if (cel || altura.current == null) return undefined
    const y = altura.current
    altura.current = null
    const quadro = requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }))
    return () => cancelAnimationFrame(quadro)
  }, [code, cel])

  const escolherCategoria = (id) => setPedido({ trilha: pedido.trilha, categoria: grupo.opcoes.find((o) => o.id === id).rotulo })
  const notas = [opcao.cat?.pod.some((p) => p.nomes.length > 1) && PODIOS.nota, code === '2026.2' && !opcao.lovers && PODIOS.ilustrativas].filter(Boolean)

  const abre = (ref) => (
    <header className="aw-abre">
      <h1 id="aw-t" ref={ref} tabIndex={ref && -1}>{ABRE.antes} <span><em>{ABRE.destaque}</em>{ABRE.depois}</span></h1>
      <img src={MARCA_SWEET_AWARDS.src} width={MARCA_SWEET_AWARDS.largura} height={MARCA_SWEET_AWARDS.altura} alt={MARCA_SWEET_AWARDS.alt} />
    </header>
  )
  if (cel) {
    return (
      <div className="scw-pg scw-pg--awards" data-leitura="">
        <Lida abre={abre} estante={Estante} edicoes={EDICOES} ed={ed} path={path} lovers={LOVERS_FOTOS} ir={ir} navigate={navigate} />
      </div>
    )
  }
  return (
    <div className="scw-pg scw-pg--awards">
      <section className="aw-tela" data-tela="" data-mo-fora aria-labelledby="aw-t">
        {abre()}

        <Estante edicoes={EDICOES} code={code} escolher={escolher} />

        <div className="aw-controles">
          <h2 className="scw-sr" aria-live="polite">{ed.tema}, {ed.ano}</h2>
          {grupos.length > 1 && (
            <Abas className="aw-juri" rotulo={PODIOS.juri} opcoes={grupos} vista={grupo.id} painel={(id) => `aw-${id}`} escolher={(trilha) => setPedido({ trilha, categoria: opcao.rotulo })} />
          )}
          {grupo.opcoes.length > 1
            ? <Abas className="aw-cats" rotulo={PODIOS.categoriasDe(ed.tema)} opcoes={grupo.opcoes} vista={opcao.id} painel={(id) => id} escolher={escolherCategoria} />
            : <h3 className="aw-unica">{opcao.titulo}</h3>}
        </div>

        <div className="aw-palco" key={code}>
          {grupos.map((g) => (
            <div key={g.id} id={`aw-${g.id}`} className="aw-grupo" hidden={g !== grupo} {...(grupos.length > 1 && { role: 'tabpanel', 'aria-labelledby': `${g.id}-aba` })}>
              {g.opcoes.map((o) => (
                <div key={o.id} id={o.id} className="aw-cat" hidden={o !== opcao} {...(g.opcoes.length > 1 && { role: 'tabpanel', 'aria-labelledby': `${o.id}-aba` })}>
                  {g.opcoes.length > 1 && <h3 className="scw-sr">{o.titulo}</h3>}
                  {o.cat ? <Podio edicao={ed} cat={o.cat} /> : o.mencao ? <Mencao {...o.mencao} /> : <Lovers pessoas={LOVERS_FOTOS} />}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="aw-pe">
          <p>
            <span className="aw-pe__periodo" data-so={!notas.length || undefined}><span><b>{ed.tema}</b>, </span>{ed.periodo}. </span>
            {notas.join(' ')}
          </p>
          <a className="scw-saiba" href={`/edicoes/${code}`} onClick={ir(`/edicoes/${code}`)}>{PODIOS.historia(ed.tema)}</a>
        </div>
      </section>
    </div>
  )
}

export default HistoricoAwardsPage
