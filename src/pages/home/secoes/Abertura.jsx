import React from 'react'
import { destaqueEdicao, destaqueValido } from '../../../data/destaqueEdicao'
import { proximaEdicao as PROX } from '../../../data/proximaEdicao'
import { festivalFacts as F } from '../../../data/festivalFacts'
import { fotoAte, fotosHome } from '../../../data/imageLibrary'
import '../../../../docs/manual-marca/scw-forma.js' /* <scw-forma>: fonte única da forma fluida (manual da marca) */
import { ABERTURA as T } from '../../../data/conteudo/home'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Seta } from '../../../components/Seta'
import { Botao } from '../../../components/Botao'
import ScwIcon from '../../../components/scw-icons/ScwIcon'

/* ============================================================================
   01 Abertura — dois modos, uma decisão só: `destaqueValido()`.
   · sem destaque válido (o estado normal): abertura do FESTIVAL, permanente e
     completa — o que é, um caminho, e registros reais de combos de várias edições;
   · com destaque válido (ligado desde 13/10/2026): a EDIÇÃO assume a abertura
     — tema em lettering oficial, período, uma frase e as ações; tema e datas
     vêm de proximaEdicao.js — e o resto da Home segue igual, logo abaixo.
   Nunca decidir por `ativo` direto: um campo faltando abriria bloco vazio.
   A classe `.hm-abre` fica nos dois modos — scw-motion.css coreografa por ela.
   ========================================================================= */

const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const temTexto = (v) => typeof v === 'string' && v.trim().length > 0

/* O que a abertura permanente sabe dizer em três linhas. "Próxima edição" só
   aparece se proximaEdicao.js tiver o mês (campo null não aparece, A4). */
const FICHA = [
  [T.ficha.edicoes, `${F.editions.value}, desde ${F.firstYear}`],
  [T.ficha.marcas, `${F.brands.value} já participaram`],
  /* Sem próxima edição divulgada, a terceira linha é a última realizada (da base). */
  PROX.mes
    ? [T.ficha.proxima, PROX.periodo || maiuscula(PROX.mes)]
    : F.lastEdition.tema ? [T.ficha.ultima, `${F.lastEdition.tema} · ${F.lastEdition.ano}`] : null,
].filter(Boolean)

export function Abertura({ ir, rolarPara, destaque = destaqueEdicao }) {
  return destaqueValido(destaque)
    ? <AberturaDestaque d={destaque} ir={ir} rolarPara={rolarPara} />
    : <AberturaFestival ir={ir} rolarPara={rolarPara} />
}

function AberturaFestival({ ir, rolarPara }) {
  /* Registros reais de combos, de várias edições (imageLibrary.js). */
  const fotos = React.useMemo(() => fotosHome('heroiCombos').filter(Boolean), [])
  const [i, setI] = React.useState(0)
  React.useEffect(() => {
    if (fotos.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setInterval(() => setI((n) => (n + 1) % fotos.length), 6000)
    return () => clearInterval(id)
  }, [fotos])
  const foto = fotos[i]
  /* Manual §08: a forma gira devagar com a rolagem e a foto fica parada. */
  const forma = React.useRef(null)
  React.useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const girar = () => { if (forma.current) forma.current.giro = (window.scrollY / window.innerHeight) * 0.6 }
    window.addEventListener('scroll', girar, { passive: true })
    girar()
    return () => window.removeEventListener('scroll', girar)
  }, [])
  return (
    <section className="hm-abre hm-abre--forma" data-mo-fora aria-labelledby="hm-abre-titulo">
      {foto && (
        <div className="hm-abre__forma" role="img" aria-label={foto.alt}>
          <scw-forma ref={forma} foto={fotoAte(foto.src, 1600)} recorte=".hm-abre--forma" />
        </div>
      )}
      <div className="hm-abre__texto">
        <h1 id="hm-abre-titulo" className="scw-h1 hm-abre__titulo">
          {T.titulo.antes}<em className="hm-abre__enfase">{T.titulo.destaque}</em>{T.titulo.depois}
        </h1>
        <p className="hm-abre__lead">{T.lead}</p>
        <div className="hm-acoes">
          <Botao icone="laco" escuro href="/edicoes" onClick={ir('/edicoes')}>{T.acaoPrincipal}</Botao>
          <Botao icone="cafe" claro href="#festival" onClick={rolarPara('festival')}>{T.acaoSecundaria}</Botao>
        </div>
        <dl className="hm-abre__ficha">
          {FICHA.map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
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
      className={'hm-abre hm-abre--edicao' + (d.fundo ? ' tem-fundo' : '')}
      style={fundo}
      data-mo-fora
      aria-labelledby="hm-abre-titulo"
    >
      <div className="hm-abre__texto hm-ed">
        <h1 id="hm-abre-titulo" className="hm-abre__titulo hm-ed__titulo">
          <span className="hm-ed__festival">{d.titulo}</span>
          {d.marca
            ? <FotoAcervo foto={d.marca} papel="cheia" prioridade className="hm-ed__tema" />
            : <span className="hm-ed__tema hm-ed__tema--texto">{d.tema}</span>}
        </h1>
        <p className="hm-ed__data">{d.periodo}</p>
        <p className="hm-abre__lead hm-ed__apoio">{d.texto}</p>
        <div className="hm-acoes">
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
        <figure className="hm-abre__fotos hm-ed__video">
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
