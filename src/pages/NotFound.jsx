import { ArrowLeft, Compass, Home, UtensilsCrossed } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import BrandLogo from "@/components/common/BrandLogo";
import { buttonVariants } from "@/components/ui/button";
import usePageTitle from "@/lib/usePageTitle";
import { cn } from "@/lib/utils";
import { PUBLIC_PATHS, homePathForRole } from "@/routes/paths";
import useAuthStore from "@/stores/authStore";

/**
 * Custom 404. `compact` is used inside the owner / user dashboards (keeps their sidebar and header);
 * the full version is the stand-alone page for unknown public URLs.
 */
export default function NotFound({ compact = false }) {
  usePageTitle("Page not found");
  const navigate = useNavigate();
  const status = useAuthStore((s) => s.status);
  const role = useAuthStore((s) => s.user?.role);
  const home = status === "authenticated" ? homePathForRole(role) : PUBLIC_PATHS.home;

  const body = (
    <div className={cn("mx-auto flex max-w-lg flex-col items-center text-center", compact ? "py-16" : "py-10")}>
      <div className="relative grid size-28 place-items-center rounded-full bg-primary-100 text-primary" aria-hidden="true">
        <UtensilsCrossed className="size-12" strokeWidth={1.6} />
        <span className="absolute -right-2 -top-1 grid size-9 place-items-center rounded-full bg-card text-sm font-extrabold shadow-md">?</span>
      </div>
      <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-primary">Error 404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">This table isn’t on our floor plan</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
        The page you’re looking for has moved, been removed, or never existed. Let’s get you back to something delicious.
      </p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link to={home} className={cn(buttonVariants(), "h-11 rounded-xl px-5 text-sm font-bold")}>
          <Home className="size-4" aria-hidden="true" />
          {status === "authenticated" ? "Back to dashboard" : "Go to home"}
        </Link>
        {status !== "authenticated" ? (
          <Link to={PUBLIC_PATHS.menu} className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-xl px-5 text-sm font-bold")}>
            <Compass className="size-4" aria-hidden="true" />
            Browse the menu
          </Link>
        ) : null}
        <button type="button" onClick={() => navigate(-1)} className={cn(buttonVariants({ variant: "ghost" }), "h-11 rounded-xl px-5 text-sm font-bold")}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Go back
        </button>
      </div>
    </div>
  );

  if (compact) return body;
  return (
    <main className="flex min-h-dvh flex-col bg-gradient-to-b from-[#fff6ee] to-background px-4">
      <header className="mx-auto w-full max-w-6xl py-5">
        <BrandLogo to={PUBLIC_PATHS.home} />
      </header>
      <div className="flex flex-1 items-center justify-center pb-16">{body}</div>
    </main>
  );
}
