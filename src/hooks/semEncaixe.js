/*
 * Solta o encaixe da rolagem (scroll-snap, scw-telas.css) até a página parar.
 * Chamar antes de rolar por código ou de mudar a altura da página: com o encaixe
 * ligado o navegador cancela a rolagem ou segue a marca antiga para outro lugar.
 * Ao parar, religa e encaixa na parada mais perto; deslizar o dedo religa na hora.
 * `ateDeslizar`: quem preenche um formulário não vê a página pular ao sair do campo;
 * só o próximo deslizar religa.
 */
let vigia = 0
const religar = () => {
  clearInterval(vigia)
  vigia = 0
  removeEventListener('touchmove', religar)
  delete document.documentElement.dataset.semEncaixe
}

export function semEncaixe({ ateDeslizar = false } = {}) {
  if (typeof document === 'undefined') return
  clearInterval(vigia)
  document.documentElement.dataset.semEncaixe = ''
  addEventListener('touchmove', religar, { passive: true })
  if (ateDeslizar) return
  let y = scrollY
  let parada = 0
  vigia = setInterval(() => {
    parada = scrollY === y ? parada + 1 : 0
    y = scrollY
    if (parada >= 4) religar()
  }, 60)
}
