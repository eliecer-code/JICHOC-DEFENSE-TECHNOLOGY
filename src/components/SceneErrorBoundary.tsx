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
    // Error contenido localmente sin telemetría externa.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="scene-content" style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div className="scene-error panel-float interactive-zone" role="alert">
            <h2 style={{ margin: '0 0 10px' }}>Respaldo conceptual · Escena {this.props.sceneId}</h2>
            <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>
              No fue posible cargar la vista interactiva ({this.state.message}). Puede continuar navegando o reintentar.
            </p>
            <button
              type="button"
              className="btn-accent"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                this.props.onReset();
              }}
            >
              Reintentar escena
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
