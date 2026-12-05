import { motion } from "motion/react";
import { Users } from "lucide-react";
import { ACCENT } from "./detailsConfig";

/** Small live-updating visual of the table being edited — shape, number
 * and capacity — so the form feels tangible instead of just a list of
 * inputs. Updates instantly as the person edits fields. */
export default function TablePreview({ number, shape, capacity, section }) {
  const shapeClass =
    shape === "Round"
      ? "rounded-full h-16 w-16"
      : shape === "Rectangle"
        ? "rounded-2xl h-14 w-20"
        : "rounded-2xl h-16 w-16";

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-primary/[0.07] via-transparent to-transparent border border-dashed border-primary/30">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`flex shrink-0 items-center justify-center font-mono font-bold text-sm text-white shadow-lg ${shapeClass}`}
        style={{
          background: `linear-gradient(135deg, ${ACCENT}, #6090ff)`,
          boxShadow: `0 8px 20px -6px ${ACCENT}66`,
        }}
      >
        {number || "—"}
      </motion.div>
      <div className="space-y-1 text-xs min-w-0">
        <p className="font-semibold text-foreground truncate">
          {section || "No section selected"}
        </p>
        <p className="text-muted-foreground flex items-center gap-1">
          <Users className="h-3 w-3" /> Seats {capacity || 0}
          <span className="mx-1 text-border">•</span>
          {shape || "Square"}
        </p>
      </div>
    </div>
  );
}
