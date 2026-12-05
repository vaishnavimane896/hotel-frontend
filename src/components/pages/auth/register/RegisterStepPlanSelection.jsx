import { ArrowLeft, Loader2, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuthField, BRAND_BTN } from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";

const RESTAURANT_TYPES = ["Restaurant", "Café", "Bar", "Cloud Kitchen", "Bakery", "Food Truck"];
const CURRENCIES = ["INR (₹)", "USD ($)", "EUR (€)", "GBP (£)", "AED (د.إ)"];
const TIME_ZONES = ["UTC+5:30 (IST)", "UTC+4 (GST)", "UTC+0 (GMT)", "UTC+1 (CET)", "UTC-5 (EST)", "UTC-8 (PST)"];

function SelectField({ id, label, value, options, onChange }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-[13px] font-semibold text-slate-700">
        {label}
      </Label>
      <Select value={value} onValueChange={(v) => onChange(id, v)}>
        <SelectTrigger
          id={id}
          className="w-full rounded-xl border-slate-200 bg-[#f6f7fc] text-sm data-[size=default]:h-11"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default function RegisterStepPlanSelection({
  formData,
  handleChange,
  handleSelectChange,
  handleCheckboxChange,
  handleSubmit,
  handleBack,
  isSubmitting,
}) {
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-xs font-bold uppercase tracking-wider text-primary-600">
        Restaurant Details
      </h3>

      <div className="grid gap-3 sm:grid-cols-2">
        <SelectField id="restaurantType" label="Restaurant Type"
          value={formData.restaurantType} options={RESTAURANT_TYPES}
          onChange={handleSelectChange} />
        <AuthField id="cuisineType" label="Cuisine Type" icon={UtensilsCrossed}
          placeholder="e.g. North Indian" value={formData.cuisineType}
          onChange={handleChange} required />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <SelectField id="currency" label="Currency" value={formData.currency}
          options={CURRENCIES} onChange={handleSelectChange} />
        <SelectField id="timeZone" label="Time Zone" value={formData.timeZone}
          options={TIME_ZONES} onChange={handleSelectChange} />
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-primary-50/70 p-4">
        <Checkbox
          id="agreedToTerms"
          checked={formData.agreedToTerms}
          onCheckedChange={(c) => handleCheckboxChange(!!c)}
          className="mt-0.5"
        />
        <Label htmlFor="agreedToTerms" className="cursor-pointer text-sm font-normal leading-snug text-slate-600">
          I agree to the{" "}
          <a href="#terms" className="font-semibold text-primary-600 hover:text-primary-800">Terms of Service</a>{" "}
          and{" "}
          <a href="#privacy" className="font-semibold text-primary-600 hover:text-primary-800">Privacy Policy</a>.
        </Label>
      </div>

      <div className="flex gap-3 pt-1">
        <Button type="button" variant="outline" onClick={handleBack} disabled={isSubmitting}
          className="h-12 rounded-xl border-slate-200 bg-white px-5 text-sm">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || !formData.agreedToTerms}
          className={cn(BRAND_BTN, "flex-1 uppercase tracking-wide")}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Creating account…
            </span>
          ) : (
            "Create Account"
          )}
        </Button>
      </div>
    </form>
  );
}
