import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Section title block: title + optional accent + subtitle,
 * with optional right-hand content (tabs/filters) and a "View all →" link.
 */
export default function SectionHeader({ title, accent, subtitle, linkLabel, linkTo, children, light = false, className }) {
  return (
    <div className={cn("mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="space-y-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h2 className={cn("text-2xl font-extrabold tracking-tight sm:text-3xl", light ? "text-white" : "text-foreground")}>{title}</h2>
          {accent && <span className={cn("text-sm font-semibold italic", light ? "text-primary-300" : "text-primary")}>{accent}</span>}
        </div>
        {subtitle && <p className={cn("text-sm", light ? "text-white/70" : "text-muted-foreground")}>{subtitle}</p>}
      </div>
      {(children || linkLabel) && (
        <div className="flex flex-wrap items-center gap-3">
          {children}
          {linkLabel && linkTo && (
            <Link to={linkTo} className={cn("inline-flex items-center gap-1 text-sm font-semibold hover:underline", light ? "text-primary-300" : "text-primary")}>
              {linkLabel} <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
