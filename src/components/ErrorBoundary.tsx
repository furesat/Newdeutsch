import { Component, type ReactNode } from 'react';
import { Button } from './ui/primitives';
import { getLang, translate, type MessageKey } from '@/i18n';
import { hardReload, isChunkLoadError, recoverOnce } from '@/lib/chunkRecovery';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

interface State {
  hasError: boolean;
  message?: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(err: unknown): State {
    return { hasError: true, message: err instanceof Error ? err.message : tt('err.unknown') };
  }

  componentDidCatch(err: unknown) {
    // eslint-disable-next-line no-console
    console.error('Uygulama hatası:', err);
    // Yeni sürüm yayınlandıktan sonra eski parçalar bulunamadıysa bir kez kendiliğinden yenile.
    if (isChunkLoadError(err)) recoverOnce();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-6 text-center">
          <div className="text-4xl">😕</div>
          <h2 className="text-xl font-bold">{tt('err.title')}</h2>
          <p className="max-w-sm text-sm text-muted">
            {tt('err.desc')}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => void hardReload()}>{tt('err.reload')}</Button>
            <Button variant="secondary" onClick={() => window.location.assign('/app')}>{tt('err.home')}</Button>
          </div>
          {this.state.message && (
            <details className="max-w-sm text-xs text-muted">
              <summary className="cursor-pointer">{tt('err.detail')}</summary>
              <p className="mt-1 break-words font-mono">{this.state.message}</p>
            </details>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
