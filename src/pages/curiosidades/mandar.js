import React from 'react'

const enderecoDe = (rota) => location.origin + rota
/* Compartilhar pelo aparelho; sem isso, copia texto e link. Devolve 'copiado' quando copiou. */
async function mandar(texto, rota) {
  const url = enderecoDe(rota)
  if (navigator.share) {
    try { await navigator.share({ title: 'Sweet & Coffee Week', text: texto, url }); return 'mandado' } catch (e) { if (e.name === 'AbortError') return null }
  }
  const tudo = `${texto} ${url}`
  try { await navigator.clipboard.writeText(tudo) } catch {
    const t = Object.assign(document.createElement('textarea'), { value: tudo })
    t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); document.execCommand('copy'); t.remove()
  }
  return 'copiado'
}
export function useMandar() {
  const [copiou, setCopiou] = React.useState(false)
  React.useEffect(() => { if (!copiou) return undefined; const t = setTimeout(() => setCopiou(false), 6000); return () => clearTimeout(t) }, [copiou])
  return [copiou, async (texto, rota) => { setCopiou(false); if (await mandar(texto, rota) === 'copiado') setCopiou(true) }]
}
