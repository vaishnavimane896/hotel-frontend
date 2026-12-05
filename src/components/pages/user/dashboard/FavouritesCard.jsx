import { Heart, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import { AddButton } from "@/components/pages/user/menu/DishCard";
import { useUserStore } from "@/context/user/userDashboardStore";
import useUserDishes from "@/hooks/user/useUserDishes";
import { inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";
import Panel from "./Panel";

/** Top two saved dishes with one-tap add. Un-hearting a dish anywhere updates this list live. */
export default function FavouritesCard() {
  const favs = useUserStore((s) => s.favs);
  const { byId } = useUserDishes();
  const dishes = favs.map((id) => byId[id]).filter(Boolean).slice(0, 2);

  return (
    <Panel title="Your Favourites" icon={Heart} to={USER_PATHS.wishlist} className="h-full">
      {dishes.length ? (
        <ul className="space-y-2.5">
          <AnimatePresence initial={false}>
            {dishes.map((d) => (
              <motion.li key={d.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -16 }} className="flex items-center gap-3 rounded-2xl border border-primary-100 bg-[#f8fafc] p-2 transition-colors hover:bg-primary-50/60">
                <SmartImage src={d.image} alt={d.name} className="size-14 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-foreground">{d.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600">
                    <span className="font-bold text-foreground">{inr(d.price)}</span>
                    {d.rating > 0 ? <><Star className="size-3 fill-amber-400 text-amber-400" aria-hidden="true" />{d.rating.toFixed(1)}</> : null}
                  </p>
                </div>
                <AddButton dish={d} size="sm" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="grid place-items-center rounded-xl border border-dashed border-primary-200 px-4 py-8 text-center">
          <Heart className="size-7 text-primary/60" />
          <p className="mt-2 text-sm font-semibold text-foreground">No favourites yet</p>
          <p className="text-xs text-muted-foreground">Tap the heart on any dish to save it here.</p>
          <Link to={USER_PATHS.menu} className={cn(buttonVariants({ variant: "outline" }), "mt-3 h-8 rounded-lg border-primary-200 text-xs font-bold text-primary")}>Browse menu</Link>
        </div>
      )}
    </Panel>
  );
}
