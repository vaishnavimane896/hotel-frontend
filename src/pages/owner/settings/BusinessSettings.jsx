import { useForm } from "react-hook-form";
import { Briefcase } from "lucide-react";
import CurrencySection from "@/components/pages/owner/settings/business/CurrencySection";
import RegionalSection from "@/components/pages/owner/settings/business/RegionalSection";
import TaxSection from "@/components/pages/owner/settings/business/TaxSection";
import InvoiceSection from "@/components/pages/owner/settings/business/InvoiceSection";
import { ReceiptPreviewPanel } from "@/components/pages/owner/settings/business/ReceiptPreviewPanel";
import { BusinessSaveActions } from "@/components/pages/owner/settings/business/BusinessSaveActions";
import { navTabs, DEFAULT_VALUES } from "@/components/pages/owner/settings/business/businessSettingsConfig";
import SettingsSubNav from "@/components/pages/owner/settings/SettingsSubNav";
import { Hero } from "@/components/pages/owner/settings/settingsUi";
import { useEffect, useState } from "react";
import { useRestaurantProfile, useUpdateRestaurant } from "@/api/restaurantApi";
import { getErrorMessage } from "@/lib/api";

export default function BusinessSettings() {
  const [activeTab, setActiveTab] = useState("currency");
  const { register, handleSubmit, watch, control, reset, getValues, formState } =
    useForm({ defaultValues: DEFAULT_VALUES });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const restaurantQuery = useRestaurantProfile();
  const updateRestaurant = useUpdateRestaurant();
  const restaurant = restaurantQuery.data;
  const values = watch(); // eslint-disable-line react-hooks/incompatible-library -- react-hook-form watch() is intended here
  const isDirty = formState.isDirty && !saved;

  // the GST number lives on the restaurant profile (the public site and invoices use it)
  const gst = restaurant?.gst || "";
  useEffect(() => {
    if (restaurant) reset({ ...DEFAULT_VALUES, ...getValues(), taxNumber: gst });
  }, [gst]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (data) => {
    setError("");
    try {
      await updateRestaurant.mutateAsync({ gst: (data.taxNumber || "").trim() });
      setSaved(true);
      reset(data);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-5">
    <Hero
      icon={Briefcase}
      art={Briefcase}
      title="Business Settings"
      subtitle="Configure currency, GST compliance, invoice numbering, and printed receipts."
    />
    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Section Sub-Navigation Bar & Save Action */}
      <SettingsSubNav
        tabs={navTabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        rightActions={<BusinessSaveActions saved={saved} isDirty={isDirty} />}
      />

      {/* Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* LEFT: Configuration Forms */}
        <div className="lg:col-span-2 space-y-6">
          {(activeTab === "all" || activeTab === "currency") && <CurrencySection control={control} />}
          {(activeTab === "all" || activeTab === "regional") && <RegionalSection control={control} />}
          {(activeTab === "all" || activeTab === "tax") && <TaxSection control={control} register={register} watch={watch} />}
          {(activeTab === "all" || activeTab === "invoice") && <InvoiceSection control={control} register={register} />}
        </div>

        {/* RIGHT: Sticky Live Thermal Receipt Preview */}
        <ReceiptPreviewPanel
          values={values}
          restaurant={restaurant}
          isDirty={isDirty}
          onDiscard={() => reset({ ...DEFAULT_VALUES, taxNumber: gst })}
        />
      </div>
    </form>
    </div>
  );
}
