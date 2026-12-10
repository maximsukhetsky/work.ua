import type { ReactNode } from "react";
import { Component } from "react";
import { Message } from "@components/UI/Message/Message";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Catches render errors of the page below it. React 19 still has no hook for this, so it is a
// class. Retry reloads the page: a render error usually comes from the cached data, and
// re-rendering the same data would throw again
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  handleRetry = () => {
    window.location.reload();
  };

  override render() {
    if (this.state.hasError) {
      return (
        <Message isError onRetry={this.handleRetry}>
          Щось пішло не так. Спробуйте оновити сторінку.
        </Message>
      );
    }

    return this.props.children;
  }
}
