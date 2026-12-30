/* O balcão da entrada: dois jeitos de escolher, por tipo de casa (oito cenários) ou por ocasião (seis), e a cena que responde.
   Só o motor: quem desenha a escolha é cada versão (a roda no celular, a barra no computador). O jeito fica no endereço
   (`por=ocasiao`): quem volta de uma casa encontra a entrada como deixou. */
import React from 'react'
import { INICIO as T, TIPOS, OCASIOES } from '../../data/conteudo/guiaApp'
import { gravarFiltro, link, semMovimento } from './nucleo'
import { Cena } from './Cena'

export const JEITOS = {
  tipo: { itens: TIPOS, nome: 'hoje', alt: T.cena, nav: T.tipos, filtro: 'tipo', tem: (c) => [c.tipo] },
  ocasiao: { itens: OCASIOES, nome: 'ocasiao', alt: T.cenaOcasiao, nav: T.ocasioes, filtro: 'para', tem: (c) => c.ocasioes },
}
const CORTINA = 760 // ms; o mesmo tempo de gd-cortina em scw-guia.css

/** A imagem parada do outro jeito, já decodificada: a cortina nunca abre sobre um vazio. */
export const chamaFoto = (nome) => {
  const foto = new Image()
  foto.src = `/images/guia/app/${nome}-${window.matchMedia('(min-width: 901px)').matches ? 'pc' : 'cel'}${semMovimento() ? '-fim' : ''}.webp`
  return Promise.race([foto.decode().catch(() => {}), new Promise((r) => { setTimeout(r, 900) })])
}

/** `enquadra` = { pc, cel } fixo do módulo. Devolve o jeito aceso, o item à vista e as cenas prontas para pôr na tela. */
export function useBalcao(endereco, enquadra) {
  const doEndereco = endereco.q.get('por') === 'ocasiao' ? 'ocasiao' : 'tipo'
  const manda = { tipo: React.useRef(null), ocasiao: React.useRef(null) }
  const [vista, setVista] = React.useState({ tipo: { i: 0, claro: false }, ocasiao: { i: 0, claro: true } })
  const [por, setPor] = React.useState(doEndereco) // o jeito marcado na chave
  const [cena, setCena] = React.useState(doEndereco) // o jeito da cena na frente
  const [montadas, setMontadas] = React.useState([doEndereco])
  const [saindo, setSaindo] = React.useState(null)
  const [agora, setAgora] = React.useState('') // o leitor de tela só ouve a troca que a pessoa pediu
  const naFrente = React.useRef(doEndereco)
  const mexeu = React.useRef(false)

  const acende = (jeito, i, claro) => {
    setVista((v) => (v[jeito].i === i && v[jeito].claro === claro ? v : { ...v, [jeito]: { i, claro } }))
    if (mexeu.current && jeito === naFrente.current) { mexeu.current = false; setAgora(JEITOS[jeito].itens[i].id) }
  }
  const troca = React.useCallback((jeito) => {
    if (jeito === naFrente.current) return
    const de = naFrente.current
    naFrente.current = jeito
    setPor(jeito)
    chamaFoto(JEITOS[jeito].nome).then(() => {
      if (naFrente.current !== jeito) return
      setMontadas((m) => (m.includes(jeito) ? m : [...m, jeito]))
      setCena(jeito)
      setSaindo(semMovimento() ? null : de)
    })
  }, [])
  React.useEffect(() => { troca(doEndereco) }, [doEndereco, troca])
  React.useEffect(() => {
    if (!saindo) return undefined
    const k = setTimeout(() => setSaindo(null), CORTINA)
    return () => clearTimeout(k)
  }, [saindo, cena])

  return {
    por, ...JEITOS[por], ...vista[por],
    mandar: (i) => manda[por].current?.(i),
    escolher: (i) => { mexeu.current = true; manda[por].current?.(i) },
    trocar: (j) => { troca(j); gravarFiltro(link('inicio', { por: j === 'tipo' ? '' : j })) },
    aviso: <p className="gd-sr" role="status">{agora}</p>,
    cenas: montadas.map((j) => (
      <div key={j} className={`gd-abre__cena${j === cena ? ` is-frente${saindo ? ` is-${j}` : ''}` : ''}`} hidden={j !== cena && j !== saindo}>
        <Cena nome={JEITOS[j].nome} alt={JEITOS[j].alt} pc={enquadra.pc} cel={enquadra.cel} aoPassar={(i, claro) => acende(j, i, claro)} comando={manda[j]} passar={{ rotulo: T.passar, ao: () => { mexeu.current = true } }} />
      </div>
    )),
  }
}

/** A chave Tipo de casa × Ocasião. */
export const Chave = ({ balcao }) => (
  <div className="gd-por" role="group" aria-label={T.por.rotulo} data-por={balcao.por}>
    {Object.keys(JEITOS).map((j) => <button key={j} type="button" aria-pressed={balcao.por === j} onPointerEnter={() => chamaFoto(JEITOS[j].nome)} onClick={() => balcao.trocar(j)}>{T.por[j]}</button>)}
  </div>
)
