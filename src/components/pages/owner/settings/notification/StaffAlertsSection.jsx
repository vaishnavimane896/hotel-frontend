import { Users, Clock } from "lucide-react";
import { NotifySection, ToggleRow } from "./NotifyUi";

export function StaffAlertsSection({ control, className = "" }) {
  return (
    <NotifySection
      index={8}
      icon={Users}
      art={Users}
      art2={Clock}
      title="Staff Shift & Clock-in Alerts"
      desc="Manage alerts for employee punch-in and overtime hours."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow control={control} name="notifyShiftStart" title="Shift Reminder" desc="Alert staff 15 minutes before shift start time" />
        <ToggleRow control={control} name="notifyShiftOvertime" title="Overtime Alert" desc="Alert when a staff member crosses overtime hours" />
      </div>
    </NotifySection>
  );
}

export default StaffAlertsSection;
