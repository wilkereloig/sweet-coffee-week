import React from 'react'
import casa from '../../docs/manual-marca/icones/source/casa.svg?raw'
import laco from '../../docs/manual-marca/icones/source/laco.svg?raw'
import medalha from '../../docs/manual-marca/icones/source/medalha.svg?raw'
import loja from '../../docs/manual-marca/icones/source/loja.svg?raw'
import megafone from '../../docs/manual-marca/icones/source/megafone.svg?raw'
import envelope from '../../docs/manual-marca/icones/source/envelope.svg?raw'
import usuario from '../../docs/manual-marca/icones/source/usuario.svg?raw'
import mais from '../../docs/manual-marca/icones/source/mais.svg?raw'
import cafe from '../../docs/manual-marca/icones/source/cafe.svg?raw'
import combo from '../../docs/manual-marca/icones/source/combo.svg?raw'
import cupcake from '../../docs/manual-marca/icones/source/cupcake.svg?raw'
import sanduiche from '../../docs/manual-marca/icones/source/sanduiche.svg?raw'
import bebidaGelada from '../../docs/manual-marca/icones/source/bebida-gelada.svg?raw'
import estrela from '../../docs/manual-marca/icones/source/estrela.svg?raw'
import foto from '../../docs/manual-marca/icones/source/foto.svg?raw'
import atendimento from '../../docs/manual-marca/icones/source/atendimento.svg?raw'
import play from '../../docs/manual-marca/icones/source/play.svg?raw'
import pausa from '../../docs/manual-marca/icones/source/pausa.svg?raw'
import festa from '../../docs/manual-marca/icones/source/festa.svg?raw'
import guiaDocura from '../../docs/manual-marca/icones/source/guia-docura.svg?raw'
import i_manga_confeitar from '../../docs/manual-marca/icones/source/manga-confeitar.svg?raw'
import i_coracao from '../../docs/manual-marca/icones/source/coracao.svg?raw'
import i_pessoas from '../../docs/manual-marca/icones/source/pessoas.svg?raw'
import i_trajeto from '../../docs/manual-marca/icones/source/trajeto.svg?raw'
import i_depoimento from '../../docs/manual-marca/icones/source/depoimento.svg?raw'
import i_pin from '../../docs/manual-marca/icones/source/pin.svg?raw'
import i_tema from '../../docs/manual-marca/icones/source/tema.svg?raw'
import i_lapis from '../../docs/manual-marca/icones/source/lapis.svg?raw'
import i_instagram from '../../docs/manual-marca/icones/source/instagram.svg?raw'
import i_edicao from '../../docs/manual-marca/icones/source/edicao.svg?raw'
import i_seta_direita from '../../docs/manual-marca/icones/source/seta-direita.svg?raw'
import i_seta_esquerda from '../../docs/manual-marca/icones/source/seta-esquerda.svg?raw'
import '../../docs/manual-marca/icones.js'

/* Ícones do manual (block, grade 24, duas cores): só os que a casca usa vão no
   pacote. O desenho e a 2ª cor vêm de docs/manual-marca/icones.js, a fonte única. */
window.SCW_ICONES_SRC = Object.assign(window.SCW_ICONES_SRC || {}, {
  casa, laco, medalha, loja, megafone, envelope, usuario, mais, cafe,
  festa, 'guia-docura': guiaDocura, combo, cupcake, sanduiche, 'bebida-gelada': bebidaGelada, estrela, foto, atendimento, play, pausa,
  'manga-confeitar': i_manga_confeitar, 'coracao': i_coracao, 'pessoas': i_pessoas, 'trajeto': i_trajeto, 'depoimento': i_depoimento, 'pin': i_pin, 'tema': i_tema, 'lapis': i_lapis, 'instagram': i_instagram, 'edicao': i_edicao, 'seta-direita': i_seta_direita, 'seta-esquerda': i_seta_esquerda,
})

export default function IconeSCW({ nome, cor, cor2, tamanho = 24, contorno = false }) {
  const ref = React.useRef(null)
  React.useEffect(() => { window.scwDesenharIcone?.(ref.current) }, [nome, cor, cor2])
  return (
    <i
      ref={ref}
      className="ic"
      data-ic={nome}
      data-cor={cor}
      data-cor2={cor2 || cor}
      data-contorno={contorno ? '' : undefined}
      style={{ width: tamanho, height: tamanho, display: 'inline-flex', flex: '0 0 auto' }}
      aria-hidden="true"
    />
  )
}

/* Par contorno + cheio: o contorno lê bem em repouso; o cheio, em duas cores,
   aparece quando o item está aberto ou recebe o mouse (CSS em .ic-duplo). */
export function IconeDuplo({ nome, cor, cor2, tamanho = 24 }) {
  return (
    <span className="ic-duplo" aria-hidden="true">
      <span className="ic-duplo__contorno"><IconeSCW nome={nome} cor={cor} cor2={cor2} tamanho={tamanho} contorno /></span>
      <span className="ic-duplo__cheio"><IconeSCW nome={nome} cor={cor} cor2={cor2} tamanho={tamanho} /></span>
    </span>
  )
}
