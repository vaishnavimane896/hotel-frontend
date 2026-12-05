import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock3, Info, MapPin, ShoppingBag } from "lucide-react";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import usePrefill from "@/hooks/public/usePrefill";
import { usePublicOrders } from "@/hooks/public/usePublicOrders";
import { useDineInTable } from "@/hooks/public/useDineInTable";
import { usePublicUi } from "@/context/public/publicUiStore";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { getErrorMessage, getFieldErrors } from "@/lib/api";
import { useBusiness } from "@/hooks/public/useBusiness";
import { GUEST_PAYMENT, orderBill } from "@/lib/orderUtils";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { PanelEmpty } from "../panelUi";
import { CHANNELS, PICKUP, PAY_COPY, phoneDigits } from "./checkoutConfig";
import { Field, Choice } from "./CheckoutField";
import { CheckoutSuccess } from "./CheckoutSuccess";
import { DineInSection } from "./DineInSection";
import { CheckoutOrderSummary } from "./CheckoutOrderSummary";

export function CheckoutForm({ onClose }) {
  const navigate = useNavigate();
  const { openPanel } = usePublicUi();
  const { items, setQty, clear } = usePublicCart();
  const { freeTables, tablesLoading, placeOrder, placing } = usePublicOrders({ withTables: true });
  const { table: qrTable, ref: qrRef, unknown: qrUnknown, clear: clearQrTable } = useDineInTable();
  const [, setProfile] = usePersistentCollection("user-profile", {});
  const prefill = usePrefill();
  const { status } = useBusiness();

  const lines = useMemo(() => items.filter((l) => l.available), [items]);
  const [type, setType] = useState(qrTable ? "Dine In" : "Takeaway");
  const [phone, setPhone] = useState(prefill.phone);
  const [address, setAddress] = useState(prefill.address);
  const [tableId, setTableId] = useState("");
  const [guests, setGuests] = useState(2);
  const [pickup, setPickup] = useState(PICKUP[0]);
  const [notes, setNotes] = useState("");
  const [tried, setTried] = useState(false);
  const [placed, setPlaced] = useState(null);
  const [serverError, setServerError] = useState("");
  const [serverFields, setServerFields] = useState({});
  const busy = placing;

  const bill = orderBill({ type, items: lines });
  const chosenTable = qrTable || freeTables.find((t) => t.id === tableId) || null;
  const errors = {
    phone: (type !== "Dine In" || phone.trim()) && phoneDigits(phone).length < 7 ? "Enter a valid mobile number" : "",
    table: type === "Dine In" && !chosenTable ? "Pick a table" : "",
    address: type === "Delivery" && address.trim().length < 10 ? "Enter your full delivery address" : "",
  };
  const hasError = Object.values(errors).some(Boolean);
  const show = (k) => (tried ? errors[k] : "") || serverFields[k] || "";

  const submit = async (e) => {
    e.preventDefault();
    setTried(true);
    setServerError("");
    setServerFields({});
    if (hasError || !lines.length || busy) return;
    const instructions = [type === "Takeaway" ? `Pickup: ${pickup}` : "", qrTable ? "Ordered via table QR" : "", notes.trim()].filter(Boolean).join(" · ");
    const payload = {
      type,
      items: lines.map((l) => ({ menuItemId: l.id, qty: l.qty, ...(l.note ? { notes: [l.note] } : {}) })),
      ...(type === "Dine In" ? { tableId: chosenTable.id, guests } : {}),
      ...(type === "Delivery" ? { deliveryAddress: address.trim() } : {}),
      ...(phoneDigits(phone) ? { phone: phoneDigits(phone) } : {}),
      ...(instructions ? { instructions } : {}),
    };
    try {
      const order = await placeOrder(payload);
      setProfile({ phone: phoneDigits(phone), address: address.trim() });
      clear();
      setPlaced(order);
    } catch (err) {
      setServerFields(getFieldErrors(err) || {});
      setServerError(getErrorMessage(err));
    }
  };

  if (placed) return <CheckoutSuccess order={placed} firstName={(prefill.name || "").split(" ")[0]} onClose={onClose} onTrack={() => openPanel("orders")} />;

  if (!lines.length) {
    return (
      <div className="p-6">
        <DialogTitle className="sr-only">Checkout</DialogTitle>
        <DialogDescription className="sr-only">Your cart is empty</DialogDescription>
        <PanelEmpty icon={ShoppingBag} title="Nothing to order yet" description="Add a few dishes from the menu, then come back to check out.">
          <Button onClick={() => { onClose(); navigate(PUBLIC_MENU); }} className="rounded-full px-5">Browse menu</Button>
        </PanelEmpty>
      </div>
    );
  }

  const channel = CHANNELS.find((c) => c.id === type);

  return (
    <form onSubmit={submit} noValidate className="grid max-h-[92vh] overflow-y-auto md:grid-cols-[1.2fr_1fr] md:overflow-hidden">
      <div className="space-y-5 p-5 sm:p-6 md:max-h-[92vh] md:overflow-y-auto">
        <div>
          <DialogTitle className="text-xl font-extrabold">Checkout</DialogTitle>
          <DialogDescription className="text-xs">Choose how you&apos;d like to enjoy your meal.</DialogDescription>
        </div>

        {status && !status.open && (
          <p role="status" className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <Info className="mt-0.5 size-4 shrink-0" />We&apos;re closed right now. You can still place your order and we&apos;ll start on it when we open. {status.text}.
          </p>
        )}

        <Tabs value={type} onValueChange={setType}>
          <TabsList className="grid h-auto w-full grid-cols-3 p-1 group-data-horizontal/tabs:h-auto">
            {CHANNELS.map(({ id, label, icon: Icon }) => (
              <TabsTrigger key={id} value={id} className="h-auto flex-col gap-1 py-2 text-xs font-semibold data-active:bg-primary data-active:text-primary-foreground">
                <Icon className="size-4" />{label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <p className="-mt-2 text-xs text-muted-foreground">{channel.hint}</p>

        <Field label={type === "Dine In" ? "Mobile number (optional)" : "Mobile number"} error={show("phone")} htmlFor="co-phone">
          <Input id="co-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="Your mobile number" aria-invalid={!!show("phone")} className="h-10" />
        </Field>

        {type === "Dine In" && (
          <DineInSection
            qrRef={qrRef}
            qrUnknown={qrUnknown}
            qrTable={qrTable}
            clearQrTable={clearQrTable}
            freeTables={freeTables}
            tablesLoading={tablesLoading}
            tableId={tableId}
            setTableId={setTableId}
            guests={guests}
            setGuests={setGuests}
            tableError={show("table")}
          />
        )}

        {type === "Takeaway" && (
          <Field label="Pickup time">
            <div className="flex flex-wrap gap-2">
              {PICKUP.map((p) => <Choice key={p} active={pickup === p} onClick={() => setPickup(p)}><Clock3 className="mr-1.5 inline size-3.5" />{p}</Choice>)}
            </div>
          </Field>
        )}

        {type === "Delivery" && (
          <Field label="Delivery address" error={show("address")} htmlFor="co-address">
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" />
              <Textarea id="co-address" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Flat / house no., building, street, landmark" aria-invalid={!!show("address")} className="min-h-20 pl-9 text-sm" />
            </div>
          </Field>
        )}

        <Field label="Notes for the kitchen (optional)" htmlFor="co-notes">
          <Textarea id="co-notes" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={160} placeholder="Allergies, spice level, cutlery…" className="min-h-14 text-sm" />
        </Field>

        <div className="flex items-start gap-3 rounded-xl border bg-muted/50 p-3">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">{GUEST_PAYMENT[type]}.</span> {PAY_COPY[type]} Online payment isn&apos;t available yet.</p>
        </div>
      </div>

      <CheckoutOrderSummary
        lines={lines}
        setQty={setQty}
        bill={bill}
        serverError={serverError}
        tried={tried}
        hasError={hasError}
        busy={busy}
      />
    </form>
  );
}
