import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="flex h-screen items-center justify-center bg-base-300">
        <h1 className="rounded-2xl bg-base-100 p-6 text-2xl shadow">Algo salió mal. Recarga la página.</h1>
      </main>
    )
  }
}

export default ErrorBoundary
