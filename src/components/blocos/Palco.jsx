import React from 'react'
import { PausaFotos } from '../HeroFotos'
import { useCiclo } from '../../hooks/useCiclo'
import { fotoAte } from '../../data/imageLibrary'

/* ============================================================================
   Palcos animados de "Quem é você" (Wilker, 18/12: motion, mas melhor que o
   desenho de bonecos; 22/12: item de combo recortado, nunca). A foto é o combo
   inteiro, na cena dele, e sobe do balcão, que é a borda do texto embaixo.
   Casa:  a cada tema, um combo novo entra.
   Marca: a mesma peça "Sua marca" viaja pelos lugares onde o apoiador aparece:
          o post no celular, o display na mesa e o adesivo na vitrine.
   Tudo em cqw: o palco encolhe inteiro no celular. CSS: `.scw-palco*`.
   ========================================================================= */
/* Forma fluida do selo, parada: quem gira é o CSS, um passo por tema. */
const FORMA = (() => {
  const pts = []
  for (let i = 0; i < 240; i += 1) {
    const t = (i / 240) * Math.PI * 2
    const r = 47 + 2.2 * Math.cos(16 * t)
    pts.push(`${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
})()
const Forma = () => <svg className="scw-palco__forma" viewBox="0 0 100 100" aria-hidden="true"><path d={FORMA} /></svg>
const Foto = ({ foto, className = '' }) => (
  <img className={`scw-palco__foto ${className}`.trim()} src={fotoAte(foto.src, 960)} style={{ objectPosition: foto.position }} alt="" decoding="async" />
)

function Palco({ ciclo, tipo, rotulo, children }) {
  return (
    <div className={`scw-palco scw-palco--${tipo}`} ref={ciclo.ref} data-passo={ciclo.passo} {...ciclo.segurar}>
      <div className="scw-palco__cena" role="img" aria-label={rotulo}>{children}</div>
      {!ciclo.reduzido && <PausaFotos pausado={ciclo.pausado} alternar={ciclo.alternar} oque="a animação" />}
    </div>
  )
}

export function PalcoCasa({ rotulo, fotos }) {
  const ciclo = useCiclo(fotos.length, 3800)
  const antes = React.useRef(-1)
  const anterior = antes.current
  React.useEffect(() => { antes.current = ciclo.passo }, [ciclo.passo])
  return (
    <Palco ciclo={ciclo} tipo="casa" rotulo={rotulo}>
      {fotos.map((f, i) => (
        <div key={f.src} className={`scw-palco__combo${i === ciclo.passo ? ' is-ativo' : i === anterior ? ' is-saindo' : ''}`}><Foto foto={f} /></div>
      ))}
    </Palco>
  )
}

export function PalcoMarca({ rotulo, marca, post, mesa, vitrine }) {
  const ciclo = useCiclo(3, 3800)
  const lugar = (i) => `scw-palco__lugar${i === ciclo.passo ? ' is-ativo' : ''}`
  return (
    <Palco ciclo={ciclo} tipo="marca" rotulo={rotulo}>
      <Forma />
      <div className={`${lugar(0)} scw-palco__celular`}>
        <div><i /><img src={fotoAte(post, 960)} alt="" decoding="async" /></div>
      </div>
      <div className={lugar(1)}>
        <Foto foto={mesa} />
        <div className="scw-palco__display"><img src="/images/scw-lettering.svg" alt="" /></div>
      </div>
      <div className={lugar(2)}><Foto foto={vitrine} /></div>
      <span className="scw-palco__marca">{marca}</span>
    </Palco>
  )
}
