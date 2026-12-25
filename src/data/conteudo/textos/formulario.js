import { br, SCW, PROMESSA, SEM_VAGA } from './comum.js'

/* ---------------------------------------------- FORMULÁRIO DA CASA */
/* Campos, ordem, opções e destino iguais aos da página antiga (lib/registroDaCasa.js).
   As opções de tipo vão para o banco com o texto exato: não mudam. */
export const formulario = {
  campos: {
    titulo: 'Registre o interesse da sua\u00a0casa.',
    apoio: `São sete perguntas. ${PROMESSA}`,
    blocos: ['Você', 'A sua casa'],
    itens: {
      nome: { rotulo: 'Seu nome', erro: 'Precisamos do seu nome.' },
      whatsapp: { rotulo: 'WhatsApp', dica: 'É por aqui que a equipe vai falar com você.', erro: 'Informe um número com DDD.' },
      email: { rotulo: 'E-mail', exemplo: 'nome@suaempresa.com.br', erro: 'Confira o e-mail. Falta alguma coisa nele.' },
      casa: { rotulo: 'Nome da casa', exemplo: 'Como está na fachada', erro: 'Informe o nome da casa.' },
      tipo: { rotulo: 'Tipo de casa', vazio: 'Escolha', erro: 'Escolha o tipo.' },
      outro: { rotulo: 'Então conta: o que é o seu negócio?', erro: 'Conte em poucas palavras o que é o seu negócio.' },
      instagram: { rotulo: 'Instagram da casa', exemplo: '@suacasa', erro: 'Informe o Instagram da casa.' },
      cidade: { rotulo: 'Cidade', dica: 'Mais de uma unidade? Separe por vírgula.', erro: 'Informe a cidade.' },
    },
    aviso: SEM_VAGA, // ao lado do botão
    privacidade: { texto: `Suas respostas vão para a equipe do ${SCW} e servem para analisar o seu interesse e falar com você.`, link: { texto: 'Política de Privacidade', para: '/privacidade' } },
    botao: { texto: 'Enviar', enviando: 'Enviando…' },
    erro: { titulo: 'O envio não passou.', texto: 'As suas respostas continuam aqui. Tente de novo ou copie tudo e mande para a organização.', botao: { texto: 'Copiar respostas' }, copiado: 'Respostas copiadas.' },
    semCodigo: { titulo: 'A verificação de segurança não terminou.', texto: 'Espere alguns segundos e envie de novo. Se continuar, a sua rede pode estar bloqueando a verificação: copie as respostas e mande para a organização.' },
    leitor: { resumoErros: (n) => (n === 1 ? 'Falta 1 resposta.' : `Faltam ${n} respostas.`) },
  },
  enviado: {
    titulo: 'Seu recado\u00a0chegou.',
    texto: (nome) => `Obrigado${nome ? `, ${nome}` : ''}. ${PROMESSA} ${SEM_VAGA}`,
    botao: { texto: 'Ver as edições', para: '/edicoes' },
    leitor: 'Desenho de um bilhete que chega ao balcão.', // cena `bilhete`, a mesma nos três formulários
  },
  indicar: {
    titulo: 'Conhece uma casa que combina com o\u00a0festival?',
    botao: { texto: 'Mandar no WhatsApp' },
    copiar: { texto: 'Copiar link', copiado: 'Link copiado.' },
    /* O link entra no fim, posto pelo código. */
    mensagem: 'Lembrei da sua casa. O Sweet & Coffee Week recebe o interesse de quem quer entrar nas próximas edições. São sete perguntas:',
  },
}
