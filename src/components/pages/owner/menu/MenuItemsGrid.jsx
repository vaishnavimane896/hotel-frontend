import { AnimatePresence } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MotionCard } from "@/components/common/MotionCard";
import { Pencil, Trash2, UtensilsCrossed } from "lucide-react";

export default function MenuItemsGrid({
  filteredItems,
  handleDelete,
  handleToggle,
  openEdit,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <AnimatePresence>
        {filteredItems.map((item) => (
          <MotionCard
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -2 }}
            className="hover:border-primary-300 transition-all group"
          >
            {/* Card Header with item ID and status */}
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-400">{item.id}</span>
              <Badge
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  item.isAvailable
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    : "bg-rose-100 text-rose-700 border border-rose-200"
                }`}
              >
                {item.isAvailable ? "● In Stock" : "● Out of Stock"}
              </Badge>
            </div>

            {/* Item content */}
            <div className="flex items-center gap-3 px-4 pb-4">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-xl object-cover border border-slate-100 shrink-0"
                />
              ) : (
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-300">
                  <UtensilsCrossed className="h-6 w-6" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-foreground leading-tight truncate">{item.name}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{item.categoryName}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Price</span>
                </div>
                <p className="text-base font-black text-primary font-mono">₹{item.price}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-primary-100/70 bg-primary-50/40">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleToggle(item.id, !item.isAvailable)}
                className={`text-[11px] font-bold h-7 px-3 rounded-lg border transition-all ${
                  item.isAvailable
                    ? "border-slate-300 text-slate-600 hover:bg-slate-100"
                    : "border-emerald-300 text-emerald-600 hover:bg-emerald-50"
                }`}
              >
                {item.isAvailable ? "Disable" : "Enable"}
              </Button>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Edit dish"
                  onClick={() => openEdit(item)}
                  className="rounded-lg text-muted-foreground hover:text-slate-800"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Delete dish"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg text-muted-foreground hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </MotionCard>
        ))}
      </AnimatePresence>
    </div>
  );
}
