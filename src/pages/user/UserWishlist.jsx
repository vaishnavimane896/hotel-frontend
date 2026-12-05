import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { MotionPage } from "@/components/common/motion";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import SmartImage from "@/components/common/SmartImage";
import { AddButton, FavButton } from "@/components/pages/user/menu/DishCard";
import { useUserStore } from "@/context/user/userDashboardStore";
import useUserDishes from "@/hooks/user/useUserDishes";
import usePageTitle from "@/lib/usePageTitle";
import { inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

/** /dashboard/user/wishlist: dishes the customer has hearted. */
export default function UserWishlist() {
  usePageTitle("My favourites");
  const favs = useUserStore((s) => s.favs);
  const { byId, isLoading } = useUserDishes();
  const dishes = favs.map((id) => byId[id]).filter(Boolean);

  return (
    <MotionPage className="space-y-5">
      <PageHeader crumb="Favourites" title="Your" accent="Favourites" subtitle="Dishes you saved. Tap the heart anywhere to add more." />
      {dishes.length === 0 ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-primary-200 bg-card px-4 py-16 text-center">
          <Heart className="size-9 text-primary/60" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-foreground">{isLoading ? "Loading…" : "No favourites yet"}</p>
          <Link to={USER_PATHS.menu} className={cn(buttonVariants(), "mt-4 h-10 rounded-xl px-5 font-bold")}>Browse the menu</Link>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3 min-[520px]:grid-cols-2 xl:grid-cols-3">
          {dishes.map((d) => (
            <li key={d.id} className="relative flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-card p-3">
              <SmartImage src={d.image} alt={d.name} className="size-20 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-foreground">{d.name}</p>
                <p className="mt-0.5 text-sm font-extrabold text-foreground">{inr(d.price)}</p>
              </div>
              <FavButton id={d.id} className="size-8" />
              <AddButton dish={d} size="sm" />
            </li>
          ))}
        </ul>
      )}
    </MotionPage>
  );
}
