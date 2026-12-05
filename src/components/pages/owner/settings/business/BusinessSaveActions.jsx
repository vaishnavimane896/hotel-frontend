import { Save, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

/** "Saved!" badge + primary save button shown in the settings sub-nav. */
export function BusinessSaveActions({ saved, isDirty }) {
  return (
    <div className="flex items-center gap-2">
      {saved && (
        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-xl">
          <CheckCircle2 className="h-3.5 w-3.5" /> Saved!
        </span>
      )}
      <Button
        type="submit"
        disabled={!isDirty && !saved}
        className="bg-primary hover:bg-[#1a40e6] text-white gap-1.5 h-9 px-4 rounded-xl font-bold shadow-xs text-xs transition-all cursor-pointer"
      >
        <Save className="h-3.5 w-3.5" />
        <span>Save Configuration</span>
      </Button>
    </div>
  );
}
