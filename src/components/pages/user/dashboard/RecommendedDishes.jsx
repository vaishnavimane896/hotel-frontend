import { Link } from "react-router-dom";
import { Plus, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import SmartImage from "@/components/common/SmartImage";
import { FavButton } from "@/components/pages/user/menu/DishCard";
import { useUserStore } from "@/context/user/userDashboardStore";
import useUserDishes from "@/hooks/user/useUserDishes";
import { inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import Panel from "./Panel";

/** Four suggested dishes: heart to save, "+" to add straight to the cart. */
export default function RecommendedDishes() {
  const add = useUserStore((s) => s.addToCart);
  const qtyOf = useUserStore((s) => s.cart);
  const { dishes: all, isLoading } = useUserDishes();
  const dishes = [...all].sort((a, b) => Number(b.popular) - Number(a.popular) || b.rating - a.rating).slice(0, 4);

  return (
    <Panel title="Recommended for You" icon={Sparkles} to={USER_PATHS.menu} className="h-full">
      {dishes.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">{isLoading ? "Loading the menu…" : "The menu is empty right now."}</p> : null}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        {dishes.map((d, i) => {
          const inCart = qtyOf[d.id] || 0;
          return (
            <motion.article key={d.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} transition={{ duration: 0.25, delay: 0.1 + i * 0.07 }} className="group overflow-hidden rounded-2xl border border-primary-100 bg-[#f8fafc] p-1.5 transition-shadow hover:shadow-[0_12px_24px_-14px_rgba(26,64,230,0.45)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-primary-50">
                <Link to={USER_PATHS.menu} aria-label={`${d.name} on the menu`} className="absolute inset-0">
                  <SmartImage src={d.image} alt={d.name} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <FavButton id={d.id} className="absolute right-2 top-2 size-7" />
              </div>
              <div className="px-2 pb-1.5 pt-2.5">
                <p className="truncate text-[13px] font-semibold text-foreground">{d.name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-extrabold leading-none text-foreground">{inr(d.price)}</p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ rotate: 90 }} whileTap={{ scale: 0.85 }}
                    onClick={() => add(d.id)}
                    aria-label={`Add ${d.name} to cart${inCart ? ` (${inCart} in cart)` : ""}`}
                    className="relative grid size-8 place-items-center rounded-full bg-primary text-white shadow-sm shadow-primary-500/30 transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <Plus className="size-4" strokeWidth={2.6} />
                    {inCart ? <span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-slate-900 text-[9px] font-bold ring-2 ring-white">{inCart}</span> : null}
                  </motion.button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Panel>
  );
}
