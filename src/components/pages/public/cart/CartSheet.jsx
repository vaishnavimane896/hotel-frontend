import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicUi } from "@/context/public/publicUiStore";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { inr, GST_RATE } from "@/lib/orderUtils";
import { cn } from "@/lib/utils";
import { PanelDialog, PanelEmpty, PanelHeader, QtyStepper } from "./panelUi";

/** Cart modal. Prices and availability are always read from the live menu. */
export default function CartSheet({ open, onOpenChange }) {
  const navigate = useNavigate();
  const { openPanel } = usePublicUi();
  const { items, setQty, remove, clear, subtotal, count, unavailable, removeUnavailable } = usePublicCart();
  const orderable = items.filter((l) => l.available);
  const orderableQty = orderable.reduce((n, l) => n + l.qty, 0);
  const gst = Math.round(subtotal * GST_RATE);

  return (
    <PanelDialog open={open} onOpenChange={onOpenChange}>
        <PanelHeader icon={ShoppingBag} title="Your cart" description={count ? `${count} item${count > 1 ? "s" : ""} ready to order` : "Nothing here yet"} />

        {items.length === 0 ? (
          <div className="flex-1 overflow-y-auto">
            <PanelEmpty icon={ShoppingBag} title="Your cart is empty" description="Browse the menu and add something you like.">
              <Button onClick={() => { onOpenChange(false); navigate(PUBLIC_MENU); }} className="rounded-full px-5">Browse menu</Button>
            </PanelEmpty>
          </div>
        ) : (
          <>
            {unavailable.length > 0 && (
              <div role="alert" className="flex items-start gap-3 border-b bg-amber-50 p-4 text-amber-900">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                <p className="flex-1 text-xs leading-relaxed">
                  {unavailable.length === 1 ? `${unavailable[0].name} is` : `${unavailable.length} items are`} sold out right now and won&apos;t be ordered.
                </p>
                <Button size="xs" variant="outline" onClick={removeUnavailable} className="shrink-0 bg-card">Remove</Button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto bg-secondary/30 p-4 sm:p-5">
              <ul className="space-y-3">
                {items.map((l) => (
                  <li key={l.key} className={cn("flex gap-3 rounded-2xl border bg-card p-3 shadow-sm", !l.available && "opacity-60")}>
                    <SmartImage src={l.image} alt={l.name} className="size-20 shrink-0 rounded-xl" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="flex items-start gap-1.5 text-sm font-bold text-foreground">
                            {l.veg === true && <VegMark veg className="shrink-0" />}<span className="line-clamp-2 leading-snug">{l.name}</span>
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">{inr(l.price)} each</p>
                        </div>
                        <Button type="button" variant="ghost" size="icon-xs" aria-label={`Remove ${l.name}`} onClick={() => remove(l.key)} className="-mr-1 -mt-1 shrink-0 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="size-3.5" /></Button>
                      </div>
                      {l.note && <p className="mt-1 line-clamp-1 rounded-md bg-secondary px-2 py-0.5 text-xs italic text-muted-foreground">&ldquo;{l.note}&rdquo;</p>}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        {l.available ? <QtyStepper value={l.qty} onChange={(n) => setQty(l.key, n)} label={l.name} /> : <Badge variant="outline">Sold out</Badge>}
                        <span className="text-sm font-extrabold tabular-nums">{inr(l.price * l.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0 space-y-2.5 border-t bg-card px-5 pb-3 pt-4">
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal ({orderableQty} {orderableQty === 1 ? "item" : "items"})</dt><dd className="font-medium tabular-nums">{inr(subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">GST (5%)</dt><dd className="tabular-nums text-muted-foreground">{inr(gst)}</dd></div>
                <div className="flex justify-between border-t pt-1.5 text-base font-extrabold"><dt>Total</dt><dd className="tabular-nums">{inr(subtotal + gst)}</dd></div>
              </dl>
              <Button disabled={!orderable.length} onClick={() => openPanel("checkout")} className="h-11 w-full rounded-full text-sm font-semibold shadow-md shadow-primary/20">Checkout<ArrowRight className="size-4" /></Button>
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" onClick={() => { onOpenChange(false); navigate(PUBLIC_MENU); }} className="h-7 text-xs">Add more items</Button>
                <Button variant="ghost" size="sm" onClick={clear} className="h-7 gap-1 text-xs text-muted-foreground hover:text-destructive"><Trash2 className="size-3.5" />Clear cart</Button>
              </div>
            </div>
          </>
        )}
    </PanelDialog>
  );
}
