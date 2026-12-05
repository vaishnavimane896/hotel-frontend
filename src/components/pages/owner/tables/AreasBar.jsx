import { Button } from "@/components/ui/button";
import { Plus, MapPin } from "lucide-react";
import DesignCard from "@/components/common/DesignCard";
import { areaMeta } from "./tablesConfig";

export default function AreasBar({ sections, tables, selectedSection, onSelectSection, onAddArea }) {
  return (
    <DesignCard plain padded={false} className="!rounded-3xl">
      <div className="flex min-w-0 items-center gap-3 overflow-x-auto p-3 sm:p-4">
        <span className="mr-1 shrink-0 text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300">
          AREAS
        </span>
        {sections.map((section) => {
          const MetaIcon = areaMeta[section.name]?.icon || MapPin;
          const active = selectedSection === section.id;
          const count =
            section.id === "all"
              ? tables.length
              : tables.filter((table) => table.section === section.name)
                  .length;
          return (
            <Button
              key={section.id}
              type="button"
              variant="outline"
              onClick={() => onSelectSection(section.id)}
              className={`h-14 shrink-0 justify-start gap-3 rounded-2xl px-3.5 text-left transition-colors ${
                active
                  ? "border-primary-300 bg-primary-50 text-primary-600 hover:bg-primary-50 hover:text-primary-600 dark:border-primary-800 dark:bg-primary-950/30"
                  : "border-slate-200/70 bg-slate-50/70 text-slate-600 hover:bg-primary-50/60 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  active
                    ? "bg-primary-500 text-white"
                    : "bg-slate-100 text-muted-foreground dark:bg-slate-800"
                }`}
              >
                <MetaIcon className="h-4 w-4" />
              </span>
              <span>
                <span className="block whitespace-nowrap text-xs font-semibold">
                  {section.name}
                </span>
                <span className="block whitespace-nowrap text-[11px] font-normal opacity-70">
                  {section.id === "all" ? "Complete layout" : `${count} ${count === 1 ? "table" : "tables"}`}
                </span>
              </span>
            </Button>
          );
        })}
        <Button
          type="button"
          variant="ghost"
          className="h-10 shrink-0 gap-1.5 rounded-xl px-3 text-sm font-semibold text-primary-600 hover:bg-primary-50 hover:text-primary-700"
          onClick={onAddArea}
        >
          <Plus className="h-4 w-4" />
          Add area
        </Button>
      </div>
    </DesignCard>
  );
}
