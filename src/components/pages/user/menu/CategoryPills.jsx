import { CakeSlice, CupSoda, LayoutGrid, Pizza, Sandwich, Soup, UtensilsCrossed, Wheat } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ICONS = {
  all: LayoutGrid,
  starters: Soup,
  "main-course": UtensilsCrossed,
  pizza: Pizza,
  burgers: Sandwich,
  pasta: Wheat,
  desserts: CakeSlice,
  drinks: CupSoda,
};

/** Horizontally scrollable category tabs; the orange pill glides between them. */
export default function CategoryPills({ categories = [], value, onChange }) {
  return (
    <div role="tablist" aria-label="Menu categories" className="flex gap-3 overflow-x-auto px-0.5 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {categories.map((c) => {
        const Icon = ICONS[c.id] || UtensilsCrossed;
        const active = value === c.id;
        return (
          <Button variant="unstyled"
            key={c.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(c.id)}
            className={cn(
              "relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active ? "text-white" : "bg-card text-slate-700 shadow-[0_1px_6px_rgba(120,60,10,0.1)] hover:text-primary",
            )}
          >
            {active ? (
              <motion.span layoutId="menu-category-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary-500/30" />
            ) : null}
            <span className="relative z-10 inline-flex items-center gap-2">
              <Icon className={cn("size-4", active ? "text-white" : "text-slate-600")} />
              {c.label}
            </span>
          </Button>
        );
      })}
    </div>
  );
}
