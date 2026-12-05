import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Calendar,
  ExternalLink,
  Save,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import OrderTimeslotSection from "@/components/pages/owner/settings/business/OrderTimeslotSection";
import SectionCard from "@/components/pages/owner/settings/SectionCard";
import SettingsSubNav from "@/components/pages/owner/settings/SettingsSubNav";
import { Hero } from "@/components/pages/owner/settings/settingsUi";
import { useRestaurantProfile, useUpdateRestaurant } from "@/api/restaurantApi";
import { getErrorMessage } from "@/lib/api";
import { navTabs } from "@/components/pages/owner/settings/restaurant/restaurantSettingsConfig";
import useRestaurantForm from "@/components/pages/owner/settings/restaurant/hooks/useRestaurantForm";
import useRestaurantImages from "@/components/pages/owner/settings/restaurant/hooks/useRestaurantImages";
import useRestaurantActions from "@/components/pages/owner/settings/restaurant/hooks/useRestaurantActions";
import StoreIdentitySection from "@/components/pages/owner/settings/restaurant/StoreIdentitySection";
import VisualBrandingSection from "@/components/pages/owner/settings/restaurant/VisualBrandingSection";
import LocationContactSection from "@/components/pages/owner/settings/restaurant/LocationContactSection";

export default function RestaurantSettings() {
  const [activeTab, setActiveTab] = useState("identity");
  const { register, control } = useForm({
    defaultValues: {
      enableTimeslots: false,
      slotInterval: "30",
      maxOrdersPerSlot: "",
      leadTimeMinutes: "",
      timeslots: [],
    },
  });

  const query = useRestaurantProfile();
  const updateRestaurant = useUpdateRestaurant();
  const restaurant = query.data;
  const {
    form,
    setForm,
    legalName,
    setLegalName,
    message,
    setMessage,
    setField,
    cuisines,
    newCuisine,
    setNewCuisine,
    setCuisines,
  } = useRestaurantForm({ restaurant });

  // --- Upload Functionality State & Refs ---
  const {
    logoInputRef,
    coverInputRef,
    coverPreview,
    logoPreview,
    handleLogoChange,
    handleCoverChange,
    removeLogo,
    removeCover,
  } = useRestaurantImages({ form, setForm });
  // ----------------------------------------

  const { handleAddCuisine, handleRemoveCuisine, onSubmit } = useRestaurantActions({
    cuisines,
    form,
    newCuisine,
    setCuisines,
    setMessage,
    setNewCuisine,
    updateRestaurant,
  });

  return (
    <div className="w-full space-y-5">
      <Hero
        icon={Store}
        art={Store}
        title="Restaurant Settings"
        subtitle="Manage your storefront identity, branding, contact details, and weekly schedule."
      />
      {query.isError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{getErrorMessage(query.error)}</p>}
      {message && (
        <p role="status" className={`rounded-xl border p-3 text-sm ${message.type === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-700"}`}>{message.text}</p>
      )}
      <form onSubmit={onSubmit} className="space-y-5">
        {/* Section Sub-Navigation & Actions */}
        <SettingsSubNav
          tabs={navTabs}
          activeTab={activeTab}
          onChange={setActiveTab}
          rightActions={
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => window.open("/", "_blank", "noopener")}
                className="h-9 text-xs font-semibold rounded-xl border-primary-300 dark:border-slate-700 gap-1.5 bg-card dark:bg-slate-900 hover:bg-primary-50 shadow-2xs cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
                <span className="text-primary">Preview Store</span>
              </Button>
              <Button
                type="submit"
                disabled={updateRestaurant.isPending || query.isLoading}
                className="bg-primary hover:bg-[#1a40e6] text-white gap-1.5 h-9 px-4 rounded-xl font-bold shadow-xs text-xs transition-all cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save Configuration</span>
              </Button>
            </>
          }
        />

        {/* 1. STORE PROFILE & IDENTITY */}
        {(activeTab === "all" || activeTab === "identity") && (
          <StoreIdentitySection
            cuisines={cuisines}
            form={form}
            handleAddCuisine={handleAddCuisine}
            handleRemoveCuisine={handleRemoveCuisine}
            legalName={legalName}
            newCuisine={newCuisine}
            setField={setField}
            setLegalName={setLegalName}
            setNewCuisine={setNewCuisine}
         />
        )}

        {/* 2. MODERN E-COMMERCE BRAND MEDIA ASSETS */}
        {(activeTab === "all" || activeTab === "branding") && (
          <VisualBrandingSection
            coverInputRef={coverInputRef}
            coverPreview={coverPreview}
            handleCoverChange={handleCoverChange}
            handleLogoChange={handleLogoChange}
            logoInputRef={logoInputRef}
            logoPreview={logoPreview}
            removeCover={removeCover}
            removeLogo={removeLogo}
         />
        )}

        {/* 3. LOCATION & CONTACT INFO */}
        {(activeTab === "all" || activeTab === "location") && (
          <LocationContactSection form={form} setField={setField} />
        )}

        {/* 4. SUB-COMPONENT PASSED HOOK PROPS */}
        {(activeTab === "all" || activeTab === "timeslots") && (
          <OrderTimeslotSection control={control} register={register} />
        )}

        {/* 5. OPERATING HOURS */}
        {(activeTab === "all" || activeTab === "operating-hours") && (
          <SectionCard index="05" title="Opening Hours" desc="Your daily opening and closing time. It is shown on your public website." art={Calendar}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg">
              <div className="space-y-2">
                <Label htmlFor="openingTime" className="text-xs font-semibold text-slate-700 dark:text-slate-300">Opens at</Label>
                <Input id="openingTime" type="time" value={form.openingTime} onChange={setField("openingTime")} className="h-10 text-xs rounded-xl border-border dark:border-slate-800" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="closingTime" className="text-xs font-semibold text-slate-700 dark:text-slate-300">Closes at</Label>
                <Input id="closingTime" type="time" value={form.closingTime} onChange={setField("closingTime")} className="h-10 text-xs rounded-xl border-border dark:border-slate-800" />
              </div>
            </div>
          </SectionCard>
        )}
      </form>
    </div>
  );
}