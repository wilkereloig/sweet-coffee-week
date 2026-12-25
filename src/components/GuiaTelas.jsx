import React from 'react'
import '../../docs/manual-marca/scw-forma.js'
import IconeSCW from './IconeSCW'
import { telasDaPagina, irParaTela } from '../hooks/useTelas'

/*
 * GUIA DA NAVEGAÇÃO TELA A TELA (Wilker, 24/12/2026: "um guia de navegação de
 * forma sutil, com uma seta indicando para rolar a página").
 * Na abertura, uma seta embaixo, que some quando a pessoa rola: a forma do selo, viva, e a seta que cai por dentro
 * dela e volta pelo alto (Wilker, 25/12: "melhorar"). No computador,
 * da segunda tela em diante, a régua na lateral: um traço por tela e a seta da
 * próxima. No celular a régua não entra: a margem é do conteúdo.
 */
const nomeDaTela = (el, n) => {
  if (el.classList.contains('scw-footer')) return 'Rodapé'
  const id = el.getAttribute('aria-labelledby')
  const t = (id && document.getElementById(id)) || el.querySelector('h1, h2, h3')
  return (el.getAttribute('aria-label') || t?.textContent || `Tela ${n + 1}`).trim()
}

export default function GuiaTelas({ rota }) {
  const [g, setG] = React.useState({ nomes: [], atual: 0 })
  const telas = React.useRef([])

  React.useEffect(() => {
    let quadro = 0
    const ler = () => {
      quadro = 0
      if (!document.querySelector('main [data-tela]')) { setG((v) => (v.nomes.length ? { nomes: [], atual: 0 } : v)); return }
      telas.current = telasDaPagina()
      const meio = innerHeight / 2
      let atual = 0
      telas.current.forEach((el, n) => { if (el.getBoundingClientRect().top <= meio) atual = n })
      const nomes = telas.current.map(nomeDaTela)
      setG((v) => (v.atual === atual && v.nomes.join('|') === nomes.join('|') ? v : { nomes, atual }))
    }
    const pedir = () => { if (!quadro) quadro = requestAnimationFrame(ler) }
    addEventListener('scroll', pedir, { passive: true })
    const tamanho = new ResizeObserver(pedir)
    tamanho.observe(document.body)
    pedir()
    return () => { cancelAnimationFrame(quadro); removeEventListener('scroll', pedir); tamanho.disconnect() }
  }, [rota])

  const { nomes, atual } = g
  if (nomes.length < 2) return null
  const ultima = atual >= nomes.length - 1
  const ir = (n) => () => irParaTela(telas.current[n])
  /* Na abertura contada pela rolagem, a seta passa um momento por vez antes de ir à próxima tela. */
  const descer = () => irParaTela([...(telas.current[0]?.querySelectorAll('[data-marca]') || [])].find((m) => m.getBoundingClientRect().top > 8) || telas.current[1])
  return (
    <>
      <button type="button" className="scw-guia-seta" data-fora={atual > 0 ? '' : undefined} inert={atual > 0 ? '' : undefined} onClick={descer} aria-label={`Rolar para ${nomes[1]}`}>
        <scw-forma cor="var(--seta-forma)" ondas="13" />
        <span className="scw-guia-seta__cai" aria-hidden="true"><i /><i /></span>
      </button>
      {nomes.length > 2 && (
        <nav className="scw-guia-regua" data-fora={atual === 0 ? '' : undefined} inert={atual === 0 ? '' : undefined} aria-label="Telas desta página">
          <ol>
            {nomes.map((nome, n) => (
              <li key={n}><button type="button" onClick={ir(n)} aria-current={n === atual ? 'true' : undefined} aria-label={nome}><i /></button></li>
            ))}
          </ol>
          <button type="button" className="scw-guia-regua__seta" onClick={ir(atual + 1)} disabled={ultima} aria-label={ultima ? 'Última tela' : `Próxima: ${nomes[atual + 1]}`}>
            <IconeSCW nome="seta-direita" tamanho={18} />
          </button>
        </nav>
      )}
    </>
  )
}
