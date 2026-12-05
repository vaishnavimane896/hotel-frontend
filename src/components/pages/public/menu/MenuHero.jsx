import { useMemo } from "react";
import { ClipboardList, Clock3, Search, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageHero, { CtaArrow, HeroAccent, HeroCard, HeroPill, heroCardButton, heroPrimaryCta, heroSecondaryCta } from "@/components/common/PageHero";
import SmartImage from "@/components/common/SmartImage";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicUi } from "@/context/public/publicUiStore";
import { useBusiness } from "@/hooks/public/useBusiness";
import { img, IMG } from "@/data/images";

/** Menu header: same hero as Home, with the dish search sitting on its bottom edge and a popular dish you can order in one tap. */
export default function MenuHero({ f }) {
  const { openPanel, openDish } = usePublicUi();
  const { add } = usePublicCart();
  const { dishes } = useCustomerMenu();
  const { hours } = useBusiness();
  const pick = useMemo(() => {
    const open = dishes.filter((d) => d.available);
    return open.find((d) => d.popular) || open.find((d) => d.badge === "Chef's Special") || open[0] || null;
  }, [dishes]);

  const jumpToDishes = (e) => {
    e.preventDefault();
    document.getElementById("menu-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <PageHero
      id="menu-title"
      headline={<>Pick your <HeroAccent>plate,</HeroAccent><br />eat <HeroPill>well.</HeroPill></>}
      description="Fresh from the kitchen. Order for dine-in, pickup or delivery — it all comes from one menu."
      actions={
        <>
          <Button onClick={() => openPanel("table-booking")} className={`group/button ${heroPrimaryCta}`}>
            Book a table <CtaArrow />
          </Button>
          <Button variant="outline" onClick={() => openPanel("orders")} className={heroSecondaryCta}>
            <ClipboardList className="size-4" /> Track my order
          </Button>
        </>
      }
      meta={[
        hours && { icon: Clock3, text: hours.label },
        { icon: ShoppingBag, text: "Dine in, pickup or delivery" },
      ].filter(Boolean)}
      images={{ left: img(IMG.pasta, 600), leftAlt: "Pasta", right: img(IMG.spread, 900), rightAlt: "A table of dishes" }}
      card={pick && (
        <HeroCard
          lead={
            <Button variant="unstyled" type="button" onClick={() => openDish(pick)} aria-label={`View ${pick.name}`} className="size-14 shrink-0 overflow-hidden rounded-xl">
              <SmartImage src={pick.image} alt={pick.name} className="size-full" />
            </Button>
          }
          label={pick.badge || "Popular pick"}
          title={pick.name}
          meta={<><span className="font-bold text-foreground">₹{pick.price}</span><span className="truncate">{pick.categoryName}</span></>}
          action={<Button size="sm" onClick={() => { add(pick); openPanel("checkout"); }} className={heroCardButton}>Order</Button>}
        />
      )}
      footer={
        <form onSubmit={jumpToDishes} role="search" aria-label="Search the menu" className="flex items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={f.search}
              onChange={(e) => f.setSearch(e.target.value)}
              placeholder="Search dishes, e.g. pasta or paneer…"
              aria-label="Search dishes"
              className="h-11 rounded-full bg-card pl-10 pr-10 text-sm"
            />
            {f.search && (
              <Button type="button" variant="ghost" size="icon-xs" onClick={() => f.setSearch("")} aria-label="Clear search" className="absolute inset-y-0 right-3 my-auto rounded-full text-muted-foreground">
                <X className="size-3.5" />
              </Button>
            )}
          </div>
          <Button type="submit" className="hidden h-11 rounded-full px-6 text-sm font-semibold sm:inline-flex"><Search className="size-4" /> Search</Button>
        </form>
      }
    />
  );
}
