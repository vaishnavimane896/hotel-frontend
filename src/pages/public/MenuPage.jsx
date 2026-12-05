import { useState } from "react";
import { QrCode, SearchX, SlidersHorizontal, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageContainer from "@/components/common/PageContainer";
import DishCard from "@/components/common/DishCard";
import { PanelDialog, PanelEmpty, PanelHeader } from "@/components/pages/public/cart/panelUi";
import { useDineInTable } from "@/hooks/public/useDineInTable";
import { useMenuFilters } from "@/hooks/public/useMenuFilters";
import CategoryTabs from "@/components/pages/public/menu/CategoryTabs";
import MenuFilters from "@/components/pages/public/menu/MenuFilters";
import MenuHero from "@/components/pages/public/menu/MenuHero";
import MenuToolbar from "@/components/pages/public/menu/MenuToolbar";
import FloatingCartBar from "@/components/pages/public/menu/FloatingCartBar";

/** Customer menu: hero with search, sticky category chips, filters, dishes. Data = the owner's menu. */
export default function MenuPage() {
  const f = useMenuFilters();
  const { table, clear: clearTable } = useDineInTable();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const title = f.category === "all" ? "All dishes" : f.categories.find((c) => c.id === f.category)?.label ?? "All dishes";

  return (
    <>
      <MenuHero f={f} />
      {table && (
        <PageContainer className="pt-4">
          <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-card p-3 text-sm shadow-sm">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"><QrCode className="size-4" /></span>
            <p className="min-w-0 flex-1"><span className="font-semibold">You&apos;re at Table {table.number}.</span> <span className="text-muted-foreground">Orders go straight to the kitchen and to your table.</span></p>
            <Button variant="ghost" size="sm" onClick={clearTable} className="shrink-0 text-xs">Not here?</Button>
          </div>
        </PageContainer>
      )}

      <CategoryTabs categories={f.categories} counts={f.counts} value={f.category} onChange={f.setCategory} />

      <PageContainer className="grid items-start gap-6 py-6 pb-28 lg:grid-cols-[17rem_1fr]">
        <aside className="hidden lg:sticky lg:top-36 lg:block" aria-label="Menu filters"><MenuFilters f={f} /></aside>

        <div id="menu-results" className="min-w-0 scroll-mt-36">
          <MenuToolbar f={f} title={title} onOpenFilters={() => setFiltersOpen(true)} />
          {f.all.length === 0 ? (
            <PanelEmpty icon={UtensilsCrossed} title="The menu is being updated" description="Please check back in a little while, or call us to order." />
          ) : f.dishes.length === 0 ? (
            <PanelEmpty icon={SearchX} title="No dishes match" description="Try removing a filter or searching for something else.">
              <Button onClick={() => { f.clearAll(); f.setCategory("all"); }} className="rounded-full px-5">Show all dishes</Button>
            </PanelEmpty>
          ) : (
            <div className={f.view === "list" ? "flex flex-col gap-3" : "grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3"}>
              {f.dishes.map((dish) => <DishCard key={dish.id} dish={dish} layout={f.view} />)}
            </div>
          )}
        </div>
      </PageContainer>

      <FloatingCartBar />

      <PanelDialog open={filtersOpen} onOpenChange={setFiltersOpen}>
        <PanelHeader icon={SlidersHorizontal} title="Filters" description={`${f.dishes.length} dishes match`} />
        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          <MenuFilters f={f} />
        </div>
        <div className="shrink-0 border-t bg-card p-4">
          <Button onClick={() => setFiltersOpen(false)} className="h-11 w-full rounded-full">Show {f.dishes.length} dishes</Button>
        </div>
      </PanelDialog>
    </>
  );
}
