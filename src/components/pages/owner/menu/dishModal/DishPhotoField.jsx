import { ImagePlus, Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DishField } from "./DishFormParts";

export function DishPhotoField({ image, picker, onRemove }) {
  return (
    <DishField label="Dish Photo">
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card dark:border-slate-700 dark:bg-slate-900">
          {image ? <img src={image} alt="Dish preview" className="h-full w-full object-cover" /> : <ImagePlus className="h-5 w-5 text-slate-300" />}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={picker.pick} className="h-8 gap-1.5 rounded-xl border-primary-200 text-[11px] font-bold text-primary hover:bg-primary-50 hover:text-primary">
            <Upload className="h-3 w-3" /> {image ? "Change Photo" : "Upload Photo"}
          </Button>
          {image && picker.canEdit && (
            <Button type="button" variant="outline" size="sm" onClick={picker.edit} className="h-8 rounded-xl text-[11px] font-bold">Edit</Button>
          )}
          {image && (
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Remove photo" onClick={onRemove} className="h-8 w-8 rounded-full text-red-500 hover:bg-red-50 hover:text-red-600">
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
        {picker.input}{picker.dialog}
      </div>
      {picker.error ? <p role="alert" className="text-[11px] font-medium text-rose-600">{picker.error}</p> : <p className="text-[10px] text-slate-400">JPG, PNG or WebP, max 2MB.</p>}
    </DishField>
  );
}
