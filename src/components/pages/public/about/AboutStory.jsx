import { Clock3, Truck, UtensilsCrossed } from "lucide-react";
import PageContainer from "@/components/common/PageContainer";
import SmartImage from "@/components/common/SmartImage";
import { Card } from "@/components/ui/card";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { ABOUT_IMAGES } from "@/data/public/aboutData";
import { useBusiness } from "@/hooks/public/useBusiness";

/** Photos next to the restaurant's own name and tagline, plus facts read live from the menu and opening hours. */
export default function AboutStory() {
  const { dishes } = useCustomerMenu();
  const biz = useBusiness();
  const facts = [
    dishes.length > 0 && { icon: UtensilsCrossed, label: `${dishes.length} ${dishes.length === 1 ? "dish" : "dishes"} on the menu` },
    biz.hours && { icon: Clock3, label: `${biz.hours.days}, ${biz.hours.label}` },
    { icon: Truck, label: "Dine in · Pickup · Delivery" },
  ].filter(Boolean);
  return (
    <section id="our-story" className="scroll-mt-20 py-10 sm:py-14" aria-labelledby="story-title">
      <PageContainer className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
          <SmartImage src={ABOUT_IMAGES.main} alt="Guests dining together at the restaurant" className="size-full rounded-3xl border shadow-lg" />
          <SmartImage src={ABOUT_IMAGES.small} alt="A freshly plated dish from our kitchen" className="absolute -bottom-6 -right-2 h-2/5 w-2/5 rounded-2xl border-4 border-background shadow-xl sm:-right-6" />
        </div>
        <div className="space-y-4 pt-4 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About us</p>
          <h2 id="story-title" className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{biz.name || "Our restaurant"}</h2>
          {biz.tagline && <p className="text-base leading-relaxed text-muted-foreground">{biz.tagline}</p>}
          <ul className="grid gap-2 pt-2 sm:grid-cols-1">
            {facts.map(({ icon: Icon, label }) => (
              <li key={label}><Card className="flex-row items-center gap-3 px-4 py-3"><span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-4" /></span><span className="text-sm font-medium">{label}</span></Card></li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
