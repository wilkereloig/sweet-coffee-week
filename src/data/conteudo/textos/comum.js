/* O que os textos das páginas têm em comum (25/12/2026): números, promessas e formatos. Um arquivo por página, ao lado.
   Uma exportação por página, uma chave por seção, na ordem de estrutura.json:
     home · edicoes · awards · curiosidades · participar · casas · marcas ·
     formulario · contato · naoEncontrada · erro · rodape · menu
   Como ler:
     titulo     frase inteira, com ponto. `partes` = a mesma frase em { antes, destaque, depois },
                para o itálico magenta. Use uma ou outra, nunca as duas na tela.
     apoio      a linha embaixo do título
     botao/link { texto, para }: `para` é o caminho do site, ou #âncora na mesma página
     leitor     texto só para leitor de tela (aria-label, alt ou .scw-sr)
     pc / cel   quando a palavra muda entre computador (clique) e celular (toque)
   Número vem de src/data; aqui só se escreve a frase. A fonte de cada fato está em comentário.
   Repositório público: sem preço, sem venda por edição, sem dado de casa que não seja público.
   \u00a0 = espaço que não quebra (nome do festival, número + unidade, última palavra curta). */
import { festivalFacts as F, edicaoCartoon as C } from '../../festivalFacts.js'
import { COMO, ULTIMA_EDICAO } from '../home.js'
import { CARTAS, TESTE, CONVITE } from '../curiosidades.js'
import { REALIZADORA } from '../realizadora.js'

export const br = (n, casas = 0) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
export const SCW = 'Sweet\u00a0&\u00a0Coffee\u00a0Week'
export const INSTAGRAM = 'https://www.instagram.com/sweetcoffeeweek/' // src/config/channels.js
export const EMAIL = 'contato@fabrica2.com.br' // src/config/channels.js, já público no site

/* A Cartoon em números. Casas: lastEdition.marcas (27). Dias: daysPerEdition. O resto: edicaoCartoon. */
export const CASAS_CARTOON = F.lastEdition.marcas
export const PERIODO_CARTOON = 'de 5 a 15 de novembro de\u00a02026' // acervo §17
export const AVALIACOES = br(C.avaliacoes.value) // 6.859
export const PESSOAS = br(C.avaliadores.value) // 4.285
/* A nota do formulário ia de 5 a 10 (src/edicao/cartoon/textos.js, AWARDS.escala). O site diz "de 0 a 10": está errado. */
export const ESCALA = 'numa escala de 5 a\u00a010'
export const ESTIMATIVA = 'estimativa da organização' // festivalFacts › combosSold.fonte e revenue.fonte

/* Os números do festival. `extenso` = com os zeros, como o Wilker pediu em 22/12.
   `ressalva` aparece sempre junto do número, nunca só no pé da página. */
export const NUMEROS = {
  combos: { antes: '+', valor: '200\u00a0mil', extenso: br(F.combosSold.value * 1e3), mede: 'combos vendidos', ressalva: ESTIMATIVA },
  dinheiro: { antes: '+R$\u00a0', valor: '5\u00a0milhões', extenso: br(F.revenue.value * 1e6), mede: 'movimentados nas casas', ressalva: ESTIMATIVA },
  criados: { antes: '', valor: br(F.participations.value), extenso: br(F.participations.value), mede: 'combos diferentes', texto: 'Um por casa, a cada edição.' },
  /* festivalFacts › igViewsPerfil: posts e stories do perfil oficial, de outubro de 2024 a 16/11/2026. */
  instagram: { antes: '+', valor: '42\u00a0milhões', extenso: br(F.igViewsPerfil.value * 1e6), mede: 'de visualizações no Instagram do festival', texto: 'Posts e stories, de outubro de 2024 a novembro de 2026.' },
}

/* A mesma promessa na página, no formulário e na confirmação (cas-106). ⚠️ O Wilker confirma que é esta. */
export const PROMESSA = 'A equipe vai analisar as informações e entrar em contato para apresentar os próximos passos.'
export const SEM_VAGA = 'Registrar não garante vaga.' // faqCentral › pre-cadastro-garante-participacao

