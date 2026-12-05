import { Controller } from "react-hook-form";
import { UserCheck, Plus, Trash2, ShieldCheck } from "lucide-react";
import { DesignSection, SelectField } from "../DesignKit";
import { Button } from "@/components/ui/button";
import { SelectFieldOption } from "@/components/ui/select-field";

const TRIGGERS = [
  "Discount > 20%",
  "Order Voiding",
  "High Value Refund (> ₹5,000)",
  "Price Override",
  "Cash Drawer Open",
];

export function ManagerOverrideWorkflowsSection({
  control,
  approvalFields,
  appendApproval,
  removeApproval,
  className = "" }) {
  return (
    <DesignSection
      index={4}
      icon={UserCheck}
      title="Manager Overrides & Approval Workflows"
      desc="Define rules for actions that require manager approval."
      className={className}
      right={
        <Button variant="ghost"
          type="button"
          onClick={() =>
            appendApproval({
              triggerEvent: "High Value Refund (> ₹5,000)",
              requiredRole: "Store Owner",
              actionType: "PIN Entry" })
          }
          className="border-0 justify-start flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-bold text-white shadow-md shadow-primary-300/50 transition hover:brightness-105"
          style={{ background: "linear-gradient(180deg, #6090ff, #2d5bff)" }}
        >
          <Plus className="h-4 w-4" /> Add Approval Rule
        </Button>
      }
    >
      <div className="space-y-2.5">
        {approvalFields.length === 0 && (
          <p className="rounded-xl border border-dashed border-primary-200 bg-primary-50/40 py-5 text-center text-xs text-muted-foreground">
            No approval rules yet. Add one to require manager sign-off.
          </p>
        )}

        {approvalFields.map((field, index) => (
          <div
            key={field.id}
            className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-[36px_1fr_1fr_1fr_36px]"
          >
            <span className="hidden h-9 w-9 items-center justify-center rounded-lg border border-primary-200 bg-primary-50 text-primary-500 sm:flex">
              <ShieldCheck className="h-4 w-4" />
            </span>

            <Controller
              name={`approvalRules.${index}.triggerEvent`}
              control={control}
              render={({ field: f }) => (
                <SelectField value={f.value} onChange={f.onChange}>
                  {(TRIGGERS.includes(f.value) ? TRIGGERS : [f.value, ...TRIGGERS]).map((t) => (
                    <SelectFieldOption key={t} value={t}>
                      {t}
                    </SelectFieldOption>
                  ))}
                </SelectField>
              )}
            />

            <Controller name={`approvalRules.${index}.requiredRole`} control={control} render={({ field: f }) => (
<SelectField value={String(f.value ?? "")} onChange={f.onChange}>
              <SelectFieldOption value="Manager">Manager</SelectFieldOption>
              <SelectFieldOption value="Store Owner">Store Owner</SelectFieldOption>
              <SelectFieldOption value="Shift Lead">Shift Lead</SelectFieldOption>
            </SelectField>
)} />

            <Controller name={`approvalRules.${index}.actionType`} control={control} render={({ field: f }) => (
<SelectField value={String(f.value ?? "")} onChange={f.onChange}>
              <SelectFieldOption value="PIN Entry">PIN Entry</SelectFieldOption>
              <SelectFieldOption value="Remote Approval">Remote Approval</SelectFieldOption>
              <SelectFieldOption value="Biometric">Biometric Swipe</SelectFieldOption>
            </SelectField>
)} />

            <Button variant="ghost"
              type="button"
              aria-label="Remove approval rule"
              onClick={() => removeApproval(index)}
              className="border-0 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </DesignSection>
  );
}

export default ManagerOverrideWorkflowsSection;
