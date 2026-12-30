/* Meu Guia no computador: quem carimba é o celular, então aqui o QR leva o Guia para ele. À direita, a parede das casas. */
import React from 'react'
import { CARIMBOS as T } from '../../../data/conteudo/guiaApp'
import { link } from '../nucleo'
import { AcaoBt } from '../partes'
import { MinhasAvaliacoes } from '../Avaliacoes'
import { Parede, RosquinhaDeVisitas, useVisitas } from '../Carimbar'

function QrDoGuia() {
  const [svg, setSvg] = React.useState('')
  React.useEffect(() => {
    let vivo = true
    import('qrcode').then(({ default: QR }) => QR.toString(window.location.origin + link('inicio'), { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#3D1308', light: '#0000' } })).then((s) => { if (vivo) setSvg(s) }).catch(() => {})
    return () => { vivo = false }
  }, [])
  return <div className="gp-meu__qr"><i role="img" aria-label={T.celular.qr} dangerouslySetInnerHTML={{ __html: svg }} /><div><h2>{T.celular.titulo}</h2><p>{T.celular.texto}</p></div></div>
}

export default function MeuGuia({ dados, aoCarimbar, aoAvaliar }) {
  const v = useVisitas(dados)
  return (
    <div className="gp-meu">
      <div className="gp-meu__lado">
        <RosquinhaDeVisitas n={v.visitadas.length} total={dados.casas.length} />
        <h1>{T.titulo(v.visitadas.length)}</h1>
        <p>{T.texto} {T.faltam(v.faltam.length)}</p>
        <AcaoBt desenho="carimbo" onClick={() => aoCarimbar()}>{T.simular.abrir}</AcaoBt>
        <QrDoGuia />
      </div>
      <div className="gp-meu__casas">
        <MinhasAvaliacoes visitadas={v.visitadas} aoAvaliar={aoAvaliar} />
        <section><h2>{T.parede}</h2><Parede v={v} /></section>
      </div>
    </div>
  )
}
