import { Sparkles } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { DishFormSection, DishField, DishInput } from "./DishFormParts";
import { DishPhotoField } from "./DishPhotoField";

export function DishBasicInfoCard({ formData, categories, onChange, picker }) {
  return (
    <DishFormSection icon={Sparkles} title="Basic Information" titleClassName="text-primary">
      <DishField label="Dish Name *">
        <DishInput
          required
          placeholder="e.g. Signature Wagyu Burger"
          value={formData.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </DishField>

      <DishField label="Category *">
        <SelectField
          required
          value={formData.categoryId}
          onChange={(e) => onChange("categoryId", e.target.value)}
          className="h-10 rounded-xl border-border dark:border-slate-800 bg-card dark:bg-slate-900 px-3 py-1 text-xs shadow-sm text-foreground dark:text-slate-100 font-medium"
        >
          {categories.length === 0 && <SelectFieldOption value="" disabled>Choose a category</SelectFieldOption>}
          {categories.map((cat) => (
            <SelectFieldOption key={cat.id} value={cat.id}>
              {cat.name}
            </SelectFieldOption>
          ))}
          <SelectFieldOption value="__new__">+ New category…</SelectFieldOption>
        </SelectField>
        {formData.categoryId === "__new__" && (
          <DishInput
            required
            autoFocus
            placeholder="New category name, e.g. Starters"
            value={formData.newCategory || ""}
            onChange={(e) => onChange("newCategory", e.target.value)}
            className="mt-2"
          />
        )}
      </DishField>

      <DishField label="Description">
        <Textarea
          rows={2}
          placeholder="Brief list of ingredients or taste profile..."
          value={formData.description}
          onChange={(e) => onChange("description", e.target.value)}
          className="text-xs rounded-xl border-border dark:border-slate-800 bg-card dark:bg-slate-900 shadow-sm resize-none"
        />
      </DishField>

      <DishPhotoField
        image={formData.image}
        picker={picker}
        onRemove={() => onChange("image", "")}
      />
    </DishFormSection>
  );
}
