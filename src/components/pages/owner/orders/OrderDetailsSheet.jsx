import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { AlertTriangle, StickyNote, User, MapPin, CreditCard, Radio } from "lucide-react";
import {
  CANCELLABLE,
  NEXT_STATUS,
  isActive,
  isDelayed,
  orderBill,
} from "@/lib/orderUtils";
import { STATUS_STYLE, TYPE_META } from "./orderUi";
import { InfoTile } from "./orderDetails/InfoTile";
import { getOrderInfo } from "./orderDetails/orderDetailsHelpers";
import { OrderDetailsHeader } from "./orderDetails/OrderDetailsHeader";
import { OrderProgress } from "./orderDetails/OrderProgress";
import { OrderItemsBill } from "./orderDetails/OrderItemsBill";
import { OrderDetailsFooter } from "./orderDetails/OrderDetailsFooter";

/**
 * Order details modal — hotel version.
 * Shows only what staff need to act: where it goes, who it is for, allergies,
 * the items, the bill, and the next step (or a guarded cancel).
 */
export default function OrderDetailsSheet({
  order,
  open,
  onClose,
  onUpdateStatus,
  now: nowProp,
  startInCancel = false,
}) {
  const [initialNow] = useState(() => Date.now());
  const now = nowProp ?? initialNow;
  const [cancelling, setCancelling] = useState(false);
  const [reason, setReason] = useState("");

  // every time a (different) order is opened, reset the cancel flow
  useEffect(() => {
    setCancelling(Boolean(startInCancel) && open);
    setReason("");
  }, [order?.id, open, startInCancel]);

  if (!order) return null;

  const meta = TYPE_META[order.type];
  const st = STATUS_STYLE[order.status] || STATUS_STYLE.New;
  const bill = orderBill(order);
  const active = isActive(order);
  const cancelled = order.status === "Cancelled";
  const canCancel = CANCELLABLE.includes(order.status);
  const next = NEXT_STATUS[order.status];
  const delayed = isDelayed(order, now);
  const paid = order.payment?.startsWith("Paid");
  const info = getOrderInfo(order);

  const advance = () => {
    onUpdateStatus?.(order.id, next);
    if (next === "Completed") onClose();
  };
  const confirmCancel = () => {
    if (!reason) return;
    onUpdateStatus?.(order.id, "Cancelled", { cancelReason: reason });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="flex max-h-[92vh] w-full flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-2xl sm:max-w-lg">
        <div className={`h-1.5 w-full shrink-0 ${st.bar}`} />

        <OrderDetailsHeader
          order={order}
          meta={meta}
          now={now}
          active={active}
          cancelled={cancelled}
          delayed={delayed}
        />

        {/* ───────── Body ───────── */}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 pb-4">
          {/* Allergy is a safety item → always on top */}
          {order.allergy && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Allergy alert: {order.allergy}. Inform kitchen before cooking.
              </span>
            </div>
          )}

          {/* Cancelled banner */}
          {cancelled && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">
              Cancelled{order.cancelReason ? ` · ${order.cancelReason}` : ""}
            </div>
          )}

          {/* Who / where / how */}
          <div className="grid grid-cols-2 gap-2">
            <InfoTile icon={User} label="Guest" value={order.guestName} />
            <InfoTile icon={MapPin} label={info.label} value={info.value} />
            <InfoTile
              icon={CreditCard}
              label="Payment"
              value={
                order.payment === "Charge to Room" ? `Charge to Room ${order.room}` : order.payment
              }
            />
            <InfoTile icon={Radio} label="Received via" value={order.source} />
          </div>

          {order.type === "Delivery" && order.deliveryAddress && (
            <div className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs font-medium leading-snug text-sky-800">
              Delivery address: {order.deliveryAddress}
            </div>
          )}

          {!cancelled && <OrderProgress order={order} />}

          {/* Kitchen instructions */}
          {order.instructions && (
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-xs font-medium leading-snug text-amber-800">
              <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {order.instructions}
            </div>
          )}

          <OrderItemsBill order={order} bill={bill} paid={paid} />
        </div>

        {active && (
          <OrderDetailsFooter
            order={order}
            cancelling={cancelling}
            setCancelling={setCancelling}
            reason={reason}
            setReason={setReason}
            canCancel={canCancel}
            next={next}
            onAdvance={advance}
            onConfirmCancel={confirmCancel}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
