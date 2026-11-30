import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class SceneErrorBoundary extends Component<
  { sceneId: string; onReset: () => void; children: ReactNode },
  State
> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Error inesperado al renderizar la escena.' };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error captured cleanly by boundary fallback without external telemetry.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-panel" role="alert">
          <h2>Respaldo conceptual · Escena {this.props.sceneId}</h2>
          <p style={{ marginBlock: '0.75rem', color: 'var(--text-steel)' }}>
            No fue posible cargar la vista interactiva ({this.state.message}). Puede continuar navegando por el índice o reintentar la escena.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              this.props.onReset();
            }}
          >
            Reintentar escena
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
