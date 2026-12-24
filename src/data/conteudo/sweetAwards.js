/*
 * SWEET AWARDS (`/sweet-awards`, roxo) — texto da página, que mostra só os
 * resultados de cada edição (Wilker, 22/12/2026).
 *
 * Só texto. Pódios, categorias e nomes vêm de awardsData.js; os números da
 * Cartoon, de festivalFacts.js. PODIOS e numero() também servem à página de
 * cada edição. (src/data/conteudo/sweet-awards.js é o texto de uma versão
 * anterior, mantido enquanto os testes dela existirem.)
 */
import { edicaoCartoon as C } from '../festivalFacts.js'

const ICONES = { avaliacoes: 'estrela', avaliadores: 'pessoas' }
/* A nota média vira medidor de 0 a 10 (Wilker 15/12: número com gráfico). */
const GRAFICOS = { notaMedia: { tipo: 'medidor', valor: C.notaMedia.value, max: 10, legenda: `${C.notas10.value}% das notas foram 10.` } }
export const numero = (chave) => ({ chave, ...C[chave], valor: C[chave].value, icone: ICONES[chave], grafico: GRAFICOS[chave] })

export const ABRE = { antes: 'Quem venceu', destaque: 'em cada edição', depois: '.' }

export const ESTANTE = { rotulo: 'Escolher a edição premiada', fechar: 'Fechar' }

export const PODIOS = {
  trilhas: { juri_tecnico: 'Júri Técnico', sweet_lovers: 'Sweet Lovers' },
  /* Categorias que a Cartoon não teve (as outras: conteudo/home.js). */
  categorias: {
    'Melhor Sabor': ['Sabor', 'coracao'], 'Delivery/Takeaway': ['Delivery', 'trajeto'],
    'Melhor Delivery': ['Delivery', 'trajeto'], 'Melhor Take Away': ['Take away', 'compra'],
  },
  juri: 'Escolher o júri',
  categoriaAntes: 'Categoria anterior',
  categoriaDepois: 'Próxima categoria',
  categoriasDe: (tema) => `Categorias da edição ${tema}`,
  nota: 'Empate divide a mesma colocação.',
  ilustrativas: 'As imagens da Cartoon são ilustrativas.',
  mencao: (categoria) => `Menção honrosa em ${categoria}:`,
  mencaoCurto: 'Menção honrosa',
  mencaoTitulo: (categoria) => `Menção honrosa: ${categoria}`,
  outra: 'Escolher outra edição',
  historia: (tema) => `Ver a história da ${tema}`,
}

/* Prêmio da Cartoon. Nomes e desenhos: conteudo/home.js (ULTIMA_EDICAO.lovers). */
export const LOVERS = {
  titulo: 'Super Sweet Lovers',
  texto: 'Quem mais visitou as casas na Caça aos Carimbos.',
}
