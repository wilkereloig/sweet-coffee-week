import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import { logoDaMarca } from '../../../data/imageLibrary'
import { ADIVINHE as T } from '../../../data/conteudo/home'
import { marcasDoFestival, maisParticiparam, totalEdicoes } from '../../curiosidades/consulta'

/* ============================================================================
   Prévia de Curiosidades (Wilker 22/12: as seções depois do "Como funciona"
   convidam a entrar em cada página). Uma pergunta de verdade: qual casa esteve
   em mais edições? A pessoa aposta numa logo, todas mostram em quantas edições
   estiveram e o botão leva à página. Conta de curiosidades/consulta.js; nada
   digitado. CSS: `.hm-adv*` em scw-home.css.
   ========================================================================= */
/* Estado em data-*, não em className: a entrada da página (scw-motion) põe a
   classe dela no elemento e o React a apagaria. */
/* A que mais participou e as empatadas em segundo, em ordem alfabética. */
const OPCOES = maisParticiparam(marcasDoFestival(), 2).slice(0, 4)
  .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
const CERTA = OPCOES.find((m) => m.pos === 1)

export function Adivinhe({ ir }) {
  const [aposta, setAposta] = React.useState(null)
  const abriu = aposta !== null
  return (
    <section className="scw-secao hm-adv" aria-labelledby="hm-adv-titulo">
      <TituloSecao id="hm-adv-titulo" desenho="estrela" det="#F10767">{T.titulo(CERTA.n, totalEdicoes)}</TituloSecao>
      <ul className="hm-adv__lista" data-aberta={abriu || undefined}>
        {OPCOES.map((m) => (
          <li key={m.nome} data-certa={(abriu && m === CERTA) || undefined}>
            <button type="button" aria-pressed={aposta === m.nome} onClick={() => setAposta(m.nome)}>
              <img src={logoDaMarca(m.nome)} alt="" width="160" height="160" loading="lazy" decoding="async" />
              <span className="hm-adv__nome">{m.nome}</span>
              <span className="hm-adv__conta" aria-hidden={!abriu}>
                <span className="hm-adv__pontos">{Array.from({ length: totalEdicoes }, (_, i) => <i key={i} className={i < m.n ? 'is-cheio' : undefined} style={{ '--i': i }} />)}</span>
                {T.edicoes(m.n)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="hm-adv__fim">
        <p role="status">{!abriu ? T.dica : aposta === CERTA.nome ? T.acertou(CERTA.nome) : T.errou(CERTA.nome)}</p>
        <Botao desenho="estrela" claro href="/curiosidades" onClick={ir('/curiosidades')}>{T.botao}</Botao>
      </div>
    </section>
  )
}

export default Adivinhe
