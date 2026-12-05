import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Compact "★ 4.6 (320)" pill — used on dish cards and the hero special. */
export function RatingPill({ rating, reviews, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-lg bg-slate-900/75 px-1.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm",
        className,
      )}
    >
      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
      {Number(rating).toFixed(1)}
      {reviews ? <span className="font-medium text-white/70">({reviews})</span> : null}
    </span>
  );
}

/** Five-star row. `value` can be fractional-free (1-5). */
export function RatingStars({ value = 5, className, size = "h-3.5 w-3.5" }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn(size, n <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-slate-300")} />
      ))}
    </span>
  );
}
