import { useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, CreditCard, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import UserModal, { ModalDescription, ModalTitle, TONES } from "@/components/pages/user/shared/UserModal";
import { useUserStore } from "@/context/user/userDashboardStore";
import { useCartSummary } from "@/hooks/user/useCartSummary";
import { inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";
import QtyStepper from "./QtyStepper";
import { usePlaceOrder } from "@/api/guestApi";

const Row = ({ label, value, className }) => (
  <div className={cn("flex items-center justify-between text-[13px]", className)}>
    <span className="text-muted-foreground">{label}</span>
    <span className="font-semibold tabular-nums text-foreground">{value}</span>
  </div>
);

/** Centred cart modal: items on the left, delivery progress / coupon / bill / pay on the right. */
export default function CartModal() {
  const navigate = useNavigate();
  const open = useUserStore((s) => s.cartOpen);
  const setOpen = useUserStore((s) => s.setCartOpen);
  const setQty = useUserStore((s) => s.setQty);
  const addToCart = useUserStore((s) => s.addToCart);
  const remove = useUserStore((s) => s.removeFromCart);
  const clear = useUserStore((s) => s.clearCart);
  const clearCartAfterOrder = useUserStore((s) => s.clearCart);
  const placeOrder = usePlaceOrder();
  const summary = useCartSummary();
  const [placed, setPlaced] = useState(null);

  // Forget the "order placed" screen shortly after the modal closes.
  useEffect(() => {
    if (open) return undefined;
    const t = setTimeout(() => setPlaced(null), 300);
    return () => clearTimeout(t);
  }, [open]);

  const goTo = (path) => { setOpen(false); navigate(path); };
  const view = placed ? "done" : summary.items.length ? "cart" : "empty";

  const submitOrder = () => placeOrder.mutate({ type: "Takeaway", items: summary.items.map((item) => ({ menuItemId: item.id, qty: item.qty })) }, { onSuccess: (order) => { clearCartAfterOrder(); setPlaced({ id: order.code, total: summary.total }); } });
  return (
    <UserModal open={open} onOpenChange={setOpen} bare size={view === "cart" ? "xl" : "sm"} className={view === "cart" ? "" : "sm:max-w-sm"}>
      <AnimatePresence mode="wait" initial={false}>
        {view === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="px-8 pb-8 pt-10 text-center">
            <ModalDescription className="sr-only">Your order was placed.</ModalDescription>
            <div className="relative mx-auto grid size-20 place-items-center">
              <motion.span className="absolute inset-0 rounded-full bg-emerald-200/70" initial={{ scale: 0.6, opacity: 0.9 }} animate={{ scale: 1.5, opacity: 0 }} transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }} />
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="relative grid size-20 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check className="size-10" strokeWidth={3} /></motion.span>
            </div>
            <ModalTitle className="mt-5 block text-xl">Thank you, order confirmed!</ModalTitle>
            <p className="mt-1.5 text-sm text-muted-foreground">Order <span className="font-bold text-foreground">{placed.id}</span> · {inr(placed.total)}</p>
            <div className="mt-6 flex flex-col gap-2">
              <Button onClick={() => goTo(USER_PATHS.home)} className="h-11 rounded-xl font-bold">Track my order <ArrowRight className="size-4" /></Button>
              <Button variant="outline" onClick={() => goTo(USER_PATHS.menu)} className="h-11 rounded-xl border-primary-200 font-semibold">Keep browsing</Button>
            </div>
          </motion.div>
        ) : view === "empty" ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-8 pb-8 pt-10 text-center">
            <span className="mx-auto grid size-20 place-items-center rounded-full bg-primary-100 text-primary"><ShoppingBag className="size-9" /></span>
            <ModalTitle className="mt-4 block">Your cart is empty</ModalTitle>
            <ModalDescription className="mt-1.5">Add a few dishes you love and they’ll show up here.</ModalDescription>
            <Button onClick={() => goTo(USER_PATHS.menu)} className="mt-6 h-11 rounded-xl px-6 font-bold">Browse menu</Button>
          </motion.div>
        ) : (
          <motion.div key="cart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-0 flex-1 flex-col overflow-y-auto md:overflow-hidden">
            <div className="flex items-center gap-3.5 border-b border-primary-100/80 bg-gradient-to-b from-primary-50/90 to-transparent px-6 pb-4 pt-6 pr-14">
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", TONES.orange)}><ShoppingBag className="size-5" /></span>
              <div>
                <ModalTitle>Your Cart</ModalTitle>
                <ModalDescription>{summary.count} item{summary.count > 1 ? "s" : ""} from DineFlow Bistro</ModalDescription>
              </div>
            </div>

            <div className="grid min-h-0 flex-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]">
              <div className="min-h-0 md:overflow-y-auto">
                <ul className="space-y-3 p-5">
                  <AnimatePresence initial={false}>
                    {summary.items.map((l) => (
                      <motion.li key={l.id} layout initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }} className="flex gap-3.5 rounded-2xl border border-primary-100 bg-card p-3 shadow-[0_1px_2px_rgba(120,60,10,0.04)]">
                        <SmartImage src={l.image} alt={l.name} className="size-20 shrink-0 rounded-xl" />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="flex items-center gap-1.5 truncate text-sm font-bold text-foreground"><VegMark veg={l.veg} className="size-3.5" />{l.name}</p>
                              <p className="text-xs text-muted-foreground">{inr(l.price)} each</p>
                            </div>
                            <Button type="button" variant="ghost" size="icon-sm" onClick={() => remove(l.id)} aria-label={`Remove ${l.name}`} className="rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="size-4" /></Button>
                          </div>
                          <div className="flex items-center justify-between">
                            <QtyStepper size="sm" qty={l.qty} label={l.name} onInc={() => addToCart(l.id, 1, { silent: true })} onDec={() => setQty(l.id, l.qty - 1)} />
                            <span className="text-[15px] font-extrabold tabular-nums text-foreground">{inr(l.lineTotal)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                  <li className="text-right"><Button type="button" variant="ghost" onClick={clear} className="h-auto p-0 text-xs font-semibold text-muted-foreground hover:bg-transparent hover:text-rose-600 dark:hover:bg-transparent">Clear cart</Button></li>
                </ul>
              </div>

              <div className="space-y-3.5 border-t border-primary-100 bg-primary-50/50 p-5 md:min-h-0 md:overflow-y-auto md:border-l md:border-t-0">
                <div className="space-y-1.5 rounded-xl bg-card p-3.5 ring-1 ring-primary-100">
                  <Row label="Subtotal" value={inr(summary.subtotal)} />
                  <Row label="GST (5%)" value={inr(summary.tax)} />
                  <div className="flex items-center justify-between border-t border-dashed border-primary-200 pt-2.5">
                    <span className="text-sm font-bold text-foreground">Total</span>
                    <span className="text-xl font-extrabold tabular-nums text-foreground">{inr(summary.total)}</span>
                  </div>
                </div>

                <p className="flex items-center gap-2 rounded-xl px-1 text-xs text-slate-600"><CreditCard className="size-4 shrink-0 text-primary" aria-hidden="true" />Pickup order · pay at the counter when you collect.</p>

                <Button onClick={submitOrder} disabled={placeOrder.isPending} className="h-12 w-full rounded-xl text-sm font-bold shadow-md shadow-primary-500/25">{placeOrder.isPending ? "Placing…" : `Place order · ${inr(summary.total)}`}</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </UserModal>
  );
}
