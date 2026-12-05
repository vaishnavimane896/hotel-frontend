import { Controller } from "react-hook-form";
import { Calculator } from "lucide-react";
import { Input } from "@/components/ui/input";
import SectionCard from "@/components/pages/owner/settings/SectionCard";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from "@/components/ui/select";

export default function TaxSection({ control, register, watch }) {
  const enableTax = watch("enableTax");

  return (
    <SectionCard index="03" title="Tax Infrastructure" desc="GST setup, registration number, and pricing inclusions." art={Calculator}>
<div className="space-y-5">
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
            enableTax
              ? "border-border bg-slate-50"
              : "border-border bg-card"
          }`}
        >
          <div>
            <p className="text-xs font-bold text-foreground">
              Enable GST / Tax Processing
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Calculate and print itemized tax during checkout.
            </p>
          </div>
          <Controller
            name="enableTax"
            control={control}
            render={({ field }) => (
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
        </div>

        {enableTax && (
          <div className="space-y-4 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="taxName" className="text-xs font-medium">
                  Tax Name Label
                </Label>
                <Input
                  id="taxName"
                  placeholder="e.g., GST"
                  className="h-9 text-xs"
                  {...register("taxName")}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="taxNumber" className="text-xs font-medium">
                  GSTIN Number
                </Label>
                <Input
                  id="taxNumber"
                  className="h-9 text-xs"
                  {...register("taxNumber")}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="defaultTaxRate" className="text-xs font-medium">
                  Default GST Rate (%)
                </Label>
                <Input
                  id="defaultTaxRate"
                  type="number"
                  step="0.1"
                  className="h-9 text-xs"
                  {...register("defaultTaxRate")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="taxMode" className="text-xs font-medium">
                  Pricing Inclusivity
                </Label>
                <Controller
                  name="taxMode"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger id="taxMode" className="h-9 text-xs w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="exclusive">
                          Tax Exclusive (added on top of menu price)
                        </SelectItem>
                        <SelectItem value="inclusive">
                          Tax Inclusive (included in menu price)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="splitTax" className="text-xs font-medium">
                  GST Split (CGST + SGST)
                </Label>
                <Input
                  id="splitTax"
                  placeholder="CGST 2.5%, SGST 2.5%"
                  className="h-9 text-xs"
                  {...register("splitTax")}
                />
              </div>
            </div>
          </div>
        )}
      </div>
</SectionCard>
  );
}