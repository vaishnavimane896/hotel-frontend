import { ChefHat } from "lucide-react";
import { Link } from "react-router-dom";
import { useBusiness } from "@/hooks/public/useBusiness";
import { cn } from "@/lib/utils";

/**
 * The restaurant's own mark for the public site: the owner's logo (or a neutral tile) plus the restaurant name.
 * While the profile loads a quiet placeholder is shown, so no other name ever flashes.
 */
export default function PublicBrand({ to, dark = false, className }) {
  const { name, type, logo, isLoading } = useBusiness();
  const Wrapper = to ? Link : "div";
  return (
    <Wrapper {...(to ? { to } : {})} className={cn("flex items-center gap-2.5", className)}>
      {logo ? (
        <img src={logo} alt={`${name || "Restaurant"} logo`} className="size-9 rounded-xl bg-white object-cover shadow-xs" />
      ) : (
        <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-white shadow-xs">
          <ChefHat className="size-5" />
        </span>
      )}
      {isLoading ? (
        <span aria-hidden className={cn("h-4 w-24 animate-pulse rounded", dark ? "bg-slate-700" : "bg-muted")} />
      ) : name ? (
        <span className="min-w-0 leading-tight">
          <span className={cn("block max-w-[11rem] truncate text-base font-extrabold tracking-tight", dark ? "text-white" : "text-foreground")}>{name}</span>
          {type && <span className={cn("block max-w-[11rem] truncate text-[11px] font-semibold", dark ? "text-primary-300" : "text-primary")}>{type}</span>}
        </span>
      ) : null}
    </Wrapper>
  );
}
