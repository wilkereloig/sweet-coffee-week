import { SCW, INSTAGRAM, EMAIL } from './comum.js'
import { REALIZADORA } from '../realizadora.js'

/* --------------------------------------------------------------- RODAPÉ */
export const rodape = {
  titulo: `Quando tem ${SCW}, Natal vira a cidade mais doce do\u00a0Brasil.`, // frase da casa, Wilker 23/12
  linhasPc: [`Quando tem ${SCW},`, 'Natal vira a cidade', 'mais doce do Brasil.'], // mar-125: três linhas no computador
  portas: menu.itens.slice(0, 7),
  servico: [
    { texto: 'Quero patrocinar', para: '/participar/marcas' },
    { texto: 'Para a imprensa', para: '/contato?assunto=imprensa' },
    { texto: 'Instagram', para: INSTAGRAM, leitor: 'Instagram do festival, abre em outra aba' },
    { texto: EMAIL, para: `mailto:${EMAIL}` },
  ],
  assinatura: { texto: 'Desde 2016, em Natal. Realização: ', link: { texto: 'F2 Experience', para: REALIZADORA.link.href } },
  legais: [...menu.legais, { nome: 'Preferências de cookies', acao: 'cookies' }],
  leitor: { portas: 'Páginas do site', legais: 'Informações legais', atual: 'Você está aqui' },
}
