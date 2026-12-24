import React from 'react'

/* `true` enquanto a media query vale. Para o que o CSS não resolve sozinho, como
   uma seção que é uma tela no computador e duas no celular. */
export function useMidia(consulta) {
  const [vale, setVale] = React.useState(() => matchMedia(consulta).matches)
  React.useEffect(() => {
    const m = matchMedia(consulta)
    const ler = () => setVale(m.matches)
    ler()
    m.addEventListener('change', ler)
    return () => m.removeEventListener('change', ler)
  }, [consulta])
  return vale
}
