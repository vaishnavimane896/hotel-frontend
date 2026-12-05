import { useState } from "react";
import { Clock3, Flame, Heart, Info, ShoppingBag } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { Price } from "@/components/common/DishCard";
import { QtyStepper } from "@/components/pages/public/cart/panelUi";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicWishlist } from "@/hooks/public/usePublicWishlist";
import { usePublicUi } from "@/context/public/publicUiStore";
import { inr } from "@/lib/orderUtils";
import { cn } from "@/lib/utils";

const QUICK_NOTES = ["Less spicy", "Extra spicy", "No onion", "No garlic", "Less oil", "Extra sauce"];

function DishBody({ dish, more }) {
  const { openDish, closeDish, openPanel } = usePublicUi();
  const { add, qtyOf } = usePublicCart();
  const { has, toggle } = usePublicWishlist();
  const [qty, setQty] = useState(1);
  const [prefs, setPrefs] = useState([]);
  const [text, setText] = useState("");
  const saved = has(dish.id);
  const inCart = qtyOf(dish.id);
  const note = [...prefs, text.trim()].filter(Boolean).join(", ");
  const togglePref = (p) => setPrefs((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));
  const prep = dish.prepTime ? (/[a-z]/i.test(dish.prepTime) ? dish.prepTime : `${dish.prepTime} min`) : "";

  const addToCart = (thenCheckout) => {
    if (!add(dish, qty, note)) return;
    closeDish();
    openPanel(thenCheckout ? "checkout" : "cart");
  };

  return (
    <div className="grid max-h-[90vh] overflow-y-auto md:grid-cols-[0.9fr_1.1fr] md:overflow-hidden">
      <div className="relative aspect-[4/3] bg-muted md:aspect-auto md:min-h-[28rem]">
        <SmartImage src={dish.image} alt={dish.name} className={cn("size-full", !dish.available && "grayscale")} />
        {dish.badge && <Badge className="absolute left-3 top-3">{dish.badge}</Badge>}
      </div>

      <div className="flex flex-col md:max-h-[90vh]">
        <div className="flex-1 space-y-4 p-5 sm:p-6 md:overflow-y-auto">
          <div className="space-y-1.5 pr-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">{dish.categoryName}</p>
            <DialogTitle className="flex items-center gap-2 text-xl font-extrabold leading-tight">
              {dish.veg === true && <VegMark veg className="shrink-0" />}{dish.name}
            </DialogTitle>
            <Price dish={dish} className="[&>span:first-child]:text-xl" />
          </div>
          <DialogDescription className={cn("text-sm leading-relaxed", !dish.description && "sr-only")}>{dish.description || `${dish.name}, from our ${dish.categoryName} menu.`}</DialogDescription>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {prep && <Badge variant="outline" className="h-6 gap-1"><Clock3 />{prep}</Badge>}
            {dish.calories && <Badge variant="outline" className="h-6">{/[a-z]/i.test(dish.calories) ? dish.calories : `${dish.calories} kcal`}</Badge>}
            {dish.spicy && <Badge variant="outline" className="h-6 gap-1 text-red-700"><Flame />Spicy</Badge>}
            {dish.labels.filter((l) => !["Popular", "Chef's Special", "New", "Spicy"].includes(l)).map((l) => <Badge key={l} variant="secondary" className="h-6">{l}</Badge>)}
          </div>
          {dish.allergens.length > 0 && (
            <p className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
              <Info className="mt-0.5 size-4 shrink-0" /><span><span className="font-semibold">Contains:</span> {dish.allergens.join(", ")}</span>
            </p>
          )}

          {dish.available && (
            <div className="space-y-2.5">
              <p className="text-sm font-semibold">Any preferences?</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_NOTES.map((p) => (
                  <Button variant="unstyled" key={p} type="button" aria-pressed={prefs.includes(p)} onClick={() => togglePref(p)}
                    className={cn("rounded-full border px-3 py-1 text-xs font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", prefs.includes(p) ? "border-primary bg-secondary text-secondary-foreground" : "bg-card text-foreground/80 hover:border-primary/50")}>{p}</Button>
                ))}
              </div>
              <Textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={80} placeholder="Anything else for the kitchen? (optional)" aria-label="Special request" className="min-h-14 text-sm" />
            </div>
          )}

          {more.length > 0 && (
            <>
              <Separator />
              <div>
                <p className="mb-2 text-sm font-semibold">More from {dish.categoryName}</p>
                <ul className="grid grid-cols-3 gap-2">
                  {more.map((d) => (
                    <li key={d.id}>
                      <Button variant="unstyled" type="button" onClick={() => openDish(d)} className="group w-full text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                        <SmartImage src={d.image} alt={d.name} className="aspect-square w-full rounded-lg transition-opacity group-hover:opacity-90" />
                        <span className="mt-1 block truncate text-xs font-medium">{d.name}</span>
                        <span className="text-xs text-muted-foreground">{inr(d.price)}</span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="space-y-2 border-t bg-card p-4 sm:px-6">
          {inCart > 0 && dish.available && <p className="text-xs text-muted-foreground">{inCart} already in your cart</p>}
          {dish.available ? (
            <div className="flex items-center gap-3">
              <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} label={dish.name} className="h-10" />
              <Button onClick={() => addToCart(false)} className="h-10 flex-1 gap-2 rounded-full text-sm font-semibold"><ShoppingBag className="size-4" />Add · {inr(dish.price * qty)}</Button>
              <Button type="button" variant="outline" size="icon" aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save dish"} onClick={() => toggle(dish.id)} className="size-10 rounded-full">
                <Heart className={cn("size-4", saved && "fill-rose-500 text-rose-500")} />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Button disabled className="h-10 flex-1 rounded-full">Sold out right now</Button>
              <Button type="button" variant="outline" size="icon" aria-pressed={saved} aria-label={saved ? "Remove from saved" : "Save dish"} onClick={() => toggle(dish.id)} className="size-10 rounded-full"><Heart className={cn("size-4", saved && "fill-rose-500 text-rose-500")} /></Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Dish detail. Reads the dish live from the owner's menu, so a price change or "sold out" shows straight away. */
export default function DishDetailDialog() {
  const { dish: picked, closeDish } = usePublicUi();
  const { byId, dishes } = useCustomerMenu();
  const dish = picked ? byId.get(picked.id) || null : null;
  const more = dish ? dishes.filter((d) => d.category === dish.category && d.id !== dish.id && d.available).slice(0, 3) : [];

  return (
    <Dialog open={!!dish} onOpenChange={(o) => !o && closeDish()}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-hidden p-0 sm:max-w-3xl">
        {dish && <DishBody key={dish.id} dish={dish} more={more} />}
      </DialogContent>
    </Dialog>
  );
}
