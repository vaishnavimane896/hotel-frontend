import { Heart, Plus, Star } from "lucide-react";
import { motion } from "motion/react";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { useUserStore } from "@/context/user/userDashboardStore";
import { inr } from "@/lib/userData";
import { cn } from "@/lib/utils";
import QtyStepper from "./QtyStepper";
import { Button } from "@/components/ui/button";

/** Heart toggle that sits on top of a dish photo. Shared by the menu and the dashboard. */
export function FavButton({ id, className }) {
  const fav = useUserStore((s) => s.favs.includes(id));
  const toggle = useUserStore((s) => s.toggleFav);
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.8 }}
      onClick={(e) => { e.stopPropagation(); toggle(id); }}
      aria-pressed={fav}
      aria-label={fav ? "Remove from favourites" : "Save to favourites"}
      className={cn("grid size-8 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      <motion.span key={String(fav)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="grid place-items-center">
        <Heart className={cn("size-4 transition-colors", fav ? "fill-primary text-primary" : "text-primary/80")} />
      </motion.span>
    </motion.button>
  );
}

/** "Add +" that turns into a quantity stepper once the dish is in the cart. */
export function AddButton({ dish, size = "md" }) {
  const qty = useUserStore((s) => s.cart[dish.id] || 0);
  const add = useUserStore((s) => s.addToCart);
  const setQty = useUserStore((s) => s.setQty);

  if (qty > 0) {
    return <QtyStepper size="sm" qty={qty} label={dish.name} onInc={() => add(dish.id, 1, { silent: true })} onDec={() => setQty(dish.id, qty - 1)} />;
  }
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      onClick={() => add(dish.id)}
      aria-label={`Add ${dish.name} to cart`}
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-primary font-bold text-white shadow-sm shadow-primary-500/25 transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        size === "sm" ? "h-8 px-3.5 text-xs" : "h-9 px-4 text-[13px]",
      )}
    >
      Add <Plus className="size-3.5" />
    </motion.button>
  );
}

const TAG_STYLE = {
  Bestseller: "bg-primary text-white",
  "Chef's Pick": "bg-slate-900/85 text-white",
};

function Available({ className }) {
  return (
    <span className={cn("pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm", className)}>
      <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />Available
    </span>
  );
}

function Rating({ dish }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
      <Star className="size-3.5 fill-amber-400 text-amber-400" />{dish.rating.toFixed(1)}
      <span className="font-normal text-slate-400">({dish.reviews})</span>
    </span>
  );
}

/** Menu dish card. `view="grid"` is the photo-on-top card; `view="list"` is a wide row. */
export default function DishCard({ dish, onOpen, index = 0, view = "grid" }) {
  const list = view === "list";
  const anim = { layout: true, initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, whileHover: { y: -3 }, transition: { duration: 0.3, delay: Math.min(index, 8) * 0.04 } };

  const photo = (
    <div className={cn("relative overflow-hidden bg-slate-100", list ? "h-28 w-36 shrink-0 rounded-2xl sm:h-32 sm:w-44" : "aspect-[16/10] rounded-t-3xl")}>
      <Button variant="unstyled" type="button" onClick={() => onOpen?.(dish)} aria-label={`View ${dish.name}`} className="absolute inset-0 block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <SmartImage src={dish.image} alt={dish.name} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
      </Button>
      <FavButton id={dish.id} className="absolute right-2.5 top-2.5" />
      {dish.tag ? <span className={cn("pointer-events-none absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold", TAG_STYLE[dish.tag] || TAG_STYLE.Bestseller)}>{dish.tag}</span> : null}
      {!list ? <Available className="absolute bottom-2.5 left-2.5" /> : null}
    </div>
  );

  const title = (
    <div className="flex items-center gap-1.5">
      <VegMark veg={dish.veg} className="size-3.5" />
      <Button variant="unstyled" type="button" onClick={() => onOpen?.(dish)} className="line-clamp-1 text-left text-[15px] font-bold text-foreground hover:text-primary focus-visible:outline-none focus-visible:underline">{dish.name}</Button>
    </div>
  );

  if (list) {
    return (
      <motion.article {...anim} className="group flex items-center gap-4 rounded-3xl border border-slate-200/70 bg-card p-2.5 pr-4 transition-shadow duration-300 hover:shadow-[0_16px_32px_-22px_rgba(60,30,0,0.4)]">
        {photo}
        <div className="min-w-0 flex-1">
          {title}
          <p className="mt-1 line-clamp-2 text-xs leading-[1.1rem] text-muted-foreground">{dish.desc}</p>
          <div className="mt-2 flex items-center gap-3"><Rating dish={dish} /><Available className="!bg-emerald-50 !shadow-none" /></div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2.5">
          <p className="text-lg font-extrabold tracking-tight text-foreground">{inr(dish.price)}</p>
          <AddButton dish={dish} />
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article {...anim} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-card transition-shadow duration-300 hover:shadow-[0_18px_36px_-22px_rgba(60,30,0,0.4)]">
      {photo}
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
        {title}
        <p className="mt-1.5 text-[17px] font-extrabold tracking-tight text-foreground">{inr(dish.price)}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
          <Rating dish={dish} />
          <AddButton dish={dish} />
        </div>
      </div>
    </motion.article>
  );
}
