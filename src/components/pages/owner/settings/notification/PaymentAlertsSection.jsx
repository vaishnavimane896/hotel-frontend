import { CreditCard, Banknote } from "lucide-react";
import { NotifySection, ToggleRow } from "./NotifyUi";

export function PaymentAlertsSection({ control, className = "" }) {
  return (
    <NotifySection
      index={6}
      icon={CreditCard}
      art={CreditCard}
      art2={Banknote}
      title="Payment & Settlement Alerts"
      desc="Triggers for payment status, refunds, and settlement events."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow control={control} name="notifyPaymentSuccess" title="Payment Success" desc="Confirm when a payment is received" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ToggleRow control={control} name="notifyPaymentFailed" title="Payment Failed" desc="Alert on failed payments or UPI issues" />
          <ToggleRow control={control} name="notifyRefundProcessed" title="Refund Processed" desc="Notify when a refund is initiated" />
        </div>
      </div>
    </NotifySection>
  );
}

export default PaymentAlertsSection;
