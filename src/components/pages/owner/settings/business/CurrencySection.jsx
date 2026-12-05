import { Controller } from "react-hook-form";
import { IndianRupee, BadgeCheck } from "lucide-react";
import SectionCard from "@/components/pages/owner/settings/SectionCard";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from "@/components/ui/select";

export default function CurrencySection({ control }) {
  return (
    <SectionCard index="01" title="Currency &amp; Display" desc="All pricing, receipt colors, taxation, and the display name is standardized to match yours." art={IndianRupee}>
<div className="space-y-4">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card border border-emerald-200 text-emerald-600 font-bold text-sm">
              ₹
            </span>
            <div>
              <p className="text-xs font-bold text-foreground">
                Indian Rupee (INR)
              </p>
              <p className="text-[11px] text-muted-foreground">
                Locked as the base currency for this account
              </p>
            </div>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-card border border-emerald-200 px-2 py-1 rounded-full shrink-0">
            <BadgeCheck className="h-3 w-3" /> Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="position" className="text-xs font-medium">
              Symbol Position
            </Label>
            <Controller
              name="position"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger id="position" className="h-9 text-xs w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="before">
                      Before Amount (₹500)
                    </SelectItem>
                    <SelectItem value="after">After Amount (500₹)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="decimals" className="text-xs font-medium">
              Decimal Places
            </Label>
            <Controller
              name="decimals"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger id="decimals" className="h-9 text-xs w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0 (₹500)</SelectItem>
                    <SelectItem value="2">2 (₹500.00)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </div>
      </div>
</SectionCard>
  );
}