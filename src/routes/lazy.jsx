import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";

/** Small in-page loader shown while a route's code downloads (the layout around it stays on screen). */
export function PageLoader() {
  return (
    <div className="grid min-h-[40vh] w-full place-items-center text-muted-foreground" role="status" aria-live="polite">
      <Loader2 className="size-6 animate-spin" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

/** page(() => import("@/pages/X")) → a route element that is code-split and has its own loading state. */
export function page(loader) {
  const Component = lazy(loader);
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}
