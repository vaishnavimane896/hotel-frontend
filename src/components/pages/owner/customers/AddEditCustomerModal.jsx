import * as React from "react";
import { motion } from "motion/react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DesignSelect } from "@/components/common/DesignForm";
import { User, Phone, Mail, Cake, Globe, Sparkles, CheckCircle2, Tag, Users } from "lucide-react";
import PageHeaderBanner from "@/components/common/PageHeaderBanner";
import FormSectionCard from "@/components/common/FormSectionCard";

export default function AddEditCustomerModal({
  open,
  onClose,
  customer,
  onSave,
  availableTags = [],
}) {
  const [prevCustomer, setPrevCustomer] = React.useState(customer);
  const [formData, setFormData] = React.useState(
    customer || {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      birthday: "",
      gender: "Male",
      preferredLanguage: "English",
      notes: "",
      status: "Active",
      customerType: "New",
      tags: [],
    },
  );
  const [formError, setFormError] = React.useState("");

  if (customer !== prevCustomer) {
    setPrevCustomer(customer);
    setFormData(
      customer || {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        birthday: "",
        gender: "Male",
        preferredLanguage: "English",
        notes: "",
        status: "Active",
        customerType: "New",
        tags: [],
      },
    );
  }

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTagToggle = (tagName) => {
    setFormData((prev) => {
      const currentTags = prev.tags || [];
      const exists = currentTags.includes(tagName);
      return {
        ...prev,
        tags: exists
          ? currentTags.filter((t) => t !== tagName)
          : [...currentTags, tagName],
      };
    });
  };

  const [saving, setSaving] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);
    const error = await onSave({ ...formData, firstName: formData.firstName.trim(), lastName: formData.lastName.trim(), phone: formData.phone.trim(), email: (formData.email || "").trim() });
    setSaving(false);
    if (typeof error === "string" && error) { setFormError(error); return; }
    onClose();
  };

  const submitForm = () => document.getElementById("customer-form")?.requestSubmit();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-card border border-border/80 shadow-2xl rounded-3xl">

        {/* Shared header banner — same as the other modals */}
        <PageHeaderBanner
          icon={User}
          title={customer?.id ? "Edit Customer Record" : "Register New Customer"}
          subtitle="Update personal profile fields and classifications below."
          badgeText={customer?.id ? "Editing" : "New Entry"}
          badgeVariant="outline"
          actionLabel="Save Customer"
          onAction={submitForm}
          showGradientBar={true}
          accentColor="#2d5bff"
        />

        {/* Scrollable form body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-h-[55vh] overflow-y-auto px-6 py-4"
        >
          <form id="customer-form" onSubmit={handleSubmit} className="space-y-4 text-xs">

            <FormSectionCard icon={Sparkles} label="Core Identity">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="firstName" className="text-xs font-semibold">First Name *</Label>
                  <Input id="firstName" value={formData.firstName} onChange={(e) => handleInputChange("firstName", e.target.value)} required placeholder="e.g. Alex" className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="lastName" className="text-xs font-semibold">Last Name *</Label>
                  <Input id="lastName" value={formData.lastName} onChange={(e) => handleInputChange("lastName", e.target.value)} required placeholder="e.g. Smith" className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="phone" className="text-xs font-semibold flex items-center gap-1">
                    <Phone className="h-3 w-3 text-muted-foreground" /> Phone *
                  </Label>
                  <Input id="phone" type="tel" value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} required minLength={7} placeholder="Mobile number" className="h-9 text-xs rounded-xl bg-background border-border/80 font-mono" />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email" className="text-xs font-semibold flex items-center gap-1">
                    <Mail className="h-3 w-3 text-muted-foreground" /> Email
                  </Label>
                  <Input id="email" type="email" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} placeholder="Email address" className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
              </div>
            </FormSectionCard>

            <FormSectionCard icon={Users} label="Demographics & Notes">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="space-y-1">
                  <Label htmlFor="birthday" className="text-xs font-semibold flex items-center gap-1">
                    <Cake className="h-3 w-3 text-muted-foreground" /> Birthday
                  </Label>
                  <Input id="birthday" type="date" value={formData.birthday || ""} onChange={(e) => handleInputChange("birthday", e.target.value)} className="h-9 text-xs rounded-xl bg-background border-border/80 font-mono" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Gender</Label>
                  <DesignSelect value={formData.gender || "Male"} onChange={(val) => handleInputChange("gender", val)} options={["Male", "Female", "Other"]} className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold flex items-center gap-1">
                    <Globe className="h-3 w-3 text-muted-foreground" /> Language
                  </Label>
                  <DesignSelect value={formData.preferredLanguage || "English"} onChange={(val) => handleInputChange("preferredLanguage", val)} options={["English", "Spanish", "French"]} className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="notes" className="text-xs font-semibold">Notes / Preferences</Label>
                <Input id="notes" value={formData.notes || ""} onChange={(e) => handleInputChange("notes", e.target.value)} placeholder="Allergies, seating style, custom info..." className="h-9 text-xs rounded-xl bg-background border-border/80" />
              </div>
            </FormSectionCard>

            <FormSectionCard icon={Tag} label="Segmentation & Status">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Status</Label>
                  <DesignSelect value={formData.status || "Active"} onChange={(val) => handleInputChange("status", val)} options={["Active", "Inactive", "Blocked"]} className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-semibold">Customer Type</Label>
                  <DesignSelect value={formData.customerType || "New"} onChange={(val) => handleInputChange("customerType", val)} options={["New", "Returning"]} className="h-9 text-xs rounded-xl bg-background border-border/80" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold flex items-center gap-1">
                  <Tag className="h-3 w-3 text-muted-foreground" /> Tags Selector
                </Label>
                <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-background border border-border/80">
                  {availableTags.map((tag) => {
                    const isSelected = (formData.tags || []).includes(tag.name);
                    return (
                      <motion.div key={tag.id} whileTap={{ scale: 0.95 }}>
                        <Button
                          type="button"
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          className={`h-7 text-[11px] px-3 rounded-xl transition-all ${
                            isSelected
                              ? "bg-primary hover:bg-primary-600 text-white shadow-md shadow-primary-500/30 border-transparent font-bold"
                              : "border-border/80 text-foreground hover:bg-primary-50"
                          }`}
                          onClick={() => handleTagToggle(tag.name)}
                        >
                          {isSelected && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {tag.name}
                        </Button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </FormSectionCard>
            {formError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{formError}</p>}
          </form>
        </motion.div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4.5 sm:py-5 bg-muted/40 border-t border-border/60 flex items-center justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" className="text-xs rounded-xl h-9 px-4" onClick={onClose}>
            Cancel
          </Button>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              form="customer-form"
              size="sm"
              disabled={saving}
              className="text-xs rounded-xl h-9 px-5 shadow-lg shadow-primary/20 font-medium bg-primary hover:bg-primary-600 text-white"
            >
              {saving ? "Saving..." : "Save Customer"}
            </Button>
          </motion.div>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}
