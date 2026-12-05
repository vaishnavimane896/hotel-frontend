import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import { Pencil, Save, X } from "lucide-react";

/** Numbered peach card (shared DesignCard). Shows Edit, or Cancel / Save while editing. */
export default function SectionCard({ title, subtitle, section, onSave, children, icon }) {
  return (
    <DesignCard
      index
      art={null}
      icon={icon}
      title={title}
      desc={subtitle}
      right={
        section &&
        (section.editing ? (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={section.cancel}
              className="h-8 gap-1.5 rounded-lg border-border bg-card text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={onSave}
              className="h-8 gap-1.5 rounded-lg bg-primary text-xs font-bold text-white hover:bg-primary-600"
            >
              <Save className="h-3.5 w-3.5" /> Save
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={section.start}
            className="h-8 gap-1.5 rounded-lg border-primary-200 bg-card text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary"
          >
            <Pencil className="h-3.5 w-3.5" /> Edit
          </Button>
        ))
      }
    >
      {children}
    </DesignCard>
  );
}
