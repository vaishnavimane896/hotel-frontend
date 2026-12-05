import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Left / right arrow shown only when tabs are hidden on that side. */
export function ScrollArrow({ direction, onClick }) {
  const isLeft = direction === "left";
  const Icon = isLeft ? ChevronLeft : ChevronRight;
  return (
    <Button variant="ghost"
      type="button"
      aria-label={isLeft ? "Scroll tabs left" : "Scroll tabs right"}
      onClick={onClick}
      className="border-0 hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-colors cursor-pointer"
    >
      <Icon className="h-4 w-4" />
    </Button>
  );
}
