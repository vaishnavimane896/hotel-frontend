import { ArrowLeft, ArrowRight, Building2, Globe, Mail, MapPin, Phone, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthField, BRAND_BTN } from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";

export default function RegisterStepRestaurantDetails({
  formData,
  handleChange,
  handleNext,
  handleBack,
}) {
  return (
    <form onSubmit={handleNext} className="space-y-3">
      <h3 className="text-xs font-bold uppercase tracking-wider text-primary-600">
        Restaurant Location
      </h3>

      <AuthField id="restaurantName" label="Restaurant Name" icon={Store}
        placeholder="The Golden Fork" value={formData.restaurantName}
        onChange={handleChange} required />

      <div className="grid gap-3 sm:grid-cols-2">
        <AuthField id="restaurantPhone" type="tel" label="Restaurant Phone" icon={Phone}
          placeholder="+91 20 1234 5678" value={formData.restaurantPhone}
          onChange={handleChange} required />
        <AuthField id="restaurantEmail" type="email" label="Restaurant Email" icon={Mail}
          placeholder="hello@goldenfork.com" value={formData.restaurantEmail}
          onChange={handleChange} required />
      </div>

      <AuthField id="address" label="Street Address" icon={MapPin}
        placeholder="123 Main Street" autoComplete="street-address"
        value={formData.address} onChange={handleChange} required />

      <div className="grid gap-3 sm:grid-cols-2">
        <AuthField id="city" label="City" icon={Building2} placeholder="Pune"
          value={formData.city} onChange={handleChange} required />
        <AuthField id="state" label="State" icon={MapPin} placeholder="Maharashtra"
          value={formData.state} onChange={handleChange} required />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <AuthField id="country" label="Country" icon={Globe} placeholder="India"
          value={formData.country} onChange={handleChange} required />
        <AuthField id="postalCode" label="Postal Code" placeholder="411018"
          autoComplete="postal-code" value={formData.postalCode}
          onChange={handleChange} required />
      </div>

      <div className="flex gap-3 pt-1">
        <Button type="button" variant="outline" onClick={handleBack}
          className="h-12 rounded-xl border-slate-200 bg-white px-5 text-sm">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Button type="submit" className={cn(BRAND_BTN, "group flex-1 uppercase tracking-wide")}>
          Next: Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </form>
  );
}
