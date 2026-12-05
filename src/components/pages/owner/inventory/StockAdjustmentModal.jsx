import * as React from "react";
import { motion } from "motion/react";
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sliders, Package, FileText, Truck } from "lucide-react";
import PageHeaderBanner from "@/components/common/PageHeaderBanner";
import FormSectionCard from "@/components/common/FormSectionCard";

const ACCENT = "#2d5bff";

export default function StockAdjustmentModal({
  open,
  onClose,
  items,
  selectedItem,
  onSaveAdjustment,
}) {
  const [itemId, setItemId] = React.useState(
    selectedItem?.id || items[0]?.id || "",
  );
  const [adjType, setAdjType] = React.useState("Add Stock");
  const [quantity, setQuantity] = React.useState("");
  const [reason, setReason] = React.useState("New delivery");
  const [supplier, setSupplier] = React.useState(
    selectedItem?.supplier || "Fresh Foods",
  );
  const [notes, setNotes] = React.useState("");
  const [formError, setFormError] = React.useState("");

  const [prevSelectedItem, setPrevSelectedItem] = React.useState(selectedItem);
  if (selectedItem !== prevSelectedItem) {
    setPrevSelectedItem(selectedItem);
    if (selectedItem) {
      setItemId(selectedItem.id);
      setSupplier(selectedItem.supplier);
    }
  }

  const currentActiveItem = items.find((i) => i.id === itemId);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    if (!quantity || !Number.isFinite(Number(quantity)) || Number(quantity) < 0) {
      setFormError("Enter a valid quantity.");
      return;
    }

    const result = onSaveAdjustment({
      itemId,
      adjType,
      quantity: Number(quantity),
      reason,
      supplier,
      notes,
    });
    if (result === true) onClose();
    else if (typeof result === "string") setFormError(result);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-card border border-border/80 shadow-2xl rounded-3xl">
        {/* Reused Shared Page Header Banner Component */}
        <PageHeaderBanner
          icon={Sliders}
          title="Stock Adjustment"
          subtitle="Record physical inventory count corrections, shipments, or stock removals."
          badgeText="Inventory"
          badgeVariant="outline"
          actionLabel="Save Adjustment"
          onAction={handleSubmit}
          showGradientBar={true}
          accentColor={ACCENT}
        />

        {/* Scrollable Form Body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-h-[55vh] overflow-y-auto px-6 py-4"
        >
          <form
            id="stock-adj-form"
            onSubmit={handleSubmit}
            className="space-y-4 text-xs"
          >
            {/* Section 1: Item & Adjustment */}
            <FormSectionCard icon={Package} label="Item & Adjustment">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">
                  Select Inventory Item *
                </Label>
                <Select value={itemId} onValueChange={setItemId}>
                  <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
                    <SelectValue placeholder="Choose item..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {items.map((i) => (
                      <SelectItem key={i.id} value={i.id} className="text-xs">
                        {i.name} (Current: {i.stock} {i.unit})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">
                    Adjustment Type
                  </Label>
                  <Select value={adjType} onValueChange={setAdjType}>
                    <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="Add Stock" className="text-xs">
                        Add Stock (+)
                      </SelectItem>
                      <SelectItem value="Remove Stock" className="text-xs">
                        Remove Stock (-)
                      </SelectItem>
                      <SelectItem value="Correction" className="text-xs">
                        Set Total Quantity (=)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs font-semibold">
                    Quantity (
                    {currentActiveItem ? currentActiveItem.unit : "units"}) *
                  </Label>
                  <Input
                    type="number"
                    step="any"
                    min={0}
                    required
                    placeholder="e.g. 10"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
              </div>
            </FormSectionCard>
            {formError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{formError}</p>}

            {/* Section 2: Reason & Supplier */}
            <FormSectionCard icon={Truck} label="Reason & Supplier">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Reason</Label>
                  <Select value={reason} onValueChange={setReason}>
                    <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="New delivery" className="text-xs">
                        New delivery
                      </SelectItem>
                      <SelectItem
                        value="Wastage / Spoilage"
                        className="text-xs"
                      >
                        Wastage / Spoilage
                      </SelectItem>
                      <SelectItem
                        value="Physical Count Correction"
                        className="text-xs"
                      >
                        Physical Count Correction
                      </SelectItem>
                      <SelectItem
                        value="Internal Transfer"
                        className="text-xs"
                      >
                        Internal Transfer
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Supplier</Label>
                  <Input
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
              </div>
            </FormSectionCard>

            {/* Section 3: Notes */}
            <FormSectionCard icon={FileText} label="Notes">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">
                  Notes / Invoice #
                </Label>
                <Input
                  placeholder="Morning delivery receipt #402..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="h-9 text-xs rounded-xl bg-background border-border/80"
                />
              </div>
            </FormSectionCard>
          </form>
        </motion.div>

        {/* Footer */}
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
              type="submit"
              form="stock-adj-form"
              size="sm"
              className="text-xs rounded-xl h-9 px-5 shadow-lg shadow-primary/20 font-medium text-white"
              style={{ backgroundColor: ACCENT }}
            >
              Save Adjustment
            </Button>
          </motion.div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
