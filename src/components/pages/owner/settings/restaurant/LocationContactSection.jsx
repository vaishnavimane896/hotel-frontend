import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin } from "lucide-react";
import SectionCard from "@/components/pages/owner/settings/SectionCard";

export default function LocationContactSection({
  form,
  setField,
}) {
  return (
    <SectionCard index="03" title="Location &amp; Contact Details" desc="Set your restaurant address, contact information, and operating area." art={MapPin}>
    <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Store Contact Number
                      </Label>
                      <Input
                        id="phone"
                        value={form.phone}
                        onChange={setField("phone")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800 focus:ring-2 focus:ring-primary-500/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Support Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={setField("email")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800 focus:ring-2 focus:ring-primary-500/20 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Street Address
                    </Label>
                    <Input
                      id="address"
                      value={form.address}
                      onChange={setField("address")}
                      className="h-10 text-xs rounded-xl border-border dark:border-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="city"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        City
                      </Label>
                      <Input
                        id="city"
                        value={form.city}
                        onChange={setField("city")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="state"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        State
                      </Label>
                      <Input
                        id="state"
                        value={form.state}
                        onChange={setField("state")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Country
                      </Label>
                      <Input
                        id="country"
                        value={form.country}
                        onChange={setField("country")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="pincode"
                        className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        PIN Code
                      </Label>
                      <Input
                        id="pincode"
                        value={form.pincode}
                        onChange={setField("pincode")}
                        className="h-10 text-xs rounded-xl border-border dark:border-slate-800"
                      />
                    </div>
                  </div>
                </div>
    </SectionCard>
  );
}
