import { useMemo } from "react";
import PageContainer from "@/components/common/PageContainer";
import SectionHeader from "@/components/common/SectionHeader";
import DishCard from "@/components/common/DishCard";
import { Reveal, Stagger, StaggerItem } from "@/components/common/motion";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { PUBLIC_MENU } from "@/data/public/publicNav";

/** Four crowd-favourite dishes, straight from the menu. Full menu is one click away. */
export default function FeaturedDishesSection() {
  const { dishes: all } = useCustomerMenu();
  const dishes = useMemo(() => {
    const open = all.filter((d) => d.available);
    const stars = open.filter((d) => d.popular || d.badge === "Chef's Special");
    return [...stars, ...open.filter((d) => !stars.includes(d))].slice(0, 4);
  }, [all]);
  if (!dishes.length) return null;
  return (
    <section className="py-10 sm:py-14" aria-labelledby="featured-title">
      <PageContainer>
        <Reveal><SectionHeader title="From our kitchen" subtitle="A few dishes to start with." linkLabel="View full menu" linkTo={PUBLIC_MENU} /></Reveal>
        <Stagger inView stagger={0.09} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {dishes.map((dish) => <StaggerItem key={dish.id}><DishCard dish={dish} /></StaggerItem>)}
        </Stagger>
      </PageContainer>
    </section>
  );
}
