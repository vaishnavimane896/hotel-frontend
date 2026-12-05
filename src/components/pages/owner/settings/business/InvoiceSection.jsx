import { Controller } from "react-hook-form";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import SectionCard from "@/components/pages/owner/settings/SectionCard";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from "@/components/ui/select";

export default function InvoiceSection({ control, register }) {
  return (
    <SectionCard index="04" title="Invoice &amp; Receipts" desc="Customize receipt numbering, headers, and footer notes." art={FileText}>
<div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="invoicePrefix" className="text-xs font-medium">
              Invoice Prefix
            </Label>
            <Input
              id="invoicePrefix"
              className="h-9 text-xs"
              {...register("invoicePrefix")}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="numberFormat" className="text-xs font-medium">
              Numbering Format
            </Label>
            <Controller
              name="numberFormat"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger id="numberFormat" className="h-9 text-xs w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="padded">4 Digits (e.g. 0001)</SelectItem>
                    <SelectItem value="unpadded">Standard (e.g. 1)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="startNumber" className="text-xs font-medium">
              Starting Sequence
            </Label>
            <Input
              id="startNumber"
              type="number"
              className="h-9 text-xs"
              {...register("startNumber")}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="invoiceNotes" className="text-xs font-medium">
            Invoice Footer / Terms Note
          </Label>
          <Textarea
            id="invoiceNotes"
            rows={2}
            className="text-xs resize-none"
            {...register("invoiceNotes")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-border">
            <Label
              htmlFor="showTax"
              className="text-xs font-medium cursor-pointer"
            >
              Show Tax Breakdown on Receipt
            </Label>
            <Controller
              name="showTaxOnInvoice"
              control={control}
              render={({ field }) => (
                <Switch
                  id="showTax"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-border">
            <Label
              htmlFor="showLogo"
              className="text-xs font-medium cursor-pointer"
            >
              Print Restaurant Logo on Bill Header
            </Label>
            <Controller
              name="showLogoOnInvoice"
              control={control}
              render={({ field }) => (
                <Switch
                  id="showLogo"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </div>
        </div>
      </div>
</SectionCard>
  );
}