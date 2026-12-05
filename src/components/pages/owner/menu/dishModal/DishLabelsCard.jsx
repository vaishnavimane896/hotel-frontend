import { Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DishFormSection } from "./DishFormParts";
import { LABEL_OPTIONS } from "./dishFormConstants";

export function DishLabelsCard({ labels, onToggle }) {
  return (
    <DishFormSection
      icon={Tag}
      title="Labels & Dietary Options"
      titleClassName="text-amber-600 dark:text-amber-400"
    >
      <div className="flex flex-wrap gap-1.5">
        {LABEL_OPTIONS.map((lbl) => {
          const isChecked = labels.includes(lbl);
          return (
            <Badge
              key={lbl}
              variant={isChecked ? "default" : "outline"}
              className={`cursor-pointer text-xs font-medium px-3 py-1.5 rounded-xl transition-all ${
                isChecked
                  ? "bg-primary text-white hover:bg-primary-600 shadow-sm border-transparent"
                  : "bg-card dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-border dark:border-slate-800 hover:bg-slate-100"
              }`}
              onClick={() => onToggle(lbl)}
            >
              {lbl}
            </Badge>
          );
        })}
      </div>
    </DishFormSection>
  );
}
