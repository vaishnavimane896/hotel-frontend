import AboutHero from "@/components/pages/public/about/AboutHero";
import AboutStory from "@/components/pages/public/about/AboutStory";
import AboutCtaBand from "@/components/pages/public/about/AboutCtaBand";
import FindUsSection from "@/components/pages/public/home/FindUsSection";

/** About: who we are, what to expect, where to find us. */
export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutCtaBand />
      <FindUsSection />
    </>
  );
}
