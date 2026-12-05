import { Package, Boxes } from "lucide-react";
import { NotifySection, ToggleRow } from "./NotifyUi";

export function InventoryAlertsSection({ control, className = "" }) {
  return (
    <NotifySection
      index={7}
      icon={Package}
      art={Boxes}
      art2={Package}
      title="Stock Level & Sold-Out Dish Alerts"
      desc="Alert staff when ingredients reach low-stock thresholds."
      className={className}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ToggleRow control={control} name="notifyLowStock" title="Low Stock Reminder Alert" desc="Alert when an item reaches low stock level" />
        <ToggleRow control={control} name="notify86Item" title="Item Out / Sold Out Notice" desc="Broadcast alert when item is marked out of stock" />
      </div>
    </NotifySection>
  );
}

export default InventoryAlertsSection;
