import React from 'react'
import IconeSCW from './IconeSCW'
import { telasDaPagina, irParaTela } from '../hooks/useTelas'
import { coresDoItem, fundoEm } from './casca/corDoMenu'

/*
 * GUIA DA NAVEGAÇÃO TELA A TELA (Wilker, 24/12/2026: "um guia de navegação de
 * forma sutil, com uma seta indicando para rolar a página").
 * Na abertura, uma seta embaixo, que some quando a pessoa rola: só o ícone, sem forma nem caixa, alinhado à esquerda
 * com os botões da página, na cor que contrasta com o que está atrás (Wilker, 25/12). Cai e volta pelo alto. No computador,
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
  const seta = React.useRef(null)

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
  /* Fica embaixo do primeiro botão da abertura; sem botão por perto, na margem. A cor sai do fundo que está atrás dela, como a do menu; a cena da abertura termina de chegar em até 2 s. */
  React.useEffect(() => {
    if (atual > 0) return undefined
    const pinta = () => {
      const botao = [...(telas.current[0]?.querySelectorAll('.scw-bt') || [])].map((b) => b.getBoundingClientRect()).find((b) => b.width && b.bottom > innerHeight * 0.6 && b.bottom < innerHeight)
      seta.current?.style.setProperty('--seta-x', botao ? `${Math.round(botao.left)}px` : 'var(--scw-trilho)')
      const r = seta.current?.getBoundingClientRect()
      if (r?.width) seta.current.style.setProperty('--seta-auto', coresDoItem(fundoEm(r.x + 12, r.y + r.height / 2), '#FDBB1A').tinta)
    }
    pinta()
    const vezes = [400, 1200, 2400].map((t) => setTimeout(pinta, t))
    addEventListener('resize', pinta)
    return () => { vezes.forEach(clearTimeout); removeEventListener('resize', pinta) }
  }, [atual, nomes.length, rota])
  if (nomes.length < 2) return null
  const ultima = atual >= nomes.length - 1
  const ir = (n) => () => irParaTela(telas.current[n])
  /* Na abertura contada pela rolagem, a seta passa um momento por vez antes de ir à próxima tela. */
  const descer = () => irParaTela([...(telas.current[0]?.querySelectorAll('[data-marca]') || [])].find((m) => m.getBoundingClientRect().top > 8) || telas.current[1])
  return (
    <>
      <button ref={seta} type="button" className="scw-guia-seta" data-fora={atual > 0 ? '' : undefined} inert={atual > 0 ? '' : undefined} onClick={descer} aria-label={`Rolar para ${nomes[1]}`}>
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
