/*
 * GUIA DA DOÇURA (`/guia-da-docura/*`). Produto separado da edição (Wilker, 10/12/2026):
 * recomendação de qualidade; a casa só entra provada e aprovada; sem ranking nem níveis.
 *  - SEM casas (o que está no ar): EmBreve.jsx, uma página do site, com cabeçalho e rodapé.
 *  - DEMONSTRAÇÃO (`?demo`; nenhum link leva até ela): AppGuia.jsx, o Guia pronto como
 *    aplicativo, com casas FICTÍCIAS (src/data/guiaDemo.js). Só baixa quando é aberto.
 */
import React from 'react'
import { useDados } from './nucleo'
import EmBreve from './EmBreve'

const AppGuia = React.lazy(() => import('./AppGuia'))

export function GuiaPage({ navigate }) {
  const dados = useDados()
  if (dados && !dados.casas.length) return <EmBreve navigate={navigate} />
  return <React.Suspense fallback={null}>{dados && <AppGuia dados={dados} navigate={navigate} />}</React.Suspense>
}

export default GuiaPage
