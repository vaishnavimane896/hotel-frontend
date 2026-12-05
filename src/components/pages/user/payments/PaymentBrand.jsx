import { Banknote, CreditCard, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small logo tile for a payment method. Pure CSS/SVG so there are no image assets to host. */
export function BrandMark({ type, className }) {
  const base = "grid h-11 w-16 shrink-0 place-items-center rounded-lg";
  if (type === "visa") return <span className={cn(base, className)}><span className="text-xl font-black italic tracking-tight text-[#1a3d9c]">VISA</span></span>;
  if (type === "mastercard")
    return (
      <span className={cn(base, className)} aria-label="Mastercard">
        <span className="flex"><span className="size-7 rounded-full bg-[#eb001b]" /><span className="-ml-3 size-7 rounded-full bg-[#f79e1b] mix-blend-multiply" /></span>
      </span>
    );
  if (type === "upi")
    return <span className={cn(base, className)}><span className="text-lg font-black italic tracking-tighter text-slate-700">UP<span className="text-primary-500">I</span><span className="text-emerald-600">▸</span></span></span>;
  if (type === "rupay") return <span className={cn(base, className)}><span className="text-[15px] font-extrabold italic text-[#1b5e9e]">RuPay<span className="text-primary-500">›</span></span></span>;
  if (type === "card") return <span className={cn(base, "bg-primary-50 text-primary", className)}><CreditCard className="size-6" /></span>;
  if (type === "netbanking") return <span className={cn(base, "bg-sky-50 text-sky-600", className)}><Landmark className="size-6" /></span>;
  return <span className={cn(base, "bg-emerald-50 text-emerald-600", className)}><Banknote className="size-6" /></span>;
}

/** Tiny network row shown inside the card-number field. */
export function NetworkBadges({ active }) {
  const dim = (n) => (active && active !== n ? "opacity-30" : "opacity-100");
  return (
    <span className="flex items-center gap-2 transition-opacity" aria-hidden="true">
      <span className={cn("text-[13px] font-black italic text-[#1a3d9c] transition-opacity", dim("visa"))}>VISA</span>
      <span className={cn("flex transition-opacity", dim("mastercard"))}><span className="size-3.5 rounded-full bg-[#eb001b]" /><span className="-ml-1.5 size-3.5 rounded-full bg-[#f79e1b] opacity-90" /></span>
      <span className={cn("text-[12px] font-extrabold italic text-[#1b5e9e] transition-opacity", dim("rupay"))}>RuPay<span className="text-primary-500">›</span></span>
    </span>
  );
}

export const detectNetwork = (digits) => {
  if (/^4/.test(digits)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "mastercard";
  if (/^(60|65|81|82|508)/.test(digits)) return "rupay";
  return null;
};
