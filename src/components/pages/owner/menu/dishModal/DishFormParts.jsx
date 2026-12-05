import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const INPUT_BASE =
  "h-10 text-xs rounded-xl border-border dark:border-slate-800 bg-card dark:bg-slate-900 shadow-sm";

/** Card used by every section of the dish form. */
export function DishFormSection({ icon: Icon, title, titleClassName, children }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
      <h3
        className={`text-[10px] font-bold uppercase tracking-wider ${titleClassName} flex items-center gap-1.5`}
      >
        <Icon className="h-3.5 w-3.5" /> {title}
      </h3>
      {children}
    </div>
  );
}

/** Label + control wrapper. */
export function DishField({ label, children }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</Label>
      {children}
    </div>
  );
}

/** Input with the shared dish-form styling. */
export function DishInput({ className = "", ...props }) {
  return <Input className={`${INPUT_BASE} ${className}`.trim()} {...props} />;
}
