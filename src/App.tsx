import { Component, type ReactNode } from 'react'
import { AppTopHeader } from './components/layout/AppTopHeader'
import { OddsScreen } from './components/odds-movement/OddsScreen'

class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error?: Error }
> {
  state = { hasError: false, error: undefined as Error | undefined }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div style={{ padding: 24, color: '#ef4444', background: '#1a1a1a', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
          <h2>Something went wrong</h2>
          <pre>{this.state.error.message}</pre>
          <pre>{this.state.error.stack}</pre>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="appShell">
        <AppTopHeader />
        <main className="app">
          <OddsScreen />
        </main>
      </div>
    </ErrorBoundary>
  )
}

