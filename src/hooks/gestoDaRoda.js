/*
 * Quantos gestos há numa enxurrada de eventos da roda (useTelas.js). Um gesto = uma seção.
 *
 * Roda de mouse: cada volta vem num evento cheio (wheelDelta múltiplo de 120), sempre com a mesma força, e vale por si.
 * Trackpad e roda lisa: um gesto são dezenas de eventos que crescem e depois morrem devagar (a inércia). Só vale como novo:
 *   - depois de uma pausa de verdade, medida pela hora do evento: com o computador ocupado eles chegam atrasados, todos juntos;
 *   - quando a força volta a crescer por dois eventos seguidos (um só pode ser o navegador somando dois);
 *   - quando a pessoa segue empurrando com a mesma força, sem morrer, por mais de 400 ms.
 */
const PAUSA = 160
const media = (l) => l.reduce((s, e) => s + e.forca, 0) / l.length

export function leitorDeGestos() {
  let eventos = [] // os do último meio segundo
  let sobe = 0
  let sentido = 0
  let desde = 0 // quando começou o gesto que já valeu
  return {
    /* Recebe o evento e diz se ele começa um gesto: 1 (descer), -1 (subir) ou 0. `ocupado`: a página ainda está indo. */
    ler({ hora, delta, roda = false }, ocupado = false) {
      const forca = Math.abs(delta), lado = Math.sign(delta)
      if (!lado) return 0
      const antes = eventos.at(-1)
      const pausa = antes ? hora - antes.hora : Infinity
      if (pausa > PAUSA || lado !== sentido) { eventos = []; sobe = 0; sentido = lado; desde = 0 }
      const recentes = eventos.slice(-4)
      sobe = recentes.length > 2 && forca > 20 && forca > media(recentes) * 1.6 ? sobe + 1 : 0
      eventos.push({ hora, forca })
      eventos = eventos.filter((e) => hora - e.hora < 500)
      if (ocupado) { sobe = 0; if (!desde) desde = hora; return 0 }
      const vale = () => { desde = hora; sobe = 0; eventos = eventos.slice(-1); return lado }
      if (roda && (eventos.length < 2 || Math.abs(forca - antes.forca) < 1)) return vale()
      if (!desde) return eventos.reduce((s, e) => s + e.forca, 0) >= 12 ? vale() : 0
      if (sobe >= 2) return vale()
      const velhos = eventos.filter((e) => hora - e.hora > 280), novos = eventos.filter((e) => hora - e.hora < 140)
      if (hora - desde > 400 && velhos.length > 2 && novos.length > 2 && media(novos) > 8 && media(novos) > media(velhos) * 0.92) return vale()
      return 0
    },
  }
}
