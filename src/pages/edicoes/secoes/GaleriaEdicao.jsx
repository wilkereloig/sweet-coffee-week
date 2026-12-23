import React from 'react'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { Seta } from '../../../components/Seta'
import { TEXTOS } from '../../../data/conteudo/edicoes'
import { SetaVolta, Xis } from '../icones'
import { teclaDaGaleria } from '../teclado'
import { instagramDaMarca } from '../../../data/imageLibrary'

/*
 * GALERIA DA EDIÇÃO — um combo de cada marca participante (`porMarca`), com o
 * nome da marca; nas edições em que o acervo não liga foto e marca (2016,
 * 2017.1, 2018.2), os 11–12 registros da edição, sem nome.
 *
 * Computador: a foto grande num visor 5:4, quadrado nas edições de foto em pé (`cover`, com o ponto focal) e,
 * ao lado, os controles, o nome da marca e o mural com todas as fotos. O mural
 * termina na mesma linha da foto grande, com 11 ou com 34 fotos (`linhasDoMural`).
 * Celular: as fotos passam com o dedo, a seguinte aparecendo na borda; é a
 * rolagem nativa da faixa, sem capturar gesto.
 *
 * Só anda por escolha: sem autoplay. As setas do teclado trocam a foto apenas
 * com o foco DENTRO da galeria (`data-teclas-proprias`) — a página não captura
 * teclas nem gestos. A troca é sempre em transição: a foto anterior fica
 * embaixo até a nova carregar.
 *
 * Ampliar abre um <dialog> nativo de tela cheia, com a foto inteira: Esc fecha,
 * Tab fica dentro, ←/→ trocam a foto, e o foco volta para a foto ao fechar.
 */
const pad2 = (n) => String(n).padStart(2, '0')
const CELULAR = '(max-width: 900px)'

function useCelular() {
  const [sim, setSim] = React.useState(() => window.matchMedia(CELULAR).matches)
  React.useEffect(() => {
    const m = window.matchMedia(CELULAR)
    const f = () => setSim(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return sim
}

/* As fotos divididas em linhas quase iguais, sem buraco na última: 22 fotos em 5
   linhas viram 5, 5, 4, 4, 4. Devolve, para cada foto, quantas há na linha dela. */
function linhasDoMural(n, largura, altura) {
  const linhas = Math.min(n, Math.max(1, Math.round(Math.sqrt((n * altura) / largura))))
  const base = Math.floor(n / linhas)
  const maiores = n % linhas
  const porFoto = []
  for (let l = 0; l < linhas; l++) {
    const k = base + (l < maiores ? 1 : 0)
    for (let c = 0; c < k; c++) porFoto.push(k)
  }
  return { linhas, porFoto }
}

function Marca({ nome }) {
  const ig = instagramDaMarca(nome)
  return (
    <>
      <span className="edx-gal__marca">{nome}</span>
      {ig && <a className="scw-ig" href={ig.href} target="_blank" rel="noopener noreferrer">{ig.arroba}</a>}
    </>
  )
}

export function GaleriaEdicao({ fotos, porMarca = false, marcas = null, code, tema, ano, ilustrativa = false, emPe = false }) {
  const celular = useCelular()
  const [i, setI] = React.useState(0)
  const [antes, setAntes] = React.useState(null)      // a foto que fica embaixo enquanto a nova entra
  const [prontas, setProntas] = React.useState(() => new Set())
  const [mexeu, setMexeu] = React.useState(false)     // 17 galerias na página: a primeira foto espera chegar perto
  const [aberta, setAberta] = React.useState(false)   // a foto inteira só baixa ao ampliar
  const [caixa, setCaixa] = React.useState([560, 480])
  const dialogo = React.useRef(null)
  const fechar = React.useRef(null)
  const palco = React.useRef(null)
  const mural = React.useRef(null)
  const faixa = React.useRef(null)
  const n = fotos.length

  const mostrar = React.useCallback((k) => {
    if (k === i) return
    setMexeu(true)
    setAntes(i)
    setI(k)
  }, [i])

  const rolarFaixa = (k, suave = true) => {
    const f = faixa.current
    const alvo = f && f.children[k]
    if (!alvo) return
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    f.scrollTo({ left: alvo.offsetLeft - f.children[0].offsetLeft, behavior: suave && !calmo ? 'smooth' : 'auto' })
  }

  const ir = (k) => {
    const alvo = ((k % n) + n) % n
    mostrar(alvo)
    // Com a foto inteira aberta a faixa está coberta: vai direto.
    if (celular) rolarFaixa(alvo, !aberta)
  }

  // Celular: a foto que parou no começo da faixa é a atual. Espera a rolagem
  // assentar, para a seta não passar pelo meio do caminho.
  const espera = React.useRef(0)
  const aoRolar = () => {
    clearTimeout(espera.current)
    espera.current = setTimeout(() => {
      const f = faixa.current
      if (!f || !f.children.length) return
      const inicio = f.children[0].offsetLeft
      const fim = f.scrollLeft >= f.scrollWidth - f.clientWidth - 4
      let perto = 0
      for (let k = 1; k < f.children.length; k++) {
        const d = (c) => Math.abs(f.children[c].offsetLeft - inicio - f.scrollLeft)
        if (d(k) < d(perto)) perto = k
      }
      mostrar(fim ? n - 1 : perto)
    }, 110)
  }
  React.useEffect(() => () => clearTimeout(espera.current), [])

  // O mural mede o espaço que sobra ao lado da foto e se divide para enchê-lo.
  React.useLayoutEffect(() => {
    const m = mural.current
    if (!m) return undefined
    const medir = () => { if (m.clientWidth && m.clientHeight) setCaixa([m.clientWidth, m.clientHeight]) }
    medir()
    const o = new ResizeObserver(medir)
    o.observe(m)
    return () => o.disconnect()
  }, [celular])

  if (!n) {
    return (
      <section className="edx-gal edx-gal--vazia" aria-label={TEXTOS.galeria}>
        <div className="edx-gal__visor"><span className="edx-reserva">{TEXTOS.galeriaPendente}</span></div>
      </section>
    )
  }

  const foto = fotos[i]
  const legenda = porMarca ? foto.marca : `Registro ${foto.indice} de ${n} · ${tema}, ${ano}`
  const titulo = porMarca ? TEXTOS.galeriaCombos : TEXTOS.galeria
  const nomeDa = (f, k) => (porMarca ? `Combo da ${f.marca}` : `Foto ${k + 1} de ${n}`)

  const nota = [porMarca ? TEXTOS.notaCombos(n, marcas) : TEXTOS.notaFotos, ilustrativa && TEXTOS.notaIlustrativa].filter(Boolean).join(' ')
  const { linhas, porFoto } = linhasDoMural(n, ...caixa)
  const marcarPronta = (src) => setProntas((p) => (p.has(src) ? p : new Set(p).add(src)))
  const camadas = [i, antes].filter((k, c, todas) => k != null && todas.indexOf(k) === c)

  const aoTeclar = (ev) => {
    const acao = teclaDaGaleria(ev)
    if (!acao) return
    ev.preventDefault()
    if (acao === 'proxima') ir(i + 1)
    else if (acao === 'anterior') ir(i - 1)
    else if (acao === 'primeira') ir(0)
    else ir(n - 1)
  }

  const ampliar = () => {
    const d = dialogo.current
    if (!d || d.open) return
    d.showModal()
    setAberta(true)
    if (fechar.current) fechar.current.focus()
  }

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
    <section className={`edx-gal${emPe ? '' : ' is-deitada'}`} aria-labelledby={`gal-${code}`}>
      <div className="edx-gal__cabeca">
        <h3 id={`gal-${code}`} className="edx-gal__titulo">{titulo}</h3>
        {nota && <p className="edx-gal__nota">{nota}</p>}
      </div>

      <div
        className="edx-gal__corpo"
        data-galeria=""
        data-teclas-proprias=""
        role="group"
        aria-roledescription="galeria"
        aria-label={`${titulo} ${tema}`}
        onKeyDown={aoTeclar}
      >
        {celular ? (
          <ul className="edx-gal__faixa" ref={faixa} onScroll={aoRolar}>
            {fotos.map((f, k) => (
              <li key={f.src} data-atual={k === i ? '' : undefined}>
                <button type="button" className="edx-gal__visor" ref={k === i ? palco : undefined} onClick={() => { mostrar(k); ampliar() }} aria-label={`Ampliar: ${nomeDa(f, k)}`}>
                  <FotoAcervo foto={f} papel="palco" className="edx-gal__foto is-atual is-pronta" />
                </button>
                {porMarca && <div className="edx-gal__nome"><Marca nome={f.marca} /></div>}
              </li>
            ))}
          </ul>
        ) : (
          <button type="button" className="edx-gal__visor" ref={palco} data-atual="" onClick={ampliar} aria-label={`Ampliar: ${nomeDa(foto, i)}`}>
            {camadas.map((k) => (
              <FotoAcervo
                key={fotos[k].src}
                foto={fotos[k]}
                papel="palco"
                prioridade={mexeu}
                alt={k === i ? undefined : ''}
                aoCarregar={() => marcarPronta(fotos[k].src)}
                className={`edx-gal__foto${k === i ? ' is-atual' : ''}${prontas.has(fotos[k].src) ? ' is-pronta' : ''}`}
              />
            ))}
          </button>
        )}

        <div className="edx-gal__lado">
          <div className="edx-gal__controles">
            <button type="button" className="edx-gal__seta" aria-label="Foto anterior" onClick={() => ir(i - 1)}>
              <SetaVolta size={18} />
            </button>
            <span className="edx-gal__contador" aria-hidden="true">{pad2(i + 1)}<span> / {pad2(n)}</span></span>
            <button type="button" className="edx-gal__seta" aria-label="Próxima foto" onClick={() => ir(i + 1)}>
              <Seta size={18} />
            </button>
            <button type="button" className="edx-gal__ampliar" onClick={ampliar}>{TEXTOS.verInteira}</button>
          </div>
          <p className="edx-sr" aria-live="polite" aria-atomic="true">{porMarca ? `${foto.marca}, foto ${i + 1} de ${n}` : `Foto ${i + 1} de ${n}`}</p>

          {porMarca && !celular && <div className="edx-gal__nome" key={foto.src}><Marca nome={foto.marca} /></div>}
          {!celular && (
            <div className="edx-gal__mural" ref={mural}>
              <ul style={{ '--linhas': linhas }}>
                {fotos.map((f, k) => (
                  <li key={f.src} style={{ '--na-linha': porFoto[k] }}>
                    <button
                      type="button"
                      className="edx-gal__mini"
                      aria-label={nomeDa(f, k)}
                      aria-current={k === i ? 'true' : undefined}
                      onClick={() => ir(k)}
                    >
                      <FotoAcervo foto={f} papel="miniatura" alt="" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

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
