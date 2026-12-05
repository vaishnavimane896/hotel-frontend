import { Check } from "lucide-react";
import { VerifyLogo } from "./VerifyLogo";
import { BRAND_FEATURES } from "./verifyConfig";

/** Left hero banner (desktop only). */
export function VerifyBrandPanel() {
  return (
    <div className="hidden lg:flex lg:w-5/12 bg-[#f1f5f9] border-r border-[#e2e8f0] p-[80px] flex-col justify-between relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="z-10">
        <VerifyLogo iconBoxClassName="shadow-md" />
        <h1 className="mt-12 text-[48px] font-normal leading-[1.04] text-[#0f172a] tracking-tight">
          Manage your restaurant smarter.
        </h1>
        <p className="mt-6 text-[#64748b] text-[16px] leading-[1.6]">
          Everything you need to handle orders, staff, menus, and multiple
          branches in one architectural operating interface.
        </p>
      </div>

      <div className="z-10 space-y-6">
        {BRAND_FEATURES.map(({ title, text }) => (
          <div key={title} className="flex items-start gap-4">
            <div className="p-2 rounded-[8px] bg-card border border-[#e2e8f0] text-primary shrink-0">
              <Check className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#0f172a]">{title}</p>
              <p className="text-xs text-[#64748b] mt-1">{text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="z-10 font-mono text-xs text-[#64748b]">
        [ SINCE 2026 ] © DINEFLOW ARCHITECTURE
      </div>
    </div>
  );
}
