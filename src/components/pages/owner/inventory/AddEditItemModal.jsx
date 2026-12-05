import * as React from "react";
import { motion } from "motion/react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";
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
import { Package, Layers, IndianRupee, MapPin, Truck, Sparkles, Plus } from "lucide-react";
import PageHeaderBanner from "@/components/common/PageHeaderBanner";
import FormSectionCard from "@/components/common/FormSectionCard";

export default function AddEditItemModal({
  open,
  onClose,
  item,
  onSave,
  categories,
  suppliers,
  locations,
}) {
  const [prevItem, setPrevItem] = React.useState(item);
  const [formData, setFormData] = React.useState(
    item || {
      name: "",
      sku: "",
      category: "Ingredients",
      stock: 0,
      unit: "kg",
      reorderLevel: 10,
      costPerUnit: 0,
      supplier: suppliers[0] || "Fresh Foods",
      storageLocation: locations[0] || "Cold Room A",
    },
  );
  const [formError, setFormError] = React.useState("");
  const [extra, setExtra] = React.useState({ supplier: [], storageLocation: [] }); // options typed in this session
  const [adding, setAdding] = React.useState(null); // "supplier" | "storageLocation" | null
  const [newValue, setNewValue] = React.useState("");

  const withExtras = (base, field) => [...new Set([...base, ...extra[field], ...(formData[field] ? [formData[field]] : [])])];
  const supplierList = withExtras(suppliers, "supplier");
  const locationList = withExtras(locations, "storageLocation");

  const commitNew = () => {
    const v = newValue.trim();
    if (v && adding) {
      setExtra((p) => ({ ...p, [adding]: [...p[adding], v] }));
      handleChange(adding, v);
    }
    setAdding(null);
    setNewValue("");
  };

  const addNewRow = (field, placeholder) =>
    adding === field ? (
      <div className="flex gap-1.5 pt-1">
        <Input
          autoFocus
          value={newValue}
          placeholder={placeholder}
          onChange={(e) => setNewValue(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commitNew(); } if (e.key === "Escape") { setAdding(null); setNewValue(""); } }}
          className="h-8 text-xs rounded-xl bg-background border-border/80"
        />
        <Button type="button" size="sm" className="h-8 rounded-xl px-3 text-xs" onClick={commitNew}>Add</Button>
      </div>
    ) : (
      <button type="button" onClick={() => { setAdding(field); setNewValue(""); }} className="flex items-center gap-1 pt-1 text-[11px] font-semibold text-primary hover:underline">
        <Plus className="h-3 w-3" /> Add new
      </button>
    );

  if (item !== prevItem) {
    setPrevItem(item);
    setFormData(
      item || {
        name: "",
        sku: "",
        category: "Ingredients",
        stock: 0,
        unit: "kg",
        reorderLevel: 10,
        costPerUnit: 0,
        supplier: suppliers[0] || "Fresh Foods",
        storageLocation: locations[0] || "Cold Room A",
      },
    );
  }

  const handleChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    const result = onSave(formData);
    if (result !== true) { setFormError(typeof result === "string" ? result : "The item could not be saved."); return; }
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-card border border-border/80 shadow-2xl rounded-3xl">
        
        {/* Reused Shared Page Header Banner Component */}
        <PageHeaderBanner
          icon={Package}
          title={item?.id ? "Edit Inventory Item" : "Add New Inventory Item"}
          subtitle="Set up item master data, unit costs, and reorder trigger points."
          badgeText={item?.id ? "Editing" : "New Entry"}
          badgeVariant="outline"
          actionLabel="Save Item"
          onAction={handleSubmit}
          showGradientBar={true}
          accentColor="#2d5bff"
        />

        {/* Scrollable Form Body */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-h-[55vh] overflow-y-auto px-6 py-4"
        >
          <form
            id="item-form"
            onSubmit={handleSubmit}
            className="space-y-4 text-xs"
          >
            {/* Section 1: Basic Identity */}
            <FormSectionCard icon={Sparkles} label="Basic Information">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Item Name *</Label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="e.g. Organic Tomatoes"
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">SKU Code</Label>
                  <Input
                    placeholder="ING-001"
                    value={formData.sku}
                    onChange={(e) => handleChange("sku", e.target.value)}
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Image URL (optional)</Label>
                <Input
                  placeholder="https://... or /img/cheese.png"
                  value={formData.image || ""}
                  onChange={(e) => handleChange("image", e.target.value)}
                  className="h-9 text-xs rounded-xl bg-background border-border/80"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold flex items-center gap-1">
                    <Layers className="h-3 w-3 text-muted-foreground" /> Category
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(val) => handleChange("category", val)}
                  >
                    <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {categories.map((c) => (
                        <SelectItem key={c} value={c} className="text-xs">
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Measurement Unit</Label>
                  <Input
                    placeholder="kg, pcs, cases..."
                    value={formData.unit}
                    onChange={(e) => handleChange("unit", e.target.value)}
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
              </div>
            </FormSectionCard>

            {/* Section 2: Stock & Financials */}
            <FormSectionCard icon={IndianRupee} label="Stock & Valuation">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Current Stock</Label>
                  <Input
                    type="number"
                    step="any"
                    min={0}
                    value={formData.stock}
                    onChange={(e) => handleChange("stock", Number(e.target.value))}
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Reorder Level</Label>
                  <Input
                    type="number"
                    step="any"
                    min={0}
                    value={formData.reorderLevel}
                    onChange={(e) =>
                      handleChange("reorderLevel", Number(e.target.value))
                    }
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Cost/Unit (₹)</Label>
                  <Input
                    type="number"
                    min={0}
                    step="any"
                    value={formData.costPerUnit}
                    onChange={(e) =>
                      handleChange("costPerUnit", Number(e.target.value))
                    }
                    className="h-9 text-xs rounded-xl bg-background border-border/80"
                  />
                </div>
              </div>
            </FormSectionCard>

            {/* Section 3: Logistics */}
            <FormSectionCard icon={Truck} label="Logistics & Storage">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Default Supplier</Label>
                  <Select
                    value={formData.supplier}
                    onValueChange={(val) => handleChange("supplier", val)}
                  >
                    <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {supplierList.map((s) => (
                        <SelectItem key={s} value={s} className="text-xs">
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {addNewRow("supplier", "New supplier name")}
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-muted-foreground" /> Storage Location
                  </Label>
                  <Select
                    value={formData.storageLocation}
                    onValueChange={(val) => handleChange("storageLocation", val)}
                  >
                    <SelectTrigger className="h-9 text-xs rounded-xl bg-background border-border/80">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {locationList.map((loc) => (
                        <SelectItem key={loc} value={loc} className="text-xs">
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {addNewRow("storageLocation", "New storage location")}
                </div>
              </div>
            </FormSectionCard>
            {formError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{formError}</p>}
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
              form="item-form"
              size="sm"
              className="text-xs rounded-xl h-9 px-5 shadow-lg shadow-primary/20 font-medium bg-primary hover:bg-primary-600 text-white"
            >
              Save Item
            </Button>
          </motion.div>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}