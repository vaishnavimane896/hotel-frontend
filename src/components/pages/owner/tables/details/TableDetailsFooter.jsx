import { motion } from "motion/react";
import { DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Save, X } from "lucide-react";
import { ACCENT } from "./detailsConfig";

export default function TableDetailsFooter({ table, isEditMode, setIsEditMode, onDelete, onClose }) {
  return (
    <DialogFooter className="px-6 py-4.5 sm:py-5 rounded-b-[28px] bg-muted/40 border-t border-border/60 flex-row items-center justify-end gap-2 shrink-0 shadow-[0_-6px_16px_-8px_rgba(0,0,0,0.08)]">
      {!isEditMode ? (
        <>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs rounded-xl h-9 px-4 text-destructive hover:text-destructive gap-1 mr-auto"
            onClick={() => {
              onDelete(table.id);
              onClose();
            }}
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </Button>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              size="sm"
              className="text-xs rounded-xl h-9 px-5 gap-1 font-medium shadow-lg text-white"
              style={{
                background: `linear-gradient(135deg, ${ACCENT}, #6090ff)`,
                boxShadow: `0 8px 20px -6px ${ACCENT}55`,
              }}
              onClick={() => setIsEditMode(true)}
            >
              <Pencil className="h-3.5 w-3.5" /> Edit Table
            </Button>
          </motion.div>
        </>
      ) : (
        <>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-xs rounded-xl h-9 px-4 gap-1"
            onClick={() => setIsEditMode(false)}
          >
            <X className="h-3.5 w-3.5" /> Cancel
          </Button>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              form="table-form"
              size="sm"
              className="text-xs rounded-xl h-9 px-5 gap-1 font-medium shadow-lg text-white"
              style={{
                background: `linear-gradient(135deg, ${ACCENT}, #6090ff)`,
                boxShadow: `0 8px 20px -6px ${ACCENT}55`,
              }}
            >
              <Save className="h-3.5 w-3.5" /> Save Changes
            </Button>
          </motion.div>
        </>
      )}
    </DialogFooter>
  );
}
