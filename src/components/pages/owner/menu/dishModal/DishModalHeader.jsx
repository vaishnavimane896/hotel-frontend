import { UtensilsCrossed } from "lucide-react";
import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

export function DishModalHeader({ isEdit, isAvailable, onAvailableChange }) {
  return (
    <DialogHeader className="space-y-1.5 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold shadow-xs">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <DialogTitle className="text-base font-bold text-foreground dark:text-slate-100">
              {isEdit ? "Edit Dish Record" : "Add New Dish"}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground dark:text-slate-400">
              Configure dish parameters, pricing, allergens, and labels.
            </DialogDescription>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-800">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Available</span>
          <Switch checked={isAvailable} onCheckedChange={onAvailableChange} />
        </div>
      </div>
    </DialogHeader>
  );
}
