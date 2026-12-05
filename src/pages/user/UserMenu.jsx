import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, SearchX, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { MotionPage } from "@/components/common/motion";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import MenuStats from "@/components/pages/user/menu/MenuStats";
import CategoryPills from "@/components/pages/user/menu/CategoryPills";
import MenuFilters from "@/components/pages/user/menu/MenuFilters";
import MenuPagination from "@/components/pages/user/menu/MenuPagination";
import DishCard from "@/components/pages/user/menu/DishCard";
import DishDetailDialog from "@/components/pages/user/menu/DishDetailDialog";
import { useMenuFilters } from "@/hooks/user/useMenuFilters";
import { useCartSummary } from "@/hooks/user/useCartSummary";
import { useUserStore } from "@/context/user/userDashboardStore";
import { toUiDish } from "@/lib/userData";

const GRID = "grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

/** /dashboard/user/menu — page header, summary cards, category pills, filter rail and the dish grid / list. */
export default function UserMenu() {
  const f = useMenuFilters();
  const { count } = useCartSummary();
  const openCart = useUserStore((s) => s.openCart);
  const setMenuItems = useUserStore((s) => s.setMenuItems);
  const [detail, setDetail] = useState({ dish: null, open: false });
  const [view, setView] = useState("grid");
  const [params, setParams] = useSearchParams();

  // Topbar search sends people here as /menu?q=pizza — apply it once, then tidy the URL.
  const urlQuery = params.get("q");
  const { setQuery, setCategory } = f;
  useEffect(() => { setMenuItems(f.allDishes.map(toUiDish)); }, [f.allDishes, setMenuItems]);
  useEffect(() => {
    if (urlQuery) {
      setQuery(urlQuery);
      setCategory("all");
      setParams({}, { replace: true });
    }
  }, [urlQuery, setQuery, setCategory, setParams]);

  const openDish = (dish) => setDetail({ dish, open: true });
  const bestSellers = () => {
    f.reset();
    requestAnimationFrame(() => document.getElementById("menu-results")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <MotionPage className="space-y-5">
      <PageHeader
        crumb="Menu"
        title="Explore Our"
        accent="Menu"
        subtitle="Fresh ingredients, great taste. Pick your favourites and we’ll serve them."
        actions={
          <>
            <Button onClick={openCart} variant="outline" aria-label={`Open cart, ${count} items`} className="h-11 gap-2 rounded-xl border-border bg-card px-4 text-sm font-semibold text-foreground shadow-sm hover:bg-slate-50">
              <ShoppingCart className="size-4" />Cart
              <motion.span key={count} initial={{ scale: 1.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }} className="grid min-w-6 place-items-center rounded-full bg-primary px-1.5 text-xs font-extrabold tabular-nums text-white">{count}</motion.span>
            </Button>
            <Button onClick={bestSellers} className="h-11 gap-2 rounded-xl px-5 text-sm font-bold shadow-md shadow-primary/30">Explore Best Sellers <ArrowRight className="size-4" /></Button>
          </>
        }
      />

      <MenuStats dishes={f.filtered} categories={f.categories} />
      <CategoryPills categories={f.categories} value={f.category} onChange={f.setCategory} />

      <MenuFilters f={f} view={view} onView={setView} />

      <section id="menu-results" aria-live="polite" className="min-w-0 scroll-mt-24 space-y-4">
        <p className="text-[14px] text-slate-600">
          {f.filtered.length ? <>Showing <b className="text-primary">{(f.page - 1) * f.pageSize + 1}–{Math.min(f.page * f.pageSize, f.filtered.length)}</b> of <b className="text-primary">{f.filtered.length}</b> items</> : "No items"}
        </p>

        {f.filtered.length ? (
          <>
            <div className={view === "grid" ? GRID : "flex flex-col gap-3"}>
              {f.pageItems.map((d, i) => <DishCard key={d.id} dish={d} onOpen={openDish} index={i} view={view} />)}
            </div>
            <MenuPagination page={f.page} totalPages={f.totalPages} onChange={f.setPage} />
          </>
        ) : (
          <div className="grid place-items-center rounded-3xl border border-dashed border-slate-300 bg-card px-6 py-16 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-primary-100 text-primary"><SearchX className="size-8" /></div>
            <h3 className="mt-4 text-lg font-extrabold text-foreground">No dishes found</h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">Try a different spelling, or clear the filters to see everything we cook.</p>
            <Button onClick={f.reset} variant="outline" className="mt-5 rounded-xl border-border font-bold text-primary">Clear filters</Button>
          </div>
        )}
      </section>

      <DishDetailDialog dish={detail.dish} open={detail.open} onOpenChange={(open) => setDetail((d) => ({ ...d, open }))} />
    </MotionPage>
  );
}
