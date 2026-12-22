/* A pergunta que a pessoa tocou na Home: a página Contato abre já nela. Vale só
   para a navegação seguinte, em memória; nada fica gravado. */
let pedida = null
export const pedirDuvida = (id) => { pedida = id }
export const duvidaPedida = () => pedida
export const esquecerDuvida = () => { pedida = null }
