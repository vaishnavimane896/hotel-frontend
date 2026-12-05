import { Clock3, Heart, Minus, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicWishlist } from "@/hooks/public/usePublicWishlist";
import { usePublicUi } from "@/context/public/publicUiStore";
import { cn } from "@/lib/utils";

export function Price({ dish, className }) {
  return (
    <span className={cn("flex items-baseline gap-1.5", className)}>
      <span className="text-base font-extrabold text-foreground">₹{dish.price}</span>
      {dish.mrp ? <span className="text-xs text-muted-foreground line-through">₹{dish.mrp}</span> : null}
    </span>
  );
}

/** "Add" button that turns into a − qty + stepper once the dish is in the cart. Disabled when sold out. */
export function AddControl({ dish, className }) {
  const { qtyOf, inc, dec } = usePublicCart();
  const qty = qtyOf(dish.id);

  if (!dish.available) {
    return <Button type="button" variant="outline" size="sm" disabled className={cn("h-8 rounded-full px-3 text-xs", className)}>Sold out</Button>;
  }
  if (qty > 0) {
    return (
      <div className={cn("inline-flex h-8 items-center rounded-full border border-primary/30 bg-secondary", className)}>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove one ${dish.name}`} onClick={() => dec(dish.id)} className="rounded-full text-primary hover:bg-primary/10"><Minus className="size-3.5" /></Button>
        <span className="min-w-5 text-center text-xs font-bold text-foreground" aria-live="polite">{qty}</span>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Add one more ${dish.name}`} onClick={() => inc(dish)} className="rounded-full text-primary hover:bg-primary/10"><Plus className="size-3.5" /></Button>
      </div>
    );
  }
  return (
    <Button type="button" size="sm" aria-label={`Add ${dish.name} to cart`} onClick={() => inc(dish)} className={cn("h-8 gap-1 rounded-full px-4 text-xs font-semibold", className)}>
      Add <Plus className="size-3.5" />
    </Button>
  );
}

export function HeartButton({ dish, className }) {
  const { has, toggle } = usePublicWishlist();
  const saved = has(dish.id);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${dish.name} from saved` : `Save ${dish.name}`}
      onClick={() => toggle(dish.id)}
      className={cn("rounded-full bg-card/90 shadow-sm hover:bg-card", className)}
    >
      <Heart className={cn("size-4", saved ? "fill-rose-500 text-rose-500" : "text-muted-foreground")} />
    </Button>
  );
}

function Meta({ dish }) {
  const bits = [dish.prepTime && { icon: Clock3, text: dish.prepTime.toString().match(/[a-z]/i) ? dish.prepTime : `${dish.prepTime} min` }, dish.spicy && { text: "Spicy" }].filter(Boolean);
  if (!bits.length) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-[11px] text-muted-foreground">
      {bits.map((b, i) => <span key={i} className="inline-flex items-center gap-1">{b.icon ? <b.icon className="size-3" /> : null}{b.text}</span>)}
    </p>
  );
}

/**
 * Customer dish card. layout: "grid" (default) | "list" | "compact".
 * Everything shown comes from the owner's menu; nothing is invented (no ratings, no fake sales numbers).
 */
export default function DishCard({ dish, layout = "grid", className }) {
  const { openDish } = usePublicUi();
  const open = () => openDish(dish);
  const soldOut = !dish.available;

  const image = (cls) => (
    <div className={cn("relative overflow-hidden bg-muted", cls)}>
      <SmartImage src={dish.image} alt={dish.name} className={cn("size-full transition-transform duration-500 group-hover:scale-105", soldOut && "grayscale")} />
      <Button variant="unstyled" type="button" onClick={open} aria-label={`View details for ${dish.name}`} className="absolute inset-0 z-[1] cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/60" />
      {dish.badge && !soldOut && <Badge className="absolute left-2.5 top-2.5 z-[2] h-5 px-2 text-[10px] font-semibold">{dish.badge}</Badge>}
      {soldOut && <span className="absolute inset-0 z-[2] flex items-center justify-center bg-background/60 text-xs font-bold uppercase tracking-wider text-foreground">Sold out</span>}
    </div>
  );
  const title = (
    <Button variant="unstyled" type="button" onClick={open} className="flex min-w-0 items-center gap-1.5 text-left text-sm font-bold leading-snug text-foreground outline-none hover:text-primary focus-visible:underline">
      {dish.veg === true && <VegMark veg className="shrink-0" />}<span className="truncate">{dish.name}</span>
    </Button>
  );

  if (layout === "compact") {
    return (
      <Card className={cn("group flex-row items-center gap-3 p-2.5", className)}>
        <div className="size-16 shrink-0 overflow-hidden rounded-lg">{image("size-full")}</div>
        <div className="min-w-0 flex-1">{title}<Price dish={dish} /></div>
        <AddControl dish={dish} />
      </Card>
    );
  }

  if (layout === "list") {
    return (
      <Card className={cn("group flex-col gap-0 overflow-hidden p-0 transition-shadow hover:shadow-md sm:flex-row", className)}>
        {image("aspect-[16/10] shrink-0 sm:aspect-auto sm:w-44")}
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            {title}
            <HeartButton dish={dish} className="-mr-1 -mt-1 shrink-0" />
          </div>
          {dish.description && <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">{dish.description}</p>}
          <Meta dish={dish} />
          <div className="mt-auto flex items-center justify-between pt-1"><Price dish={dish} /><AddControl dish={dish} /></div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn("group h-full gap-0 overflow-hidden p-0 transition-shadow hover:shadow-md", className)}>
      <div className="relative">
        {image("aspect-[4/3]")}
        <HeartButton dish={dish} className="absolute right-2.5 top-2.5 z-[3]" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        {title}
        {dish.description && <p className="line-clamp-2 min-h-8 text-xs leading-relaxed text-muted-foreground">{dish.description}</p>}
        <Meta dish={dish} />
        <div className="mt-auto flex items-center justify-between pt-2.5"><Price dish={dish} /><AddControl dish={dish} /></div>
      </div>
    </Card>
  );
}
