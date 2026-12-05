import { CalendarClock, Clock } from "lucide-react";
import { NotifySection, ToggleRow, InlineNumberField } from "./NotifyUi";

export function ReservationNotificationsSection({ control, register, className = "" }) {
  return (
    <NotifySection
      index={4}
      icon={CalendarClock}
      art={CalendarClock}
      art2={Clock}
      title="Reservation & Booking Alerts"
      desc="Alerts for guest table bookings and estimated wait times."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow control={control} name="notifyNewReservation" title="New Reservation Alert" desc="Instant alert for new booking" />
        <ToggleRow control={control} name="notifyReservationCancellation" title="Cancellation Notice" desc="Alert when a guest cancels" />
        <InlineNumberField register={register} name="reservationReminderHoursBefore" label="Automated SMS Reminder (Hours Before)" />
      </div>
    </NotifySection>
  );
}

export default ReservationNotificationsSection;
