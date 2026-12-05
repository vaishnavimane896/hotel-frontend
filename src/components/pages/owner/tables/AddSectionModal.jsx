import * as React from "react";
import { motion } from "motion/react";
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LayoutGrid, Sparkles } from "lucide-react";
import PageHeaderBanner from "@/components/common/PageHeaderBanner";
import FormSectionCard from "@/components/common/FormSectionCard";

const ACCENT = "#2d5bff";

/**
 * AddSectionModal
 * Replaces the old `prompt("Enter new section name:")` on the Tables page
 * with a proper on-brand dialog — matches FloorPlanSettingsModal's layout
 * (PageHeaderBanner + FormSectionCard) so it doesn't feel like a bolted-on
 * browser alert.
 *
 * Props:
 * - open: boolean
 * - onClose: () => void
 * - onAddSection: (name: string) => void — called with the trimmed name
 *   only after it passes validation; parent still owns id/slug creation.
 * - existingNames: string[] — current section names, used for the
 *   duplicate-name check (case-insensitive).
 */
export default function AddSectionModal({
  open,
  onClose,
  onAddSection,
  existingNames = [],
}) {
  const [name, setName] = React.useState("");
  const [error, setError] = React.useState("");
  const inputRef = React.useRef(null);

  // Reset the form each time the dialog is opened fresh
  React.useEffect(() => {
    if (open) {
      setName("");
      setError("");
      // Focus the input once the dialog has mounted/animated in
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  const validate = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Section name is required.";
    const isDuplicate = existingNames.some(
      (n) => n.trim().toLowerCase() === trimmed.toLowerCase(),
    );
    if (isDuplicate) return "A section with this name already exists.";
    return "";
  };

  const handleChange = (e) => {
    setName(e.target.value);
    if (error) setError("");
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    const validationError = validate(trimmed);
    if (validationError) {
      setError(validationError);
      return;
    }
    onAddSection(trimmed);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-card border border-border/80 shadow-2xl rounded-3xl">
        <PageHeaderBanner
          icon={LayoutGrid}
          title="Add Section"
          subtitle="Create a new floor plan area to group your tables."
          badgeText="New"
          badgeVariant="outline"
          actionLabel="Add Section"
          onAction={handleSubmit}
          showGradientBar={true}
          accentColor={ACCENT}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4"
        >
          <FormSectionCard icon={Sparkles} label="Section Details">
            <div className="space-y-1.5">
              <Label htmlFor="section-name" className="text-xs font-semibold">
                Section Name *
              </Label>
              <Input
                id="section-name"
                ref={inputRef}
                value={name}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="e.g. Patio, Rooftop, Main Dining"
                className={`h-9 text-xs rounded-xl bg-background border-border/80 ${
                  error ? "border-destructive focus-visible:ring-destructive/40" : ""
                }`}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "section-name-error" : undefined}
              />
              {error ? (
                <p id="section-name-error" className="text-[11px] font-medium text-destructive pt-0.5">
                  {error}
                </p>
              ) : (
                <p className="text-[11px] text-muted-foreground pt-0.5">
                  This will appear as a filter tab above the floor plan.
                </p>
              )}
            </div>
          </FormSectionCard>
        </motion.div>

        <DialogFooter className="px-6 py-4.5 sm:py-5 bg-muted/40 border-t border-border/60 flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs rounded-xl h-9 px-4"
            onClick={onClose}
          >
            Cancel
          </Button>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="sm"
              className="text-xs rounded-xl h-9 px-5 shadow-lg shadow-primary/20 font-medium text-white"
              style={{ backgroundColor: ACCENT }}
              onClick={handleSubmit}
            >
              Add Section
            </Button>
          </motion.div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}