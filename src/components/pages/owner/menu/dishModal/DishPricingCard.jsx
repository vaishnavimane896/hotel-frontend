import { IndianRupee } from "lucide-react";
import { DishFormSection, DishField, DishInput } from "./DishFormParts";

function NumberField({ label, value, onChange, ...inputProps }) {
  return (
    <DishField label={label}>
      <DishInput
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-mono"
        {...inputProps}
      />
    </DishField>
  );
}

export function DishPricingCard({ formData, onChange }) {
  return (
    <DishFormSection
      icon={IndianRupee}
      title="Pricing & Metrics"
      titleClassName="text-emerald-600 dark:text-emerald-400"
    >
      <div className="grid grid-cols-2 gap-3">
        <NumberField
          label="Price (₹) *"
          step="0.01"
          required
          placeholder="0.00"
          min={0}
          value={formData.price}
          onChange={(v) => onChange("price", v)}
        />
        <NumberField
          label="Sale Price (₹)"
          step="0.01"
          placeholder="Optional"
          min={0}
          value={formData.salePrice}
          onChange={(v) => onChange("salePrice", v)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <NumberField
          label="Prep Time (mins)"
          placeholder="15"
          value={formData.prepTime}
          onChange={(v) => onChange("prepTime", v)}
        />
        <NumberField
          label="Calories (kcal)"
          placeholder="650"
          value={formData.calories}
          onChange={(v) => onChange("calories", v)}
        />
      </div>
    </DishFormSection>
  );
}
