/* PÁGINA NÃO ENCONTRADA (qualquer endereço que não existe). A cena `bandeja` ocupa a tela inteira;
   a fala e as três saídas ficam no lado livre do desenho (no celular, embaixo). Uma tela só. */
import React from 'react'
import { Estado } from '../../components/pecas'
import { naoEncontrada as T } from '../../data/conteudo/textos/nao-encontrada.js'
import '../../styles/paginas/nao-encontrada.css'

const [FESTIVAL, EDICOES, DUVIDA] = T.botoes

export default function NaoEncontrada() {
  /* O título da aba vem de lib/pageMeta.js. */
  React.useEffect(() => {
    const tag = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
    document.head.append(tag)
    return () => tag.remove()
  }, [])
  return (
    <div className="scw-pg pp-nao-encontrada" data-leitura="" data-mo-fora>
      <section className="pp-tela" data-tela="" data-fundo="choco" aria-labelledby="ne-titulo">
        <Estado
          id="ne-titulo" nivel={1} cena="bandeja" cenaTitulo={T.leitor} titulo={T.titulo} frase={T.apoio}
          acoes={[{ rotulo: FESTIVAL.texto, href: FESTIVAL.para, icone: 'casa' }, { rotulo: EDICOES.texto, href: EDICOES.para, icone: 'laco', destino: 'edicoes' }]}
          link={{ rotulo: DUVIDA.texto, href: DUVIDA.para }}
        />
      </section>
    </div>
  )
}
