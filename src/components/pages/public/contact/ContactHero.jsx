import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero, { CtaArrow, HeroAccent, HeroCard, HeroCardTile, HeroPill, heroCardButton, heroPrimaryCta, heroSecondaryCta } from "@/components/common/PageHero";
import { img, IMG } from "@/data/images";
import { useBusiness } from "@/hooks/public/useBusiness";

const toDetails = () => document.getElementById("contact-details")?.scrollIntoView({ behavior: "smooth", block: "start" });

/** Contact header: same hero as Home. Actions are real mailto / tel links, hidden when the owner has not set them. */
export default function ContactHero() {
  const biz = useBusiness();
  return (
    <PageHero
      id="contact-title"
      headline={<>Say <HeroAccent>hello,</HeroAccent><br />we&apos;re <HeroPill>here.</HeroPill></>}
      description="Questions, bookings or feedback? Reach us using the details below."
      actions={
        <>
          {biz.email ? (
            <Button nativeButton={false} render={<a href={`mailto:${biz.email}`} />} className={`group/button ${heroPrimaryCta}`}>
              Email us <CtaArrow />
            </Button>
          ) : (
            <Button onClick={toDetails} className={`group/button ${heroPrimaryCta}`}>
              Contact details <CtaArrow />
            </Button>
          )}
          {biz.phone && (
            <Button variant="outline" nativeButton={false} render={<a href={biz.telHref} />} className={heroSecondaryCta}>
              <Phone className="size-4" /> Call us
            </Button>
          )}
        </>
      }
      meta={[
        biz.hours && { icon: Clock3, text: biz.hours.label },
        biz.shortAddress && { icon: MapPin, text: biz.shortAddress },
        biz.email && { icon: Mail, text: biz.email },
      ].filter(Boolean)}
      images={{ left: img(IMG.interior4, 600), leftAlt: "", right: img(IMG.interior2, 900), rightAlt: "" }}
      card={biz.phone ? (
        <HeroCard
          lead={<HeroCardTile><Phone className="size-6" /></HeroCardTile>}
          label="Call us"
          title={biz.phone}
          meta={biz.hours ? <><Clock3 className="size-3.5" />{biz.hours.label}</> : null}
          action={
            <Button size="sm" nativeButton={false} render={<a href={biz.telHref} />} className={heroCardButton}>
              <Phone className="size-3" /> Call
            </Button>
          }
        />
      ) : null}
    />
  );
}
