import React from 'react';
import { ErrorFallback } from './ErrorFallback';
import { ErrorLogger } from './ErrorLogger';
import { ErrorBoundaryProps, ErrorBoundaryState } from './types';
import { ErrorParser } from './ErrorParser';
import { attemptChunkReload, canAttemptChunkReload, isChunkLoadError } from './chunkRecovery';

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private errorLogger: ErrorLogger;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, isReloading: false };
    this.errorLogger = ErrorLogger.getInstance();
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const parsedError = ErrorParser.parseError(error);
    const shouldReload = isChunkLoadError(parsedError) && canAttemptChunkReload();

    return {
      hasError: true,
      isReloading: shouldReload,
      error: {
        ...parsedError,
        timestamp: Date.now(),
        url: window.location.href,
        userAgent: navigator.userAgent,
      },
    };
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (this.state.hasError && this.props.resetKey !== prevProps.resetKey) {
      this.setState({ hasError: false, error: undefined, isReloading: false });
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    const parsedError = ErrorParser.parseError(error);

    if (isChunkLoadError(parsedError) && attemptChunkReload()) {
      this.setState({ isReloading: true });
      return;
    }

    const errorDetails = {
      ...parsedError,
      componentStack: errorInfo.componentStack || undefined,
      timestamp: Date.now(),
      url: window.location.href,
      userAgent: navigator.userAgent,
    };

    this.errorLogger.logError(error, errorInfo, errorDetails);

    this.setState({
      hasError: true,
      isReloading: false,
      error: errorDetails,
    });

    this.props.onError?.(error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: undefined, isReloading: false });
  };

  render() {
    if (this.state.isReloading) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-background px-4 text-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary" />
          <p className="text-sm text-muted-foreground">Loading latest version…</p>
        </div>
      );
    }

    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return <ErrorFallback error={this.state.error} resetError={this.handleReset} />;
    }

    return this.props.children;
  }
}

export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  errorBoundaryProps?: Omit<ErrorBoundaryProps, 'children'>
): React.ComponentType<P> {
  return function WithErrorBoundaryWrapper(props: P) {
    return (
      <ErrorBoundary {...errorBoundaryProps}>
        <WrappedComponent {...props} />
      </ErrorBoundary>
    );
  };
}

export default ErrorBoundary;
