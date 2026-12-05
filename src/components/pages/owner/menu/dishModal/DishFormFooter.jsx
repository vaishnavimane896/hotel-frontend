import { DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function DishFormFooter({ saving, isEdit, onCancel }) {
  return (
    <DialogFooter className="pt-5 pb-1 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 mt-6">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onCancel}
        className="h-10 px-5 text-xs rounded-xl border-border dark:border-slate-800 font-medium"
      >
        Cancel
      </Button>
      <Button
        type="submit"
        disabled={saving}
        size="sm"
        className="h-10 px-6 text-xs font-semibold bg-primary hover:bg-primary-600 text-white rounded-xl shadow-sm"
      >
        {saving ? "Saving…" : isEdit ? "Save Changes" : "Save Dish"}
      </Button>
    </DialogFooter>
  );
}
