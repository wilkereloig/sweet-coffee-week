import React from 'react'

export function useMidia(consulta) {
  const [sim, setSim] = React.useState(() => window.matchMedia(consulta).matches)
  React.useEffect(() => {
    const m = window.matchMedia(consulta)
    const f = () => setSim(m.matches)
    f()
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [consulta])
  return sim
}

/* No celular a edição vira faixa, abas e conteúdo, um embaixo do outro. */
export const useCelular = () => useMidia('(max-width: 900px)')
/* Onde a aba "A edição" não cabe inteira, ela vira páginas com controle. */
export const useEmPaginas = () => useMidia('(max-width: 1180px), (max-height: 780px)')
