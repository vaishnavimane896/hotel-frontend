import {
  Building2,
  Mail,
  MapPin,
  Phone,
  Upload,
  User,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormField, SelectField } from "@/components/pages/owner/profile/ProfileFields";
import SectionCard from "@/components/pages/owner/profile/ProfileSectionCard";
import { getErrorMessage } from "@/lib/api";
import { motion } from "motion/react";

export default function ProfilePersonalTab({
  business,
  logoPicker,
  personal,
  restaurantLogo,
  saveBusiness,
  savePersonal,
  setFormError,
  updateRestaurant,
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <SectionCard
        icon={User}
        title="Personal Information"
        subtitle="Manage your basic details, contact information and preferences."
        section={personal}
        onSave={savePersonal}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField label="First Name" icon={User} {...personal.bind("firstName")} />
          <FormField label="Last Name" icon={User} {...personal.bind("lastName")} />
          <FormField label="Display Name" icon={User} {...personal.bind("displayName")} />
          <FormField label="Email Address" icon={Mail} type="email" {...personal.bind("email")} disabled />
          <FormField label="Phone Number" icon={Phone} {...personal.bind("phone")} />
          <FormField label="Location" icon={MapPin} {...personal.bind("location")} />
          <FormField label="Date of Birth (Optional)" type="date" {...personal.bind("dob")} />
          <SelectField label="Gender (Optional)" options={["", "Male", "Female", "Prefer not to say"]} {...personal.bind("gender")} />
          <SelectField label="Language" options={["English (US)", "Hindi", "Marathi"]} {...personal.bind("language")} />
          <SelectField label="Time Zone" options={["Asia/Kolkata", "UTC", "America/New_York"]} {...personal.bind("timezone")} />
        </div>
      </SectionCard>

      <SectionCard
        icon={Building2}
        title="Restaurant / Business Information"
        subtitle="Update your restaurant details, contact information and location."
        section={business}
        onSave={saveBusiness}
      >
        {/* Logo upload */}
        <div className="mb-5 flex items-center gap-4 p-4 bg-primary-50/50 rounded-2xl border border-primary-100">
          <div className="h-14 w-14 overflow-hidden rounded-xl bg-primary-100 flex items-center justify-center text-primary border border-primary-200">
            {restaurantLogo ? <img src={restaurantLogo} alt="Restaurant logo" className="h-full w-full object-cover" /> : <Utensils className="h-6 w-6" />}
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-foreground mb-0.5">Restaurant Brand Logo</p>
            <p className="text-[11px] text-slate-400">Upload your logo (JPG, PNG, WebP, SVG). Max 2MB, square works best.</p>
            {logoPicker.error && <p role="alert" className="mt-1 text-[11px] font-medium text-rose-600">{logoPicker.error}</p>}
          </div>
          {restaurantLogo && (
            <Button type="button" variant="ghost" size="sm" onClick={() => updateRestaurant.mutate({ logo: "" }, { onError: (error) => setFormError(getErrorMessage(error)) })} className="shrink-0 text-xs font-bold text-red-500 hover:bg-red-50 hover:text-red-600">
              Remove
            </Button>
          )}
          <Button type="button" variant="outline" size="sm" onClick={logoPicker.pick} className="gap-2 text-xs rounded-xl border-primary-200 text-primary hover:bg-primary-50 hover:text-primary shrink-0">
            <Upload className="h-3.5 w-3.5" /> {restaurantLogo ? "Change Logo" : "Upload Logo"}
          </Button>
          {logoPicker.input}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Restaurant Name" icon={Building2} {...business.bind("name")} />
          <SelectField label="Business Type" options={["Fine Dining Restaurant", "Casual Dining", "Quick Service", "Cafe", "Bakery"]} {...business.bind("type")} />
          <FormField label="Phone Number" icon={Phone} {...business.bind("phone")} />
          <FormField label="Email" icon={Mail} type="email" {...business.bind("email")} />
          <FormField label="Website" {...business.bind("website")} />
          <FormField label="Address" icon={MapPin} span={2} {...business.bind("address")} />
          <FormField label="City" {...business.bind("city")} />
          <FormField label="State" {...business.bind("state")} />
          <FormField label="Country" {...business.bind("country")} />
          <FormField label="Pincode" {...business.bind("pincode")} />
          <FormField label="GST Number" {...business.bind("gst")} />
          <FormField label="FSSAI Number" {...business.bind("fssai")} />
        </div>
      </SectionCard>
    </motion.div>
  );
}
