import { Link } from "react-router-dom";
import { Clock3, MapPin, Navigation, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero, { CtaArrow, HeroAccent, HeroCard, HeroCardTile, HeroPill, heroCardButton, heroPrimaryCta, heroSecondaryCta } from "@/components/common/PageHero";
import { usePublicUi } from "@/context/public/publicUiStore";
import { ABOUT_IMAGES } from "@/data/public/aboutData";
import { img, IMG } from "@/data/images";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { useBusiness } from "@/hooks/public/useBusiness";

/** About header: same hero as Home. The card on the photos tells people where to find us (when the owner set an address). */
export default function AboutHero() {
  const { openPanel } = usePublicUi();
  const biz = useBusiness();
  return (
    <PageHero
      id="about-title"
      headline={<>Good <HeroAccent>food,</HeroAccent><br />best <HeroPill>shared.</HeroPill></>}
      description={biz.tagline || (biz.name ? `Welcome to ${biz.name}. Come for a meal, order ahead, or bring people together for an evening.` : "Come for a meal, order ahead, or bring people together for an evening.")}
      actions={
        <>
          <Button onClick={() => openPanel("table-booking")} className={`group/button ${heroPrimaryCta}`}>
            Book a table <CtaArrow />
          </Button>
          <Button variant="outline" nativeButton={false} render={<Link to={PUBLIC_MENU} />} className={heroSecondaryCta}>
            <UtensilsCrossed className="size-4" /> View menu
          </Button>
        </>
      }
      images={{ left: img(IMG.kitchen, 600), leftAlt: "", right: ABOUT_IMAGES.main, rightAlt: "" }}
      card={biz.shortAddress ? (
        <HeroCard
          lead={<HeroCardTile><MapPin className="size-6" /></HeroCardTile>}
          label="Visit us"
          title={biz.shortAddress}
          meta={biz.hours ? <><Clock3 className="size-3.5" />{biz.hours.label}</> : null}
          action={biz.directionsHref ? (
            <Button size="sm" nativeButton={false} render={<a href={biz.directionsHref} target="_blank" rel="noreferrer" />} className={heroCardButton}>
              <Navigation className="size-3" /> Go
            </Button>
          ) : null}
        />
      ) : null}
    />
  );
}
