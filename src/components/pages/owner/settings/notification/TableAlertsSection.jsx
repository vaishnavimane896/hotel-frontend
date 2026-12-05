import { Table2, Armchair } from "lucide-react";
import { NotifySection, ToggleRow, NumberField } from "./NotifyUi";

export function TableAlertsSection({ control, register, className = "" }) {
  return (
    <NotifySection
      index={5}
      icon={Table2}
      art={Armchair}
      art2={Table2}
      title="Floor & Table Status Alerts"
      desc="Monitor table status changes."
      className={className}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ToggleRow control={control} name="notifyTableNeedsCleaning" title="Table Status Change" desc="Notify when table is seated/cleared" />
          <ToggleRow control={control} name="notifyTableIdleTooLong" title="Idle Seated Table Alert" desc="Alert for seated table beyond limit" />
        </div>
        <NumberField register={register} name="idleTableMinutes" label="Idle Table Trigger Limit (Minutes)" />
      </div>
    </NotifySection>
  );
}

export default TableAlertsSection;
