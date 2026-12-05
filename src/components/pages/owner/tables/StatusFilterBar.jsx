import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";

export default function StatusFilterBar({ selectedStatusFilter, onChange }) {
  return (
    <DesignCard plain padded={false} className="!rounded-3xl">
      <div className="flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <span className="mr-2 text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300">
          STATUS
        </span>
        {[
          { value: "ALL", label: "All Tables", dot: "bg-slate-400" },
          { value: "Available", label: "Available", dot: "bg-emerald-500" },
          { value: "Occupied", label: "Occupied", dot: "bg-red-500" },
          { value: "Reserved", label: "Reserved", dot: "bg-amber-400" },
          { value: "Cleaning", label: "Cleaning", dot: "bg-blue-500" },
          { value: "Out of Service", label: "Out of Service", dot: "bg-slate-400" },
        ].map(({ value, label, dot }) => {
          const active = selectedStatusFilter === value;
          return (
            <Button
              key={value}
              type="button"
              variant="outline"
              onClick={() => onChange(value)}
              className={`h-9 gap-2 rounded-full px-4 text-xs font-semibold transition-colors ${
                active
                  ? "border-slate-900 bg-slate-900 text-white hover:bg-slate-900 hover:text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900"
                  : "border-slate-200/70 bg-slate-50 text-slate-600 hover:bg-primary-50/60 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300"
              }`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
              {label}
            </Button>
          );
        })}
      </div>
    </DesignCard>
  );
}
