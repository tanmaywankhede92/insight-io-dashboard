import { Component } from 'react';
import { ErrorFallback } from './ErrorFallback';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      const { variant = 'fullscreen' } = this.props;
      if (variant === 'panel') {
        return (
          <div className="h-full bg-gray-900 border border-gray-800 rounded-lg flex items-center justify-center">
            <ErrorFallback
              message={this.state.error?.message || 'Panel error'}
              onRetry={this.handleRetry}
            />
          </div>
        );
      }
      return (
        <div className="h-screen flex items-center justify-center bg-gray-950 p-8">
          <ErrorFallback
            message={this.state.error?.message || 'An unexpected error occurred'}
            onRetry={this.handleRetry}
          />
        </div>
      );
    }

    return this.props.children;
  }
}
