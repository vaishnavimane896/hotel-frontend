import { Bell, Settings } from "lucide-react";
import { NotifySection, ToggleRow, TimeSelect } from "./NotifyUi";

export function GeneralNotificationSection({ control, register, className = "" }) {
  return (
    <NotifySection
      index={1}
      icon={Bell}
      art={Bell}
      art2={Settings}
      title="General Notification & Quiet Hours"
      desc="Manage default alert behavior and silent hours for restaurant alerts."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow
          control={control}
          name="enableNotifications"
          title="Global Alert Engine"
          desc="Enable or disable the master alert engine. (SMS, email and push across all modules)"
        />
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <ToggleRow
            control={control}
            name="quietHoursEnabled"
            title="Enable Quiet Hours"
            desc="Mute non-urgent alerts."
            className="h-full"
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TimeSelect register={register} name="quietHoursStart" label="Quiet Start" />
            <TimeSelect register={register} name="quietHoursEnd" label="Quiet End" />
          </div>
        </div>
      </div>
    </NotifySection>
  );
}

export default GeneralNotificationSection;
