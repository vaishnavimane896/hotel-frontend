import { useEffect, useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import UserModal, { ModalDescription, ModalTitle } from "@/components/pages/user/shared/UserModal";
import { Button } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { useUserStore } from "@/context/user/userDashboardStore";
import { categoryLabel, inr } from "@/lib/userData";
import { cn } from "@/lib/utils";
import QtyStepper from "./QtyStepper";

/** Quick-view of one dish with quantity picker. Opens from any dish card. */
export default function DishDetailDialog({ dish, open, onOpenChange }) {
  const [qty, setQty] = useState(1);
  const add = useUserStore((s) => s.addToCart);
  const fav = useUserStore((s) => (dish ? s.favs.includes(dish.id) : false));
  const toggleFav = useUserStore((s) => s.toggleFav);

  // Every time a dish is opened, start again from 1.
  useEffect(() => { if (open) setQty(1); }, [open, dish?.id]);

  if (!dish) return null;

  const addToCart = () => {
    add(dish.id, qty);
    onOpenChange(false);
  };

  return (
    <UserModal open={open} onOpenChange={onOpenChange} bare size="lg">
        <div className="grid overflow-y-auto sm:grid-cols-[1fr_1.05fr]">
          <div className="relative aspect-[4/3] bg-primary-50 sm:aspect-auto sm:min-h-[22rem]">
            <SmartImage src={dish.image} alt={dish.name} className="absolute inset-0 h-full w-full" />
            {dish.tag ? <span className="absolute left-3 top-3 rounded-md bg-primary px-2 py-0.5 text-[11px] font-bold text-white">{dish.tag}</span> : null}
          </div>

          <div className="flex flex-col p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <VegMark veg={dish.veg} />
              {dish.veg ? "Vegetarian" : "Non-vegetarian"}
              <span className="text-slate-300">•</span>
              {categoryLabel(dish.category)}
            </div>
            <ModalTitle className="mt-2 text-2xl">{dish.name}</ModalTitle>
            <ModalDescription className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{dish.desc}</ModalDescription>

            <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              {dish.rating.toFixed(1)}
              <span className="font-normal text-slate-400">· {dish.reviews} reviews</span>
            </div>

            <p className="mt-4 text-3xl font-extrabold text-foreground">{inr(dish.price)}</p>

            <div className="mt-auto flex items-center gap-3 pt-6">
              <QtyStepper qty={qty} label={dish.name} onInc={() => setQty((q) => Math.min(30, q + 1))} onDec={() => setQty((q) => Math.max(1, q - 1))} />
              <Button size="lg" onClick={addToCart} className="h-10 flex-1 rounded-xl text-[13.5px] font-bold shadow-sm shadow-primary-500/25">
                <ShoppingCart className="size-4" />
                Add · {inr(dish.price * qty)}
              </Button>
              <Button
                variant="outline"
                size="icon-lg"
                onClick={() => toggleFav(dish.id)}
                aria-pressed={fav}
                aria-label={fav ? "Remove from favourites" : "Save to favourites"}
                className="size-10 rounded-xl border-primary-200"
              >
                <Heart className={cn("size-4", fav ? "fill-primary text-primary" : "text-primary")} />
              </Button>
            </div>
          </div>
        </div>
    </UserModal>
  );
}
