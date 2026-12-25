import React from 'react'

/* Índice da palavra que está sendo dita, lido do vídeo a cada quadro (-1 = nenhuma ainda).
   `texto` = [[segundo, 'palavra'], …], de conteudo/depoimentosFala.js. */
export function useFalaAoVivo(videoRef, texto, ativo) {
  const [dita, setDita] = React.useState(-1)
  React.useEffect(() => {
    const v = videoRef.current
    if (!ativo || !v || !texto) return undefined
    let raf = 0
    const passo = () => {
      const t = v.currentTime
      let i = -1
      while (i + 1 < texto.length && texto[i + 1][0] <= t + 0.05) i += 1
      setDita(i)
      raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [videoRef, texto, ativo])
  return dita
}
