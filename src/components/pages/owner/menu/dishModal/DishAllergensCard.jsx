import { AlertCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { DishFormSection } from "./DishFormParts";
import { ALLERGEN_OPTIONS } from "./dishFormConstants";

export function DishAllergensCard({ allergens, onToggle }) {
  return (
    <DishFormSection
      icon={AlertCircle}
      title="Allergens Checklist"
      titleClassName="text-rose-600 dark:text-rose-400"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {ALLERGEN_OPTIONS.map((allergen) => (
          <div key={allergen} className="flex items-center space-x-2.5 bg-card dark:bg-slate-900 p-2.5 rounded-xl border border-border dark:border-slate-800 shadow-2xs">
            <Checkbox
              id={`alg-${allergen}`}
              checked={allergens.includes(allergen)}
              onCheckedChange={() => onToggle(allergen)}
            />
            <Label
              htmlFor={`alg-${allergen}`}
              className="text-xs font-medium cursor-pointer text-slate-700 dark:text-slate-300"
            >
              {allergen}
            </Label>
          </div>
        ))}
      </div>
    </DishFormSection>
  );
}
