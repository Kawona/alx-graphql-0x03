import React from "react";
import * as sentry from "@sentry/react";

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    sentry.captureException(error, { extra: errorInfo });
    console.error("Error capture by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center bg-gray-50">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Something went wrong.
          </h1>
          <p className="text-gray-700">
            Our team has been notified. Please refresh or try again later.
          </p>
        </div>
      );
    }
    
    return this.props.children;
  }
}

export default ErrorBoundary;