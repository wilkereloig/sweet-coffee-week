import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { AGRADECIMENTO, QUEM_FAZ as T, ULTIMA_EDICAO } from '../../../data/conteudo/home'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { PausaFotos } from '../../../components/HeroFotos'
import { LOGO_F2, MARCAS_PARCEIROS as M } from '../../../data/imageLibrary'

/* ============================================================================
   08 Quem faz o festival (site cinza, 12/12). Manual B14 (Regra): Patrocinador,
   Apoio e Realização, nessa ordem, em fundo branco, logos na cor original,
   soltas, na mesma altura. Depois, quem idealizou e quem realiza.
   As 27 casas abrem a seção (crítica 12/12: vieram do obrigado do topo); as
   faixas correm com botão de pausa e param no mouse e no foco.
   ========================================================================= */
const metade = Math.ceil(CARTOON_PARTICIPANTES.length / 2)
const FAIXAS = [CARTOON_PARTICIPANTES.slice(0, metade), CARTOON_PARTICIPANTES.slice(metade)]

/* A segunda cópia só fecha o laço da animação: fora da leitura e do teclado. */
function Faixa({ casas }) {
  return (
    <div className="hm-faixa">
      {[false, true].map((copia) => (
        <ul key={String(copia)} className={copia ? 'hm-faixa__trilho is-copia' : 'hm-faixa__trilho'} aria-hidden={copia || undefined}>
          {casas.map((c) => (
            <li key={c.slug}>
              <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer"
                tabIndex={copia ? -1 : undefined} title={c.nome} aria-label={`${c.nome} no Instagram (abre em nova aba)`}>
                <img src={logoCartoon(c.slug)} alt="" width="320" height="320" loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

const C = AGRADECIMENTO.creditos
const Logo = ({ marca }) => (
  <img className="hm-grato__logo" src={marca.src} alt={marca.alt}
    width={marca.largura} height={marca.altura} loading="lazy" decoding="async" />
)

export function Agradecimento() {
  const [parado, setParado] = React.useState(false)
  return (
    <section className="hm-grato" aria-labelledby="hm-grato-titulo">
      <TituloSecao id="hm-grato-titulo" desenho="coracao" det={'#F10767'} className="hm-grato__titulo">{T.titulo}</TituloSecao>
      <p className="hm-grato__edicao">{T.edicao}</p>
      <div className={`hm-grato__casas${parado ? ' is-parado' : ''}`}>
        <h3>{ULTIMA_EDICAO.casas.titulo(CARTOON_PARTICIPANTES.length)}</h3>
        <p>{ULTIMA_EDICAO.casas.texto}</p>
        <div className="hm-ult__faixas">{FAIXAS.map((casas, n) => <Faixa key={n} casas={casas} />)}</div>
        <PausaFotos pausado={parado} alternar={() => setParado((v) => !v)} oque="as logos das casas" className="hm-grato__pausa" />
      </div>
      <dl className="hm-grato__creditos">
        <div><dt>{C.patrocinador}</dt><dd><Logo marca={M.sicredi} /></dd></div>
        <div><dt>{C.apoio}</dt><dd><Logo marca={M.senac} /><Logo marca={M.espacoReduzido} /></dd></div>
        <div><dt>{C.realizacao}</dt><dd><Logo marca={LOGO_F2} /></dd></div>
      </dl>
      <p className="hm-grato__ideia">{T.idealizacao}</p>
    </section>
  )
}

export default Agradecimento
