import React from 'react'
import TelaDeErro from './TelaDeErro'

/**
 * Captura erros de render/runtime e mostra a tela de erro do site em vez de
 * deixar a página em branco. O detalhe do erro sai no console.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (!this.state.error) return this.props.children

    return <TelaDeErro />
  }
}
