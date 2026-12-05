import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField } from "@/components/pages/owner/profile/ProfileFields";
import {
  Mail,
  MapPin,
  Pencil,
  Phone,
  Save,
  User,
} from "lucide-react";
import { useState } from "react";
import { validatePersonal } from "@/components/pages/owner/profile/profileConfig";

/** Quick-edit dialog opened from the hero "Edit Profile" button. */
export default function EditProfileDialog({ open, onClose, values, onSave }) {
  const [form, setForm] = useState(values);
  const [errors, setErrors] = useState({});

  const bind = (name) => ({
    value: form[name] ?? "",
    onChange: (v) => {
      setForm((f) => ({ ...f, [name]: v }));
      setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
    },
    error: errors[name],
  });

  const submit = () => {
    const e = validatePersonal(form);
    setErrors(e);
    if (Object.keys(e).length) return;
    onSave(form);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="w-full gap-0 overflow-hidden rounded-3xl border-0 bg-card p-0 shadow-2xl sm:max-w-lg">
        <DialogHeader className="bg-primary-500 px-6 pb-5 pt-6">
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-white">
            <Pencil className="h-4 w-4" /> Edit Profile
          </DialogTitle>
          <DialogDescription className="text-xs text-white/80">
            Update your name, contact details and location.
          </DialogDescription>
        </DialogHeader>

        <div className="grid max-h-[60vh] grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2">
          <FormField label="First Name" icon={User} {...bind("firstName")} />
          <FormField label="Last Name" icon={User} {...bind("lastName")} />
          <FormField label="Display Name" icon={User} span={2} {...bind("displayName")} />
          <FormField label="Email Address" icon={Mail} type="email" span={2} {...bind("email")} disabled />
          <FormField label="Phone Number" icon={Phone} {...bind("phone")} />
          <FormField label="Location" icon={MapPin} {...bind("location")} />
        </div>

        <DialogFooter className="border-t border-slate-100 bg-slate-50/60 px-6 py-4">
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl border-border text-xs font-bold">
            Cancel
          </Button>
          <Button type="button" onClick={submit} className="gap-1.5 rounded-xl bg-primary text-xs font-bold text-white hover:bg-primary-600">
            <Save className="h-3.5 w-3.5" /> Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
