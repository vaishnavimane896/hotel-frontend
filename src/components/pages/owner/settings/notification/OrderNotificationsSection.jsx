import { ShoppingBag, ClipboardList } from "lucide-react";
import { NotifySection, ToggleRow, NumberField } from "./NotifyUi";

export function OrderNotificationsSection({ control, register, className = "" }) {
  return (
    <NotifySection
      index={3}
      icon={ShoppingBag}
      art={ClipboardList}
      art2={ShoppingBag}
      title="Order Lifecycle Alerts"
      desc="Configure triggers for incoming, canceled, or prep-delayed orders."
      className={className}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ToggleRow control={control} name="notifyNewOrder" title="New Order Alert" desc="Notify on new incoming order" />
        <ToggleRow control={control} name="notifyOrderCanceled" title="Order Cancellation" desc="Alert on cancellations" />
        <ToggleRow control={control} name="notifyDelayedOrder" title="Prep Delay Alert" desc="Notify when KOT is late" />
        <NumberField register={register} name="delayedOrderThresholdMinutes" label="Prep Delay Threshold (Minutes)" />
      </div>
    </NotifySection>
  );
}

export default OrderNotificationsSection;
