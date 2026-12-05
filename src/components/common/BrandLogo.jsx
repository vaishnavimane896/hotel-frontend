import { ChefHat } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/** DineFlow mark: brand tile + wordmark. `dark` flips the text for dark backgrounds. */
export default function BrandLogo({ to, dark = false, className }) {
  const Wrapper = to ? Link : "div";
  return (
    <Wrapper {...(to ? { to } : {})} className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-white shadow-xs">
        <ChefHat className="size-5" />
      </span>
      <span className="leading-tight">
        <span className={cn("block text-base font-extrabold tracking-tight", dark ? "text-white" : "text-foreground")}>DineFlow</span>
        <span className={cn("block text-[11px] font-semibold", dark ? "text-primary-300" : "text-primary")}>Bistro</span>
      </span>
    </Wrapper>
  );
}
