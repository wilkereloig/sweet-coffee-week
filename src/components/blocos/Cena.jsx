import React from 'react'
import IconeSCW from '../IconeSCW'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'

/* ============================================================================
   Cenas animadas das portas (Wilker, 15/12/2026: "um motion com elementos e
   personagem representando quem é você nessa história: um estabelecimento
   participante fictício com o profissional lá, e o apoiador").
   Desenho plano nas cores do manual, sem contorno, gente sem rosto (adulto,
   nunca infantil), combo = doce maior + salgado + bebida. O laço dura 6–10 s,
   para no mouse, no foco, fora da tela e no botão de pausa (manual §13); com
   movimento reduzido fica o quadro parado.
   ========================================================================= */
const C = { choco: '#3D1308', creme: '#FEF0DD', bege: '#F8E4C1', magenta: '#F10767', ciano: '#01AFCC', amarelo: '#FDBB1A', laranja: '#FF4810', roxo: '#4D257E' }

/* Toldo com borda em ondas (a mesma onda do selo), de x0 a x1. */
function toldo(x0, x1, topo, base, r) {
  let d = `M${x0} ${topo} H${x1} V${base}`
  for (let x = x1; x > x0; x -= r * 2) d += ` A${r} ${r} 0 0 1 ${x - r * 2} ${base}`
  return `${d} Z`
}
/* Forma fluida do selo: círculo com `n` ondas iguais. */
function forma(cx, cy, r, n, a) {
  const pts = []
  for (let i = 0; i <= 120; i += 1) {
    const t = (i / 120) * Math.PI * 2
    const rr = r + a * Math.cos(n * t)
    pts.push(`${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t)).toFixed(1)}`)
  }
  return `M${pts.join(' L')} Z`
}
const ESTRELA = 'M0 -9 L2.6 -2.8 L9 -2.8 L3.9 1.2 L5.6 7.6 L0 3.9 L-5.6 7.6 L-3.9 1.2 L-9 -2.8 L-2.6 -2.8 Z'

function useCena() {
  const ref = React.useRef(null)
  const reduzido = useMovimentoReduzido()
  const [pausa, setPausa] = React.useState(false)
  const [fora, setFora] = React.useState(false)
  React.useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver((lista) => setFora(!lista.at(-1).isIntersecting), { threshold: 0.1 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return { ref, reduzido, pausa, setPausa, parado: pausa || fora }
}

function Moldura({ cena, rotulo, pausar, passar, children }) {
  const { ref, reduzido, pausa, setPausa, parado } = cena
  return (
    <div ref={ref} className={`scw-cena${parado ? ' is-parado' : ''}`}>
      <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label={rotulo}>{children}</svg>
      {!reduzido && (
        <button type="button" className="scw-cena__pausa" onClick={() => setPausa(!pausa)} aria-label={pausa ? passar : pausar}>
          <IconeSCW nome={pausa ? 'play' : 'pausa'} cor="currentColor" tamanho={22} contorno />
        </button>
      )}
    </div>
  )
}

export function CenaCasa({ rotulo, pausar = 'Pausar a animação', passar = 'Tocar a animação' }) {
  const cena = useCena()
  return (
    <Moldura cena={cena} rotulo={rotulo} pausar={pausar} passar={passar}>
      <rect width="480" height="320" fill={C.ciano} />
      <path d={forma(424, 58, 30, 9, 3)} fill={C.amarelo} className="cn-sol" />
      {/* fachada */}
      <rect x="92" y="58" width="296" height="212" rx="10" fill={C.creme} />
      <rect x="170" y="66" width="140" height="26" rx="13" fill={C.choco} />
      <text x="240" y="84" textAnchor="middle" className="cn-texto" fill={C.creme}>Sua casa</text>
      <rect x="112" y="128" width="256" height="142" rx="6" fill={C.choco} />
      <line x1="240" y1="128" x2="240" y2="140" stroke={C.bege} strokeWidth="2" strokeLinecap="round" />
      <g className="cn-luz"><circle cx="240" cy="146" r="7" fill={C.amarelo} /></g>
      <rect x="128" y="168" width="76" height="5" rx="2.5" fill={C.bege} opacity=".5" />
      <rect x="138" y="152" width="12" height="16" rx="4" fill={C.magenta} />
      <rect x="156" y="156" width="12" height="12" rx="4" fill={C.bege} />
      <rect x="174" y="150" width="12" height="18" rx="4" fill={C.laranja} />
      <path d={toldo(80, 400, 94, 118, 10)} fill={C.magenta} />
      <clipPath id="cn-toldo"><path d={toldo(80, 400, 94, 118, 10)} /></clipPath>
      <g clipPath="url(#cn-toldo)" fill={C.creme}>
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={100 + i * 40} y="90" width="20" height="40" />)}
      </g>
      {/* confeiteira atrás do balcão */}
      <g className="cn-pessoa">
        <rect x="222" y="176" width="36" height="60" rx="16" fill={C.creme} />
        <rect x="228" y="196" width="24" height="40" rx="6" fill={C.ciano} />
        <circle cx="240" cy="162" r="13" fill="#B9774E" />
        <rect x="229" y="140" width="22" height="12" rx="3" fill="#FFFFFF" />
        <circle cx="233" cy="139" r="7" fill="#FFFFFF" /><circle cx="241" cy="135" r="8" fill="#FFFFFF" /><circle cx="248" cy="139" r="7" fill="#FFFFFF" />
        <rect x="216" y="186" width="11" height="34" rx="5.5" fill={C.creme} transform="rotate(14 222 190)" />
        <g className="cn-braco"><rect x="254" y="186" width="11" height="42" rx="5.5" fill={C.creme} /><circle cx="259.5" cy="228" r="6" fill="#B9774E" /></g>
      </g>
      {/* balcão e o combo: doce maior, salgado e bebida */}
      <rect x="120" y="226" width="240" height="44" fill={C.amarelo} />
      <rect x="112" y="220" width="256" height="10" rx="5" fill={C.choco} />
      <g className="cn-bebida">
        <path d="M166 220 L190 220 L193 194 L163 194 Z" fill={C.creme} />
        <rect x="164" y="203" width="28" height="7" fill={C.ciano} />
        <path className="cn-vapor" d="M172 188 q-5 -8 0 -16 q5 -8 0 -16" stroke={C.creme} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path className="cn-vapor cn-vapor--2" d="M184 188 q-5 -8 0 -16 q5 -8 0 -16" stroke={C.creme} strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <ellipse cx="214" cy="219" rx="18" ry="4" fill={C.creme} />
      <path d="M200 216 Q214 198 228 216 Q214 210 200 216 Z" fill={C.laranja} />
      <g className="cn-doce">
        <path d="M285 220 L315 220 L319 200 L281 200 Z" fill={C.magenta} />
        <circle cx="290" cy="198" r="9" fill={C.creme} /><circle cx="300" cy="192" r="11" fill={C.creme} /><circle cx="310" cy="198" r="9" fill={C.creme} />
        <circle cx="300" cy="179" r="4.5" fill={C.laranja} />
      </g>
      <g className="cn-selo"><path d={forma(344, 160, 20, 9, 2)} fill={C.amarelo} /><path d={ESTRELA} transform="translate(344 160)" fill={C.choco} /></g>
      {/* calçada e cliente chegando */}
      <rect y="270" width="480" height="50" fill={C.choco} />
      <g className="cn-cliente">
        <rect x="414" y="250" width="8" height="22" rx="4" fill={C.choco} />
        <rect x="428" y="250" width="8" height="22" rx="4" fill={C.choco} />
        <rect x="408" y="196" width="34" height="60" rx="15" fill={C.roxo} />
        <circle cx="425" cy="182" r="12" fill="#7A4A2E" />
        <path d="M413 180 a12 12 0 0 1 24 0 Z" fill={C.choco} />
        <rect x="402" y="212" width="9" height="30" rx="4.5" fill={C.roxo} transform="rotate(-25 406 214)" />
      </g>
    </Moldura>
  )
}

export function CenaApoio({ rotulo, pausar = 'Pausar a animação', passar = 'Tocar a animação' }) {
  const cena = useCena()
  const pessoa = (x, pele, roupa, cabelo, item) => (
    <g transform={`translate(${x} 0)`}>
      <g className="cn-passo">
        <rect x="-11" y="244" width="8" height="26" rx="4" fill={C.choco} className="cn-perna" />
        <rect x="3" y="244" width="8" height="26" rx="4" fill={C.choco} className="cn-perna cn-perna--2" />
        <rect x="-17" y="190" width="34" height="60" rx="15" fill={roupa} />
        <circle cx="0" cy="176" r="12" fill={pele} />
        <path d="M-12 174 a12 12 0 0 1 24 0 Z" fill={cabelo} />
        <rect x="12" y="200" width="9" height="28" rx="4.5" fill={roupa} transform="rotate(-30 16 202)" />
        {item}
      </g>
    </g>
  )
  const copo = (<g transform="translate(26 206)"><path d="M-8 0 L8 0 L6 20 L-6 20 Z" fill={C.creme} /><circle cx="0" cy="10" r="4" fill={C.magenta} /></g>)
  const sacola = (<g transform="translate(24 214)"><rect x="-10" y="0" width="20" height="22" rx="3" fill={C.bege} /><path d={ESTRELA} transform="translate(0 11) scale(.55)" fill={C.magenta} /></g>)
  return (
    <Moldura cena={cena} rotulo={rotulo} pausar={pausar} passar={passar}>
      <rect width="480" height="320" fill={C.amarelo} />
      <rect x="18" y="150" width="90" height="120" rx="8" fill={C.creme} opacity=".55" />
      <rect x="118" y="126" width="80" height="144" rx="8" fill={C.bege} opacity=".8" />
      <rect x="208" y="160" width="70" height="110" rx="8" fill={C.creme} opacity=".55" />
      {/* faixa entre dois postes */}
      <rect x="60" y="36" width="8" height="234" rx="4" fill={C.choco} />
      <rect x="412" y="36" width="8" height="234" rx="4" fill={C.choco} />
      <g className="cn-faixa">
        <rect x="74" y="48" width="332" height="78" rx="16" fill={C.magenta} />
        <circle cx="120" cy="87" r="23" fill={C.creme} />
        <path d={ESTRELA} transform="translate(120 87) scale(1.3)" fill={C.magenta} />
        <text x="156" y="97" className="cn-texto cn-texto--g" fill={C.creme}>Sua marca</text>
      </g>
      {/* o celular: a marca no Instagram do festival */}
      <g className="cn-celular">
        <rect x="300" y="146" width="76" height="122" rx="14" fill={C.choco} />
        <rect x="307" y="156" width="62" height="100" rx="6" fill={C.creme} />
        <rect x="313" y="162" width="50" height="50" rx="4" fill={C.magenta} />
        <path d={ESTRELA} transform="translate(338 187) scale(1.4)" fill={C.creme} />
        <rect x="313" y="220" width="40" height="5" rx="2.5" fill={C.bege} />
        <rect x="313" y="230" width="28" height="5" rx="2.5" fill={C.bege} />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${324 + i * 14} 150)`}><path className={`cn-coracao cn-coracao--${i}`} d="M0 4 C-6 -2 -12 4 0 12 C12 4 6 -2 0 4 Z" fill={C.magenta} /></g>
      ))}
      <rect y="270" width="480" height="50" fill={C.choco} />
      <g className="cn-gente">
        {pessoa(0, '#8D5A3B', C.ciano, C.choco, copo)}
        {pessoa(-70, '#E0A877', C.roxo, C.laranja, sacola)}
      </g>
    </Moldura>
  )
}
