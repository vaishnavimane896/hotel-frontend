import { Component } from "react";
import { RefreshCw } from "lucide-react";

/** Catches render crashes so a single bug never leaves the visitor with a blank white page. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error("UI crash:", error, info?.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="grid min-h-dvh place-items-center bg-background px-4 text-center" role="alert">
        <div className="max-w-md">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Something went wrong</h1>
          <p className="mt-2 text-sm text-muted-foreground">An unexpected error happened. Reloading the page usually fixes it.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => window.location.reload()} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90">
              <RefreshCw className="size-4" aria-hidden="true" /> Reload page
            </button>
            <a href="/" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-5 text-sm font-bold text-foreground hover:bg-muted">Go to home</a>
          </div>
        </div>
      </div>
    );
  }
}
