import { Button } from "@/components/ui/button";

export function ToolButton({ icon: Icon, label, onClick, active }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`h-9 flex-1 gap-1.5 rounded-xl px-2 text-[11px] font-bold ${
        active
          ? "border-primary-300 bg-primary-50 text-primary"
          : "border-border bg-card text-slate-600 hover:bg-primary-50/50 hover:text-primary"
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
