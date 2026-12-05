import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero, { CtaArrow, HeroAccent, HeroPill, heroPrimaryCta, heroSecondaryCta } from "@/components/common/PageHero";
import { img, IMG } from "@/data/images";
import { useEventActions } from "./EventActionsContext";

const browse = () => document.getElementById("browse-events")?.scrollIntoView({ behavior: "smooth", block: "start" });

/** Events header: same hero as Home. The card on the photos is the next event, bookable in one tap. */
export default function EventsHero() {
  const { openPrivateInquiry } = useEventActions();
  return (
    <PageHero
      id="events-title"
      headline={<>Special <HeroAccent>nights,</HeroAccent><br />planned <HeroPill>together.</HeroPill></>}
      description="Upcoming events will be listed here. You can also plan a private celebration with us."
      actions={
        <>
          <Button onClick={openPrivateInquiry} className={`group/button ${heroPrimaryCta}`}>
            Plan a private event <CtaArrow />
          </Button>
          <Button variant="outline" onClick={browse} className={heroSecondaryCta}>
            <CalendarDays className="size-4" /> Upcoming events
          </Button>
        </>
      }
      images={{ left: img(IMG.interior3, 600), leftAlt: "", right: img(IMG.dining, 900), rightAlt: "" }}
    />
  );
}
