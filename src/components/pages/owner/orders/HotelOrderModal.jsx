import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Search, AlertTriangle, ConciergeBell, Trash2 } from "lucide-react";
import {
  ORDER_TYPES,
  PAYMENT_OPTIONS,
  SOURCE_BY_TYPE,
  busyTables,
  isTableBusy,
  inr,
  nextOrderId,
  nextToken,
  orderBill,
} from "@/lib/orderUtils";
import { TYPE_META } from "./orderUi";
import useDebouncedValue from "@/hooks/useDebouncedValue";

const Label = ({ children }) => (
  <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{children}</p>
);

const Pick = ({ active, disabled, onClick, children }) => (
  <Button variant="ghost"
    type="button"
    disabled={disabled}
    onClick={onClick}
    className={`h-auto rounded-full border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
      active
        ? "border-primary bg-primary text-white shadow-sm"
        : "border-border bg-card text-slate-600 hover:border-primary-300 hover:text-primary-600"
    }`}
  >
    {children}
  </Button>
);

/**
 * Hotel "New Order" form — Room Service / Dine In / Takeaway.
 * Only asks for what the kitchen & floor really need.
 */
export default function NewOrderModal({ open, onClose, orders, tables = [], menuItems = [], onCreate }) {
  const [type, setType] = React.useState("Room Service");
  const [room, setRoom] = React.useState("");
  const [table, setTable] = React.useState("");
  const [guests, setGuests] = React.useState(2);
  const [guestName, setGuestName] = React.useState("");
  const [payment, setPayment] = React.useState(PAYMENT_OPTIONS["Room Service"][0]);
  const [cart, setCart] = React.useState([]);
  const [cat, setCat] = React.useState("All");
  const [q, setQ] = React.useState("");
  const debouncedQ = useDebouncedValue(q);
  const [allergy, setAllergy] = React.useState("");
  const [instructions, setInstructions] = React.useState("");
  const [tried, setTried] = React.useState(false);

  const reset = () => {
    setType("Room Service"); setRoom(""); setTable(""); setGuests(2); setGuestName("");
    setPayment(PAYMENT_OPTIONS["Room Service"][0]); setCart([]); setCat("All"); setQ("");
    setAllergy(""); setInstructions(""); setTried(false);
  };
  const close = () => { reset(); onClose(); };

  const busy = React.useMemo(() => busyTables(orders), [orders]);
  const availableTables = React.useMemo(() => tables.filter((t) => t.status === "Available" && !isTableBusy(t, orders)), [tables, orders]);
  const categories = React.useMemo(() => ["All", ...new Set(menuItems.map((item) => item.categoryName || item.category).filter(Boolean))], [menuItems]);

  const changeType = (t) => {
    setType(t);
    setPayment(PAYMENT_OPTIONS[t][0]);
    setTried(false);
  };

  const menu = menuItems.filter(
    (m) => m.isAvailable !== false && (cat === "All" || (m.categoryName || m.category) === cat) && m.name.toLowerCase().includes(debouncedQ.trim().toLowerCase()),
  );

  const add = (m) =>
    setCart((c) =>
      c.some((i) => i.id === m.id)
        ? c.map((i) => (i.id === m.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id: m.id, name: m.name, price: m.price, qty: 1 }],
    );
  const change = (id, d) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0));
  const qtyOf = (id) => cart.find((i) => i.id === id)?.qty || 0;

  const preview = { type, items: cart.map((i) => ({ ...i })) };
  const bill = orderBill(preview);

  const errors = {
    room: type === "Room Service" && !/^\d{3,4}$/.test(room.trim()) ? "Enter a valid room number (e.g. 305)" : "",
    table: type === "Dine In" && (!table || !availableTables.some((t) => t.id === table)) ? "Choose an available table" : "",
    name: type !== "Dine In" && !guestName.trim() ? "Guest name is required" : "",
    cart: cart.length === 0 ? "Add at least one dish" : "",
  };
  const valid = !Object.values(errors).some(Boolean);

  const submit = () => {
    setTried(true);
    if (!valid) return;
    const now = Date.now();
    onCreate({
      id: nextOrderId(orders),
      type,
      ...(type === "Room Service" ? { room: room.trim() } : {}),
      ...(type === "Dine In" ? {
        tableId: tables.find((t) => t.id === table)?.id,
        table: tables.find((t) => t.id === table)?.name || tables.find((t) => t.id === table)?.number || table,
        guests,
      } : {}),
      ...(type === "Takeaway" ? { token: nextToken(orders) } : {}),
      guestName: guestName.trim() || "Walk-in",
      source: SOURCE_BY_TYPE[type],
      payment,
      placedAt: now,
      // staff-entered orders go straight to the kitchen
      status: "Confirmed",
      allergy: allergy.trim() || undefined,
      instructions: instructions.trim() || undefined,
      items: cart.map((i) => ({ menuItemId: i.id, name: i.name, qty: i.qty, price: i.price, notes: [] })),
      history: [{ status: "New", at: now }, { status: "Confirmed", at: now }],
    });
    close();
  };

  const err = (k) => tried && errors[k] && <p className="mt-1 text-[11px] font-semibold text-rose-600">{errors[k]}</p>;
  const inputCls = "h-10 rounded-xl border-border bg-card text-sm shadow-none";

  return (
    <Dialog open={open} onOpenChange={(v) => !v && close()}>
      <DialogContent className="flex max-h-[92vh] w-full flex-col gap-0 overflow-hidden rounded-3xl border border-primary-100 bg-card p-0 shadow-2xl sm:max-w-3xl">
        <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-primary via-amber-400 to-primary-400" />
        <DialogHeader className="shrink-0 px-6 pb-3 pt-4 text-left">
          <div className="flex items-center gap-3 pr-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary">
              <ConciergeBell className="h-5 w-5" />
            </span>
            <div>
              <DialogTitle className="text-lg font-extrabold text-foreground">New Order</DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">Send an order straight to the kitchen.</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto px-6 pb-4 md:grid-cols-[1.15fr_1fr]">
          {/* ───── left: who / where / menu ───── */}
          <div className="space-y-4">
            <div>
              <Label>Channel</Label>
              <div className="grid grid-cols-3 gap-2">
                {ORDER_TYPES.filter((t) => t !== "Delivery").map((t) => {
                  const Icon = TYPE_META[t].icon;
                  return (
                    <Button variant="ghost"
                      key={t}
                      type="button"
                      onClick={() => changeType(t)}
                      className={`h-auto justify-start flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-bold transition ${
                        type === t ? "border-primary bg-primary-50 text-primary ring-1 ring-primary/30" : "border-border text-slate-600 hover:border-primary-200"
                      }`}
                    >
                      <Icon className="h-5 w-5" /> {t}
                    </Button>
                  );
                })}
              </div>
            </div>

            {type === "Room Service" && (
              <div>
                <Label>Room number</Label>
                <Input value={room} onChange={(e) => setRoom(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="e.g. 305" inputMode="numeric" className={inputCls} />
                {err("room")}
              </div>
            )}
            {type === "Dine In" && (
              <div>
                <Label>Table</Label>
                <div className="flex flex-wrap gap-1.5">
                  {tables.filter((t) => t.status !== "Out of Service" && t.status !== "Cleaning").map((t) => (
                    <Pick key={t.id} active={table === t.id} disabled={t.status !== "Available" || isTableBusy(t, orders) || busy.includes(t.id)} onClick={() => setTable(t.id)}>
                      {(t.number || t.name).replace("Table ", "T")}
                    </Pick>
                  ))}
                  {tables.length === 0 && <p className="text-xs text-slate-400">No tables added yet. Add tables in the Tables module.</p>}
                </div>
        <p className="mt-1 text-[10px] text-slate-400">Greyed tables are occupied, reserved, or unavailable.</p>
                {err("table")}
              </div>
            )}

            <div className="grid grid-cols-[1fr_auto] gap-3">
              <div>
                <Label>{type === "Dine In" ? "Guest name (optional)" : "Guest name"}</Label>
                <Input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Guest name" className={inputCls} />
                {err("name")}
              </div>
              {type === "Dine In" && (
                <div>
                  <Label>Guests</Label>
                  <div className="flex h-10 items-center gap-2 rounded-xl border border-border px-2">
                    <Button variant="ghost" type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="h-auto border-0 rounded-md p-1 hover:bg-slate-100"><Minus className="h-3.5 w-3.5" /></Button>
                    <span className="w-5 text-center text-sm font-bold">{guests}</span>
                    <Button variant="ghost" type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(20, g + 1))} className="h-auto border-0 rounded-md p-1 hover:bg-slate-100"><Plus className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
              )}
            </div>

            <div>
              <Label>Menu</Label>
              <div className="relative mb-2">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dish..." className={`${inputCls} pl-9`} />
              </div>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {categories.map((c) => (<Pick key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Pick>))}
              </div>
              <ul className="max-h-48 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-border">
                {menu.length === 0 && <li className="p-4 text-center text-xs text-slate-400">No dish found</li>}
                {menu.map((m) => (
                  <li key={m.id}>
                    <Button variant="ghost" type="button" onClick={() => add(m)} className="h-auto border-0 justify-start flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-primary-50/60">
                      <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">{m.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{inr(m.price)}</span>
                      {qtyOf(m.id) > 0 && <span className="rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">{qtyOf(m.id)}</span>}
                      <Plus className="h-4 w-4 text-primary" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ───── right: cart / notes / payment ───── */}
          <div className="space-y-4">
            <div>
              <Label>Order ({cart.reduce((s, i) => s + i.qty, 0)} items)</Label>
              <div className="rounded-xl border border-border bg-slate-50/60">
                {cart.length === 0 ? (
                  <p className="p-4 text-center text-xs text-slate-400">Tap a dish to add it</p>
                ) : (
                  <ul className="max-h-44 divide-y divide-slate-200/70 overflow-y-auto">
                    {cart.map((i) => (
                      <li key={i.id} className="flex items-center gap-2 px-3 py-2">
                        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">{i.name}</span>
                        <div className="flex items-center gap-1 rounded-lg border border-border bg-card">
                          <Button variant="ghost" type="button" aria-label="Decrease" onClick={() => change(i.id, -1)} className="h-auto border-0 p-1 hover:text-rose-600">{i.qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}</Button>
                          <span className="w-4 text-center text-xs font-bold">{i.qty}</span>
                          <Button variant="ghost" type="button" aria-label="Increase" onClick={() => change(i.id, 1)} className="h-auto border-0 p-1 hover:text-primary"><Plus className="h-3.5 w-3.5" /></Button>
                        </div>
                        <span className="w-14 text-right font-mono text-xs font-bold">{inr(i.price * i.qty)}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {cart.length > 0 && (
                  <div className="space-y-1 border-t border-slate-200/70 px-3 py-2 text-[11px] text-muted-foreground">
                    <div className="flex justify-between"><span>Subtotal</span><span className="font-mono">{inr(bill.subtotal)}</span></div>
                    {bill.service > 0 && <div className="flex justify-between"><span>Service charge (10%)</span><span className="font-mono">{inr(bill.service)}</span></div>}
                    <div className="flex justify-between"><span>GST (5%)</span><span className="font-mono">{inr(bill.gst)}</span></div>
                    <div className="flex justify-between border-t border-dashed border-slate-300 pt-1.5 text-sm font-extrabold text-foreground"><span>Total</span><span className="font-mono text-primary">{inr(bill.total)}</span></div>
                  </div>
                )}
              </div>
              {err("cart")}
            </div>

            <div>
              <Label>Payment</Label>
              <div className="flex flex-wrap gap-1.5">
                {PAYMENT_OPTIONS[type].map((p) => (<Pick key={p} active={payment === p} onClick={() => setPayment(p)}>{p}</Pick>))}
              </div>
            </div>

            <div>
              <Label>Allergy (optional)</Label>
              <div className="relative">
                <AlertTriangle className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-rose-400" />
                <Input value={allergy} onChange={(e) => setAllergy(e.target.value)} placeholder="e.g. Nut allergy" className={`${inputCls} pl-9`} />
              </div>
            </div>
            <div>
              <Label>Kitchen instructions (optional)</Label>
              <Input value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="e.g. Less spicy, serve starters first" className={inputCls} />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-3">
          <p className="text-sm font-bold text-slate-700">Total <span className="ml-1 font-mono text-base text-primary">{inr(bill.total)}</span></p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={close} className="h-10 rounded-xl text-xs font-bold">Cancel</Button>
            <Button type="button" onClick={submit} className="h-10 rounded-xl bg-primary px-5 text-xs font-bold text-white shadow-md shadow-primary-300/50 hover:bg-primary-600">Place Order</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
