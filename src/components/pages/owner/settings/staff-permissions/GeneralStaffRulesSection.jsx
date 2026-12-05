import { Users, Settings, CalendarCheck, KeyRound, CalendarClock } from "lucide-react";
import { DesignSection, ToggleRow, InlineNumberField } from "../DesignKit";

export function GeneralStaffRulesSection({ control, register, className = "" }) {
  return (
    <DesignSection
      index={1}
      icon={Users}
      art={Settings}
      art2={CalendarCheck}
      title="General Staff Rules & Shift Governance"
      desc="Set global rules for staff, automatic clock-in/out behavior, and basic staff privileges."
      className={className}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <ToggleRow
            control={control}
            name="requireManagerPinForVoid"
            icon={KeyRound}
            iconTile
            title="Require Manager PIN for Order Voids"
            desc="Staff must enter manager PIN to cancel or void orders."
          />
          <ToggleRow
            control={control}
            name="allowSelfScheduleView"
            icon={CalendarClock}
            iconTile
            title="Allow Staff Self-Schedule Access"
            desc="Staff can view and update their own work schedule."
          />
        </div>
        <InlineNumberField
          register={register}
          name="autoClockOutHours"
          label="Force Shift Auto-Clockout (Hours)"
          className="lg:w-1/2"
        />
      </div>
    </DesignSection>
  );
}

export default GeneralStaffRulesSection;
