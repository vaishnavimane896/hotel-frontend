import { motion } from "motion/react";
import { DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Armchair } from "lucide-react";
import { ACCENT, statusStyles, statusDotStyles } from "./detailsConfig";

/** Gradient accent bar + table title / status header of the details dialog. */
export default function TableDetailsHeader({ table, formData, isEditMode, currentStatus }) {
  return (
    <>
      {/* Gradient accent bar */}
      <div
        className="h-1.5 w-full shrink-0"
        style={{
          background: `linear-gradient(to right, ${ACCENT}, #f59e0b, #6090ff)`,
        }}
      />

      {/* Header */}
      <div className="relative p-5 pb-4 border-b border-border/60 shrink-0 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 0% 0%, ${ACCENT}14, transparent 60%)`,
          }}
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <motion.span
              initial={{ scale: 0.85, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md"
              style={{
                background: `linear-gradient(135deg, ${ACCENT}, #6090ff)`,
                boxShadow: `0 8px 20px -6px ${ACCENT}55`,
              }}
            >
              <Armchair className="h-[22px] w-[22px] text-white" />
            </motion.span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <DialogTitle className="font-mono text-lg font-bold tracking-tight text-foreground">
                  {formData.number || table.number}
                </DialogTitle>
                <Badge
                  variant="outline"
                  className="font-semibold text-[10px] px-2.5 py-0.5 rounded-full bg-background"
                >
                  {formData.section || table.section}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isEditMode
                  ? "Configure floor table properties"
                  : table.id
                    ? `ID: ${table.id}`
                    : "Configure floor table properties"}
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className={`font-bold text-[10px] px-2.5 py-0.5 rounded-full shrink-0 flex items-center gap-1.5 ${statusStyles[currentStatus]}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${statusDotStyles[currentStatus]}`}
            />
            {currentStatus}
          </Badge>
        </div>
      </div>
    </>
  );
}
