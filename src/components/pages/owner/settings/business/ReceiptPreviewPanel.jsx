import { Save, Receipt, Sparkles, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvoicePreview } from "./InvoicePreview";

/** Sticky right column: live receipt preview + Save / Discard actions. */
export function ReceiptPreviewPanel({ values, restaurant, isDirty, onDiscard }) {
  return (
    <div className="lg:col-span-1 lg:sticky lg:top-24 self-start space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Receipt className="h-4 w-4 text-primary" />
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Live Receipt Preview
          </p>
        </div>
        <span className="flex items-center gap-1 text-[10px] font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 border border-primary-200/60 dark:border-primary-800/50 px-2 py-0.5 rounded-full">
          <Sparkles className="h-3 w-3" /> Realtime
        </span>
      </div>

      <InvoicePreview values={values} restaurant={restaurant} />

      <p className="text-[11px] text-slate-400 dark:text-slate-500 px-1 leading-relaxed">
        Changes made to currency positions, tax splits, or footer notes update this receipt preview instantly.
      </p>

      {/* Save / Discard actions, directly below the preview card */}
      <div className="flex items-center gap-2 pt-1">
        <Button
          type="button"
          variant="outline"
          className="flex-1 h-9 text-xs font-semibold text-slate-600 dark:text-slate-300 border-border dark:border-slate-800 rounded-xl gap-1.5"
          onClick={onDiscard}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Discard
        </Button>
        <Button
          type="submit"
          className="flex-1 h-9 text-xs font-bold bg-primary hover:bg-primary-600 text-white rounded-xl shadow-xs gap-1.5"
        >
          <Save className="h-3.5 w-3.5" /> Save Changes
        </Button>
      </div>

      {isDirty && (
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-amber-600 dark:text-amber-400 px-1">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
          Unsaved changes detected
        </p>
      )}
    </div>
  );
}
