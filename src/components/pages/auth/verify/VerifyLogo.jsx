import { Store } from "lucide-react";

export function VerifyLogo({ className = "", iconBoxClassName = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <div className={`h-10 w-10 rounded-[8px] bg-primary flex items-center justify-center ${iconBoxClassName}`.trim()}>
        <Store className="h-5 w-5 text-white" />
      </div>
      <span className="font-mono text-sm tracking-wider uppercase font-semibold text-[#0f172a]">
        DINEFLOW
      </span>
    </div>
  );
}
