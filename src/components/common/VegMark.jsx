import { cn } from "@/lib/utils";

/** Indian-standard veg / non-veg indicator. */
export default function VegMark({ veg = true, className }) {
  const color = veg ? "border-emerald-600" : "border-red-600";
  const dot = veg ? "bg-emerald-600" : "bg-red-600";
  return (
    <span
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      className={cn("inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px] bg-card", color, className)}
    >
      <span className={cn("h-2 w-2 rounded-full", dot)} />
    </span>
  );
}
