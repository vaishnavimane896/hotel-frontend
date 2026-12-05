import { AnimatePresence } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MoreVertical,
  Package,
  Pencil,
  Sliders,
} from "lucide-react";
import { MotionCard } from "@/components/common/MotionCard";
import { statusBadge, statusDot } from "@/components/pages/owner/inventory/inventoryConfig";

export default function InventoryItemCards({
  filteredItems,
  setAdjTargetItem,
  setIsAddEditOpen,
  setIsAdjModalOpen,
  setItemToEdit,
  setSelectedItem,
}) {
  return (
    <>
      <AnimatePresence>
        {filteredItems.map((item, idx) => (
          <MotionCard
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: idx * 0.03 }}
            whileHover={{ y: -2 }}
            className="hover:border-primary-300 transition-all"
          >
            {/* Card header */}
            <div className="flex items-center justify-between px-4 pt-3 pb-2">
              <span className="text-[10px] font-mono font-bold text-slate-400">{item.sku}</span>
              <Badge className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadge(item.status)}`}>
                <span className={`h-1.5 w-1.5 rounded-full mr-1 inline-block ${statusDot(item.status)}`} />
                {item.status}
              </Badge>
            </div>

            {/* Item content */}
            <div className="flex items-center gap-3 px-4 pb-3">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-xl object-cover border border-slate-100 shrink-0"
                />
              ) : (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/50">
                  <Package className="h-6 w-6" />
                </span>
              )}
              <div className="min-w-0">
                <p className="font-bold text-sm text-foreground truncate">{item.name}</p>
                <p className="text-[11px] text-slate-400">{item.category} • {item.supplier}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] text-muted-foreground">
                    <span className="font-black text-foreground font-mono">{item.stock}</span> {item.unit}
                  </span>
                </div>
                <p className="text-xs font-black text-slate-600 font-mono">
                  ₹{item.costPerUnit}/{item.unit}
                </p>
              </div>
            </div>

            {/* Labels */}
            <div className="px-4 pb-1">
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Available Stock</p>
            </div>
            <div className="px-4 pb-1">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase">Last Price</p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-primary-100/70 bg-primary-50/40">
              <Button
                size="sm"
                onClick={() => { setAdjTargetItem(item); setIsAdjModalOpen(true); }}
                className="text-[11px] font-bold h-7 px-3 rounded-lg gap-1.5 text-primary bg-primary-50 border border-primary-200 hover:bg-primary-100 transition-all"
                variant="ghost"
              >
                <Sliders className="h-3 w-3" /> Adjust
              </Button>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Edit item"
                  onClick={() => { setItemToEdit(item); setIsAddEditOpen(true); }}
                  className="rounded-lg text-muted-foreground hover:text-slate-800"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="View details"
                  onClick={() => setSelectedItem(item)}
                  className="rounded-lg text-muted-foreground hover:text-slate-800"
                >
                  <MoreVertical className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </MotionCard>
        ))}
      </AnimatePresence>
    </>
  );
}
