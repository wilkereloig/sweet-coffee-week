import React from 'react'
import { CardGaleria } from '../../../components/blocos/CardGaleria'
import { TrilhoFotos } from '../../../components/blocos/TrilhoFotos'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Seta } from '../../../components/Seta'
import { TEXTOS } from '../../../data/conteudo/edicoes'
import { SetaVolta, Xis } from '../icones'
import { useCelular } from '../useCelular'
import { instagramDaMarca, logoDaMarca } from '../../../data/imageLibrary'

/*
 * GALERIA DA EDIÇÃO — um combo de cada marca participante (`porMarca`), com nome,
 * logo e @; nas edições em que o acervo não liga foto e marca (2016, 2017.1,
 * 2018.2), os 11–12 registros da edição, sem nome.
 *
 * As fotos passam sozinhas, com pausa e setas (Wilker, 24/12/2026): no celular, num
 * CardGaleria; no computador, no TrilhoFotos, na altura da tela. As setas do teclado
 * trocam a foto apenas com o foco DENTRO da galeria — a página não captura teclas.
 *
 * Tocar na foto abre um <dialog> nativo de tela cheia, com a foto inteira: Esc fecha,
 * Tab fica dentro, ←/→ trocam a foto, e o foco volta para a foto ao fechar.
 */
const pad2 = (n) => String(n).padStart(2, '0')

/* Edição com fotos em pé e deitadas: a que não combina com o palco entra inteira,
   em vez de perder o doce ou a bebida no corte. */
function inteiraSePreciso(e) {
  const f = e.target
  const palco = f.clientWidth / f.clientHeight
  const foto = f.naturalWidth / f.naturalHeight
  f.toggleAttribute('data-inteira', Math.min(palco / foto, foto / palco) < 0.68)
}

export function GaleriaEdicao({ fotos, porMarca = false, marcas = null, code, tema, ano, ilustrativa = false, emPe = false }) {
  const celular = useCelular()
  const [i, setI] = React.useState(0)
  const [aberta, setAberta] = React.useState(false)   // a foto inteira só baixa ao ampliar
  const dialogo = React.useRef(null)
  const fechar = React.useRef(null)
  const palco = React.useRef(null)
  const n = fotos.length

  const ir = (k) => setI(((k % n) + n) % n)

  if (!n) {
    return (
      <section className="edx-gal edx-gal--vazia" aria-label={TEXTOS.galeria}>
        <span className="edx-reserva">{TEXTOS.galeriaPendente}</span>
      </section>
    )
  }

  const foto = fotos[i]
  const legenda = porMarca ? foto.marca : `Foto ${i + 1} de ${n} · ${tema}, ${ano}`
  const titulo = porMarca ? TEXTOS.galeriaCombos : TEXTOS.galeria

  const nota = [porMarca ? TEXTOS.notaCombos(n, marcas) : TEXTOS.notaFotos, ilustrativa && TEXTOS.notaIlustrativa].filter(Boolean).join(' ')
  const ampliar = () => {
    const d = dialogo.current
    if (!d || d.open) return
    d.showModal()
    setAberta(true)
    if (fechar.current) fechar.current.focus()
  }

  const abrir = (k) => { palco.current = document.activeElement; setI(k); ampliar() }
  const itens = fotos.map((f) => (porMarca ? { ...f, nome: f.marca, logo: logoDaMarca(f.marca), ig: instagramDaMarca(f.marca) } : f))

  // Dentro do diálogo: setas trocam a foto; Tab não escapa.
  const noDialogo = (ev) => {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return
    if (ev.key === 'ArrowRight') { ev.preventDefault(); ir(i + 1); return }
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); ir(i - 1); return }
    if (ev.key !== 'Tab') return
    const itens = [...dialogo.current.querySelectorAll('button')]
    const primeiro = itens[0]
    const ultimo = itens[itens.length - 1]
    if (ev.shiftKey && document.activeElement === primeiro) { ev.preventDefault(); ultimo.focus() }
    else if (!ev.shiftKey && document.activeElement === ultimo) { ev.preventDefault(); primeiro.focus() }
  }

  return (
    <section onLoadCapture={inteiraSePreciso} className="edx-gal" aria-labelledby={`gal-${code}`}>
      <h3 id={`gal-${code}`} className={celular ? 'scw-h2' : 'scw-sr'}>{titulo}</h3>

      {celular ? <CardGaleria nome={`${titulo} ${tema}`} deitada={!emPe} aoAbrir={abrir} itens={itens} />
        : <TrilhoFotos nome={`${titulo} ${tema}`} emPe={emPe} nota={nota} aoAbrir={abrir} itens={itens} />}
      {celular && nota && <p className="edx-gal__nota">{nota}</p>}

      <dialog
        ref={dialogo}
        className="edx-ampliada"
        aria-label={`${titulo} ${tema}, ampliada`}
        onKeyDown={noDialogo}
        onClose={() => { setAberta(false); if (palco.current) palco.current.focus() }}
      >
        <div className="edx-ampliada__topo">
          <span className="edx-ampliada__contador">{pad2(i + 1)} / {pad2(n)}</span>
          <button type="button" className="edx-ampliada__fechar" ref={fechar} aria-label="Fechar foto ampliada" onClick={() => dialogo.current.close()}>
            <Xis size={20} />
          </button>
        </div>
        <figure className="edx-ampliada__palco">
          {aberta && <FotoAcervo key={foto.src} foto={foto} papel="cheia" className="edx-ampliada__foto" prioridade />}
          <figcaption className="edx-ampliada__legenda">{legenda}</figcaption>
        </figure>
        <div className="edx-ampliada__controles">
          <button type="button" className="edx-gal__seta edx-gal__seta--clara" aria-label="Foto anterior" onClick={() => ir(i - 1)}>
            <SetaVolta size={20} />
          </button>
          <button type="button" className="edx-gal__seta edx-gal__seta--clara" aria-label="Próxima foto" onClick={() => ir(i + 1)}>
            <Seta size={20} />
          </button>
        </div>
      </dialog>
    </section>
  )
}
