import {
  ShieldCheck,
  Lock,
  ClipboardList,
  Monitor,
  BarChart3,
  RotateCcw,
  Boxes,
  UserCog } from "lucide-react";
import { DesignSection, ToggleRow, SelectField } from "../DesignKit";
import { Label } from "@/components/ui/label";
import { SelectFieldOption } from "@/components/ui/select-field";

const PERMS = [
  { key: "accessPOS", title: "Access POS Register", desc: "Allow access to POS system.", icon: Monitor },
  { key: "viewReports", title: "View Financial Reports", desc: "Allow viewing sales and reports.", icon: BarChart3 },
  { key: "processRefunds", title: "Process Refunds & Returns", desc: "Allow refunds and order returns.", icon: RotateCcw },
  { key: "manageInventory", title: "Manage Inventory & Stock", desc: "Allow managing inventory.", icon: Boxes },
  { key: "editStaff", title: "Edit Staff Schedules & Accounts", desc: "Allow editing staff information.", icon: UserCog },
];

const ROLE_LABEL = { Manager: "Manager", Cashier: "Cashier", KitchenStaff: "Kitchen Staff" };

export function RolesPermissionMatrixSection({
  control,
  selectedRole,
  setSelectedRole,
  className = "" }) {
  return (
    <DesignSection
      index={2}
      icon={ShieldCheck}
      art={Lock}
      art2={ClipboardList}
      title="Roles & Access Permission Matrix"
      desc="Select a staff role to customize specific system access privileges."
      className={className}
    >
      <div className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <Label
            htmlFor="roleToEdit"
            className="text-[11px] font-extrabold uppercase tracking-wide text-foreground"
          >
            Select Role to Edit
          </Label>
          <div className="w-full sm:w-56">
            <SelectField
              id="roleToEdit"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              {Object.entries(ROLE_LABEL).map(([v, l]) => (
                <SelectFieldOption key={v} value={v}>
                  {l}
                </SelectFieldOption>
              ))}
            </SelectField>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-foreground">
            Permissions for {ROLE_LABEL[selectedRole]} Role
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {PERMS.map(({ key, title, desc, icon }) => (
              <ToggleRow
                key={`${selectedRole}-${key}`}
                control={control}
                name={`permissions.${selectedRole}.${key}`}
                icon={icon}
                iconTile
                title={title}
                desc={desc}
              />
            ))}
          </div>
        </div>
      </div>
    </DesignSection>
  );
}

export default RolesPermissionMatrixSection;
