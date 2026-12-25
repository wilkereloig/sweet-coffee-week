import { SCW } from './comum.js'

/* ------------------------------------------------------------------ MENU */
/* Mesmos itens e mesma ordem de hoje (decisão do Wilker, 12/12). */
export const menu = {
  itens: [
    { nome: 'O festival', para: '/' },
    { nome: 'Edições', para: '/edicoes' },
    { nome: 'Curiosidades', para: '/curiosidades' },
    { nome: 'Sweet Awards', para: '/sweet-awards' },
    { nome: 'Quero participar', para: '/participar' },
    { nome: 'Contato', para: '/contato' },
    { nome: 'Guia da Doçura', para: '/guia-da-docura', nota: 'em breve' },
    { nome: 'Painel SCW', para: '/painel/', leitor: 'Painel SCW, área das casas participantes' },
  ],
  abas: [
    { nome: 'Festival', para: '/' }, { nome: 'Edições', para: '/edicoes' }, { nome: 'Awards', para: '/sweet-awards' },
    { nome: 'Participar', para: '/participar' }, { nome: 'Mais', leitor: 'Abrir o menu inteiro' },
  ],
  leitor: {
    principal: 'Navegação principal', abas: 'Navegação rápida', folha: 'Menu de navegação', fechar: 'Fechar menu',
    logo: `${SCW}, início`, atual: 'Você está aqui', pular: 'Ir para o conteúdo',
  },
  legais: [
    { nome: 'Política de Privacidade', para: '/privacidade' }, { nome: 'Política de Cookies', para: '/cookies' },
    { nome: 'Termos de Uso', para: '/termos' }, { nome: 'Uso de imagem', para: '/uso-de-imagem' },
  ],
}
