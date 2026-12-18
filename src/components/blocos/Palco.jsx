import React from 'react'
import { PausaFotos } from '../HeroFotos'
import { useCiclo } from '../../hooks/useCiclo'
import { RECORTES, fotoAte } from '../../data/imageLibrary'

/* ============================================================================
   Palcos animados de "Quem é você" (Wilker, 18/12: motion, mas melhor que o
   desenho de bonecos). A comida é de verdade: combos reais da edição Lovers,
   recortados item por item. O balcão é a própria borda do texto embaixo.
   Casa:  a cada tema, um combo novo se monta (doce, salgado e bebida).
   Marca: a mesma peça "Sua marca" viaja pelos lugares onde o apoiador aparece:
          o post no celular, o display na mesa e o adesivo na vitrine.
   Tudo em cqw: o palco encolhe inteiro no celular. CSS: `.scw-palco*`.
   ========================================================================= */
const COMBOS = ['coracao', 'cafe', 'jardim']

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
const Item = ({ nome, className = '' }) => {
  const r = RECORTES[nome]
  return <img className={className} src={r.src} width={r.w} height={r.h} alt="" decoding="async" />
}

function Palco({ ciclo, tipo, rotulo, children }) {
  return (
    <div className={`scw-palco scw-palco--${tipo}`} ref={ciclo.ref} data-passo={ciclo.passo} {...ciclo.segurar}>
      <div className="scw-palco__cena" role="img" aria-label={rotulo}>{children}</div>
      {!ciclo.reduzido && <PausaFotos pausado={ciclo.pausado} alternar={ciclo.alternar} oque="a animação" />}
    </div>
  )
}

export function PalcoCasa({ rotulo }) {
  const ciclo = useCiclo(COMBOS.length, 3800)
  const antes = React.useRef(-1)
  const anterior = antes.current
  React.useEffect(() => { antes.current = ciclo.passo }, [ciclo.passo])
  return (
    <Palco ciclo={ciclo} tipo="casa" rotulo={rotulo}>
      <Forma />
      {COMBOS.map((c, i) => (
        <div key={c} className={`scw-palco__combo scw-palco__combo--${c}${i === ciclo.passo ? ' is-ativo' : i === anterior ? ' is-saindo' : ''}`}>
          <Item nome={`${c}-salgado`} className="is-salgado" />
          <Item nome={`${c}-bebida`} className="is-bebida" />
          <Item nome={`${c}-doce`} className="is-doce" />
        </div>
      ))}
    </Palco>
  )
}

export function PalcoMarca({ rotulo, marca, foto }) {
  const ciclo = useCiclo(3, 3800)
  const lugar = (i) => `scw-palco__lugar${i === ciclo.passo ? ' is-ativo' : ''}`
  return (
    <Palco ciclo={ciclo} tipo="marca" rotulo={rotulo}>
      <Forma />
      <div className={`${lugar(0)} scw-palco__celular`}>
        <div><i /><img src={fotoAte(foto, 960)} alt="" decoding="async" /></div>
      </div>
      <div className={`${lugar(1)} scw-palco__mesa`}>
        <div className="scw-palco__display"><img src="/images/scw-lettering.svg" alt="" /></div>
        <Item nome="torta" className="is-doce" />
        <Item nome="suco" className="is-bebida" />
      </div>
      <div className={`${lugar(2)} scw-palco__vitrine`}>
        <div className="scw-palco__prateleira"><Item nome="coracao-doce" /><Item nome="cafe-doce" /><Item nome="jardim-doce" /></div>
        <div className="scw-palco__prateleira"><Item nome="coracao-salgado" /><Item nome="burger" /><Item nome="jardim-salgado" /></div>
      </div>
      <span className="scw-palco__marca">{marca}</span>
    </Palco>
  )
}
