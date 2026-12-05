import HeroSection from "@/components/pages/public/home/HeroSection";
import FeaturedDishesSection from "@/components/pages/public/home/FeaturedDishesSection";
import FindUsSection from "@/components/pages/public/home/FindUsSection";

/** Customer homepage: hero + table finder, popular dishes from the real menu, find us. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedDishesSection />
      <FindUsSection />
    </>
  );
}
