import { Component, type ReactNode } from 'react';
import { Button } from './ui/primitives';

interface State {
  hasError: boolean;
  message?: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(err: unknown): State {
    return { hasError: true, message: err instanceof Error ? err.message : 'Bilinmeyen hata' };
  }

  componentDidCatch(err: unknown) {
    // eslint-disable-next-line no-console
    console.error('Uygulama hatası:', err);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="text-4xl">😕</div>
          <h2 className="text-xl font-bold">Bir şeyler ters gitti</h2>
          <p className="max-w-sm text-sm text-muted">
            Endişelenme, ilerlemen kayıtlı. Uygulamayı yeniden başlatabilirsin.
          </p>
          <Button onClick={() => window.location.assign('/')}>Ana sayfaya dön</Button>
        </div>
      );
    }
    return this.props.children;
  }
}
