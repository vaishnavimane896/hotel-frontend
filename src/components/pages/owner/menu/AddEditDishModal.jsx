import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useImagePicker } from "@/components/common/useImagePicker";
import { emptyDish } from "./dishModal/dishFormConstants";
import { DishModalHeader } from "./dishModal/DishModalHeader";
import { DishBasicInfoCard } from "./dishModal/DishBasicInfoCard";
import { DishPricingCard } from "./dishModal/DishPricingCard";
import { DishLabelsCard } from "./dishModal/DishLabelsCard";
import { DishAllergensCard } from "./dishModal/DishAllergensCard";
import { DishFormFooter } from "./dishModal/DishFormFooter";

export function AddEditDishModal({
  open,
  onOpenChange,
  initialData = null,
  onSave,
  categories = [],
}) {
  const [formData, setFormData] = useState(() => emptyDish(categories));
  const [formError, setFormError] = useState("");
  const dishPicker = useImagePicker({
    onApply: (dataUrl) => setFormData((prev) => ({ ...prev, image: dataUrl })),
    title: "Edit Dish Photo",
    description: "Drag to reposition, scroll or use the sliders to zoom, rotate and adjust.",
    applyLabel: "Apply Photo",
  });

  useEffect(() => {
    setFormData(initialData ? initialData : emptyDish(categories));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reset the form only when the dialog opens or another dish is chosen
  }, [initialData, open]);

  const setField = (key, value) => setFormData({ ...formData, [key]: value });

  const toggleArrayItem = (key, value) => {
    setFormData((prev) => {
      const exists = prev[key].includes(value);
      return {
        ...prev,
        [key]: exists
          ? prev[key].filter((i) => i !== value)
          : [...prev[key], value],
      };
    });
  };

  const [saving, setSaving] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setFormError("");
    setSaving(true);
    const result = await onSave({ ...formData, name: formData.name.trim() });
    setSaving(false);
    if (result !== true) { setFormError(typeof result === "string" ? result : "The dish could not be saved."); return; }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto bg-card dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl shadow-2xl p-0">
        {/* Top Accent Gradient Border */}
        <div className="h-1.5 w-full rounded-t-3xl bg-gradient-to-r from-primary via-amber-500 to-primary-400" />

        <div className="p-6">
          <DishModalHeader
            isEdit={!!initialData}
            isAvailable={formData.isAvailable}
            onAvailableChange={(val) => setField("isAvailable", val)}
          />

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DishBasicInfoCard
                formData={formData}
                categories={categories}
                onChange={setField}
                picker={dishPicker}
              />
              <DishPricingCard formData={formData} onChange={setField} />
            </div>

            <DishLabelsCard
              labels={formData.labels}
              onToggle={(lbl) => toggleArrayItem("labels", lbl)}
            />
            <DishAllergensCard
              allergens={formData.allergens}
              onToggle={(a) => toggleArrayItem("allergens", a)}
            />

            {formError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{formError}</p>}
            <DishFormFooter
              saving={saving}
              isEdit={!!initialData}
              onCancel={() => onOpenChange(false)}
            />
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
