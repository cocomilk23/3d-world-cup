import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: ''
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Globe render failed', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-state" aria-live="assertive">
          <p className="eyebrow">渲染错误</p>
          <h2>3D 地球没有成功加载</h2>
          <p>{this.state.message || '请检查浏览器是否支持 WebGL，或重新安装依赖后再启动。'}</p>
          <button type="button" onClick={() => window.location.reload()}>
            重新加载
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
