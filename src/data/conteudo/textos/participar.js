import { SCW } from './comum.js'

/* ------------------------------------------------------ QUERO PARTICIPAR */
export const participar = {
  mesa: {
    titulo: 'Tem lugar à\u00a0mesa.',
    partes: { antes: 'Tem lugar ', destaque: 'à\u00a0mesa', depois: '.' },
    apoio: 'Sente do lado que é o\u00a0seu.',
    portas: [
      { id: 'casas', titulo: 'Tenho uma casa', texto: 'Cafeteria, doceria, restaurante. Você cria o combo, a cidade vem provar.', para: '/participar/casas' },
      { id: 'marcas', titulo: 'Quero patrocinar', texto: 'A sua marca junto de quem saiu de casa para provar.', para: '/participar/marcas' },
    ],
    /* faqCentral › preciso-comprar-ingresso e como-funciona-o-festival. */
    publico: 'Veio para provar? Não tem ingresso nem inscrição. É só ir às casas quando o festival acontece.',
    painel: { texto: 'Sua casa já participou?', link: { texto: 'Abrir o Painel SCW', para: '/painel/' } },
    leitor: 'Desenho de três adultos que brindam à mesa, à noite, com doce, salgado e bebida. A quarta xícara desliza até quem olha.', // cena B, motion/hero
  },
}
