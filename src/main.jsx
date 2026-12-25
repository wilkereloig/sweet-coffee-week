import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/fonts-nexa-slab.css'
/* Tokens da marca: fonte única, a do manual (docs/manual-marca/SISTEMA.md §2). */
import '../docs/manual-marca/oficial/tokens.css'
import './styles/layout-tokens.css'
import './styles/em-breve.css'
import './styles/motion-system.css'
import './styles/scw-2026.css'
import './styles/scw-motion.css'
import './styles/scw-blocos.css'
import './styles/scw-curiosidades.css'
import './styles/scw-acesso.css'
import './styles/scw-cookies.css'
import './styles/scw-rodape.css'
import './styles/scw-telas.css'
import './styles/scw-heroi.css'
import './styles/scw-pecas.css'
import './styles/scw-casca.css'
import './styles/scw-ajustes.css'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'

ReactDOM.createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
)
