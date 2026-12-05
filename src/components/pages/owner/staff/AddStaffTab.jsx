import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Camera, Plus, User, Briefcase, Mail, Phone, Building2, CalendarDays, CheckCircle2, Upload, Trash2, Pencil } from "lucide-react";
import PhotoEditorDialog from "@/components/common/PhotoEditorDialog";
import coverImg from "@/assets/hero-menu.jpg";
import { ROLE_OPTIONS, DEPARTMENTS, SHIFTS, roleDepartment } from "@/data/staffDesignData";
import {
  Panel,
  PanelHeader,
  Pill,
  UserAvatar,
  PrimaryButton,
  GhostButton,
  Stagger,
  Rise,
  roleTone,
  statusTone,
  tones,
  inputCls,
  selectTriggerCls,
} from "./staffUi";
import { Button } from "@/components/ui/button";

const Field = ({ id, label, required, error, children }) => (
  <div className="space-y-1.5">
    <Label htmlFor={id} className="text-xs font-semibold text-slate-700 dark:text-slate-300">
      {label} {required && <span className="text-rose-500">*</span>}
    </Label>
    {children}
    {error && <p role="alert" className="text-[11px] font-medium text-rose-600">{error}</p>}
  </div>
);

const emptyForm = {
  name: "", employeeId: "", email: "", phone: "", dob: "", gender: "",
  role: "", dept: "", joinDate: "", salary: "", shift: "", status: "Active",
};

export default function AddStaffTab({ onAddMember, onCancel, nextId = 1 }) {
  const [form, setForm] = React.useState(emptyForm);
  const [photo, setPhoto] = React.useState(null);
  // original picked file (kept so the photo can be re-edited) and file waiting in the editor
  const [sourceFile, setSourceFile] = React.useState(null);
  const [pendingPhoto, setPendingPhoto] = React.useState(null);
  const [errors, setErrors] = React.useState({});
  const fileRef = React.useRef(null);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const onInput = (e) => set(e.target.name)(e.target.value);
  const pickRole = (role) => setForm((f) => ({ ...f, role, dept: f.dept || roleDepartment[role] || "" }));

  const required = ["name", "employeeId", "email", "phone", "role", "dept", "joinDate"];
  const done = required.filter((k) => String(form[k]).trim()).length;
  const percent = Math.round((done / required.length) * 100);

  // Step 1: file picked -> open the editor instead of applying directly
  const pickPhoto = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((x) => ({ ...x, photo: "Photo must be 2MB or smaller." }));
      return;
    }
    setErrors((x) => ({ ...x, photo: undefined }));
    setSourceFile(file);
    setPendingPhoto(file);
  };

  // Step 2: edited (cropped / zoomed / rotated / filtered) photo applied
  const applyPhoto = (dataUrl) => {
    setPhoto(dataUrl);
    setPendingPhoto(null);
  };

  const removePhoto = () => {
    setPhoto(null);
    setSourceFile(null);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter the full name.";
    if (!form.employeeId.trim()) e.employeeId = "Enter an employee ID.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (!form.role) e.role = "Choose a role.";
    if (!form.dept) e.dept = "Choose a department.";
    if (!form.joinDate) e.joinDate = "Choose a join date.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const joined = new Date(form.joinDate).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
    onAddMember({
      id: form.employeeId.startsWith("#") ? form.employeeId : `#${form.employeeId}`,
      name: form.name.trim(),
      email: form.email,
      phone: form.phone,
      role: form.role,
      dept: form.dept,
      status: form.status,
      joined,
      avatarUrl: photo || "",
    });
    setForm(emptyForm);
    setPhoto(null);
    setSourceFile(null);
  };

  const rt = tones[roleTone[form.role] || "orange"];

  return (
    <Stagger>
      <form onSubmit={submit} noValidate className="grid gap-5 lg:grid-cols-[290px_1fr]">
        {/* ---- live preview ---- */}
        <Rise>
          <Panel className="overflow-hidden lg:sticky lg:top-4">
            <div className={`relative h-32 overflow-hidden bg-gradient-to-br ${rt.band}`}>
              <img src={coverImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <div className={`absolute inset-0 bg-gradient-to-br opacity-60 mix-blend-multiply ${rt.band}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 shadow-sm backdrop-blur">Profile preview</span>
            </div>
            <div className="-mt-14 px-5 pb-5 text-center">
              <div className="relative mx-auto h-28 w-28">
                <Button variant="ghost"
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  aria-label="Upload staff photo"
                  className="border-0 group relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-primary-50 to-amber-100 shadow-xl ring-4 ring-primary-200/60 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-primary-400 dark:border-slate-900 dark:from-slate-800 dark:to-slate-800"
                >
                  {photo ? <img src={photo} alt="Staff preview" className="h-full w-full object-cover" /> : form.name ? <UserAvatar name={form.name} size="h-full w-full" ring={false} /> : <User className="h-11 w-11 text-primary-300" />}
                  <span className="absolute inset-0 flex items-center justify-center bg-slate-900/50 opacity-0 transition group-hover:opacity-100"><Camera className="h-6 w-6 text-white" /></span>
                </Button>
                <Button variant="ghost"
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  aria-label="Change photo"
                  className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-primary text-white shadow-lg transition hover:scale-110 hover:brightness-105 dark:border-slate-900"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <Input ref={fileRef} type="file" accept="image/png,image/jpeg" onChange={pickPhoto} className="sr-only" tabIndex={-1} />
              <div className="mt-3 flex items-center justify-center gap-2">
                <Button variant="ghost" type="button" onClick={() => fileRef.current?.click()} className="h-auto justify-start inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1.5 text-xs font-bold text-primary-600 transition hover:bg-primary-100">
                  <Upload className="h-3.5 w-3.5" /> {photo ? "Change Photo" : "Upload Photo"}
                </Button>
                {photo && sourceFile && (
                  <Button variant="ghost" type="button" onClick={() => setPendingPhoto(sourceFile)} aria-label="Edit photo" title="Edit photo" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-600 transition hover:bg-primary-100">
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                )}
                {photo && (
                  <Button variant="ghost" type="button" onClick={removePhoto} aria-label="Remove photo" className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-rose-500 transition hover:bg-rose-100">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">JPG, PNG (Max 2MB)</p>
              {errors.photo && <p role="alert" className="mt-1 text-[11px] font-medium text-rose-600">{errors.photo}</p>}

              <h3 className="mt-4 truncate text-lg font-extrabold text-foreground dark:text-slate-100">{form.name || "New team member"}</h3>
              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
                <Pill tone={roleTone[form.role] || "stone"}>{form.role || "Role pending"}</Pill>
                <Pill tone={statusTone[form.status] || "stone"} dot>{form.status}</Pill>
              </div>

              <ul className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-3 text-left text-xs text-slate-600 dark:bg-slate-800/50 dark:text-slate-300">
                <li className="flex items-center gap-2 truncate"><Mail className="h-3.5 w-3.5 shrink-0 text-primary-500" />{form.email || "email address"}</li>
                <li className="flex items-center gap-2 truncate"><Phone className="h-3.5 w-3.5 shrink-0 text-primary-500" />{form.phone || "+91 00000 00000"}</li>
                <li className="flex items-center gap-2 truncate"><Building2 className="h-3.5 w-3.5 shrink-0 text-primary-500" />{form.dept || "Department"}</li>
                <li className="flex items-center gap-2 truncate"><CalendarDays className="h-3.5 w-3.5 shrink-0 text-primary-500" />{form.joinDate || "Join date"}</li>
              </ul>

              <div className="mt-4 text-left">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-muted-foreground">Profile completion</span>
                  <span className="flex items-center gap-1 text-primary-600">{percent === 100 && <CheckCircle2 className="h-3.5 w-3.5" />}{percent}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary-400 to-amber-400 transition-all duration-500" style={{ width: `${percent}%` }} />
                </div>
              </div>
            </div>
          </Panel>
        </Rise>

        {/* ---- form ---- */}
        <div className="space-y-5">
          <Rise>
            <Panel>
              <PanelHeader art="small" icon={User} tone="blue" title="Personal Information" subtitle="Basic details about the new team member." />
              <div className="grid gap-4 p-5 sm:grid-cols-2">
                <Field id="name" label="Full Name" required error={errors.name}>
                  <Input id="name" name="name" value={form.name} onChange={onInput} placeholder="e.g. Aarav Mehta" className={inputCls} />
                </Field>
                <Field id="employeeId" label="Employee ID" required error={errors.employeeId}>
                  <Input id="employeeId" name="employeeId" value={form.employeeId} onChange={onInput} placeholder={`e.g. STF${String(nextId).padStart(3, "0")}`} className={inputCls} />
                </Field>
                <Field id="email" label="Email Address" required error={errors.email}>
                  <Input id="email" name="email" type="email" value={form.email} onChange={onInput} placeholder="Email address" className={inputCls} />
                </Field>
                <Field id="phone" label="Phone Number" required error={errors.phone}>
                  <Input id="phone" name="phone" value={form.phone} onChange={onInput} placeholder="Phone number" className={inputCls} />
                </Field>
                <Field id="dob" label="Date of Birth">
                  <Input id="dob" name="dob" type="date" value={form.dob} onChange={onInput} className={inputCls} />
                </Field>
                <Field id="gender" label="Gender">
                  <Select value={form.gender || null} onValueChange={set("gender")}>
                    <SelectTrigger id="gender" className={selectTriggerCls}><SelectValue placeholder="Select gender" /></SelectTrigger>
                    <SelectContent>{["Female", "Male", "Other", "Prefer not to say"].map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
              </div>
            </Panel>
          </Rise>

          <Rise>
            <Panel>
              <PanelHeader art="small" icon={Briefcase} tone="orange" title="Employment Details" subtitle="Role, department and compensation." />
              <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
                <Field id="role" label="Role" required error={errors.role}>
                  <Select value={form.role || null} onValueChange={pickRole}>
                    <SelectTrigger id="role" className={selectTriggerCls}><SelectValue placeholder="Select role" /></SelectTrigger>
                    <SelectContent>{ROLE_OPTIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
                <Field id="dept" label="Department" required error={errors.dept}>
                  <Select value={form.dept || null} onValueChange={set("dept")}>
                    <SelectTrigger id="dept" className={selectTriggerCls}><SelectValue placeholder="Select department" /></SelectTrigger>
                    <SelectContent>{DEPARTMENTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
                <Field id="joinDate" label="Join Date" required error={errors.joinDate}>
                  <Input id="joinDate" name="joinDate" type="date" value={form.joinDate} onChange={onInput} className={inputCls} />
                </Field>
                <Field id="salary" label="Salary (₹)">
                  <Input id="salary" name="salary" type="number" min="0" value={form.salary} onChange={onInput} placeholder="Enter salary" className={inputCls} />
                </Field>
                <Field id="shift" label="Shift Timing">
                  <Select value={form.shift || null} onValueChange={set("shift")}>
                    <SelectTrigger id="shift" className={selectTriggerCls}><SelectValue placeholder="Select shift" /></SelectTrigger>
                    <SelectContent>{SHIFTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
                <Field id="status" label="Status">
                  <Select value={form.status} onValueChange={set("status")}>
                    <SelectTrigger id="status" className={selectTriggerCls}><SelectValue /></SelectTrigger>
                    <SelectContent>{["Active", "On Leave", "Inactive"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
              </div>
            </Panel>
          </Rise>

          <Rise className="flex justify-end gap-3">
            <GhostButton type="button" onClick={onCancel}>Cancel</GhostButton>
            <PrimaryButton type="submit"><Plus className="h-4 w-4" /> Create Staff</PrimaryButton>
          </Rise>
        </div>
      </form>

      {/* Photo editor: crop, zoom, rotate, flip, filters */}
      <PhotoEditorDialog
        open={!!pendingPhoto}
        file={pendingPhoto}
        onClose={() => setPendingPhoto(null)}
        onApply={applyPhoto}
      />
    </Stagger>
  );
}