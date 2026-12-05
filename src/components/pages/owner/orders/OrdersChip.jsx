import { Button } from "@/components/ui/button";

const Chip = ({ active, onClick, children, count, dot }) => (
  <Button variant="ghost"
    type="button"
    onClick={onClick}
    className={`h-auto justify-start inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
      active
        ? "border-primary bg-primary text-white shadow-sm shadow-primary-300/40"
        : "border-border bg-card text-slate-600 hover:border-primary-300 hover:text-primary-600"
    }`}
  >
    {dot && <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-card" : dot}`} />}
    {children}
    {count != null && (
      <span className={`rounded-full px-1.5 text-[10px] font-bold ${active ? "bg-white/25 text-white" : "bg-slate-100 text-muted-foreground"}`}>{count}</span>
    )}
  </Button>
);

export default Chip;
