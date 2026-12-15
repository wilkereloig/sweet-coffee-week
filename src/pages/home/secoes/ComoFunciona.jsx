import React from 'react'
import { fotosHome } from '../../../data/imageLibrary'
import { COMO as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { Mosaico } from '../../../components/blocos/Mosaico'

/* ============================================================================
   03 Como funciona em mosaico (Wilker 12/12): o bloco B5 do sistema
   (components/blocos/Mosaico.jsx). Cada card é um assunto: o combo e o que
   cada um ganha. O botão leva a Quero participar: quem entendeu o festival e
   tem casa quer entrar (análise produto 12/12).
   ========================================================================= */
const CORES = [
  { area: 'casas', cor: 'var(--scw-choco)', tinta: '#FEF0DD', det: '#FDBB1A' },
  { area: 'prova', cor: 'var(--scw-amarelo)', tinta: '#3D1308', det: '#F10767' },
  { area: 'natal', cor: 'var(--scw-ciano)', tinta: '#3D1308', det: '#FEF0DD' },
]
const CARDS = T.ganhos.map(([quem, o, texto, icone], i) => ({ ...CORES[i], icone, texto, titulo: <>{quem}: <em>{o}</em></> }))
const DESTAQUE = { cor: 'var(--scw-magenta)', tinta: '#3D1308', icones: T.combo.map(([, icone]) => icone), titulo: T.comboTitulo, texto: T.comboTexto }

export function ComoFunciona({ ir }) {
  const m = fotosHome('mosaicoComo')
  return (
    <Mosaico
      id="hm-como-titulo"
      ancora="festival"
      className="scw-secao--bege hm-como"
      titulo={T.titulo}
      principal={fotosHome('combos')}
      acao={<Botao desenho="loja" className="d-participar" href="/participar" onClick={ir('/participar')}>{T.botao}</Botao>}
      destaque={DESTAQUE}
      cards={CARDS}
      fotos={m}
    />
  )
}

export default ComoFunciona
