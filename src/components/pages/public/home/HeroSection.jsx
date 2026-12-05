import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3, Search, Users, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import PageHero, { CtaArrow, HeroAccent, HeroCard, HeroPill, heroCardButton, heroPrimaryCta, heroSecondaryCta } from "@/components/common/PageHero";
import SmartImage from "@/components/common/SmartImage";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { usePublicUi } from "@/context/public/publicUiStore";
import { HERO_IMAGE, TIME_SLOTS } from "@/data/public/homeData";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { useBusiness } from "@/hooks/public/useBusiness";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { img, IMG } from "@/data/images";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const maxISO = () => {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function Field({ icon: Icon, label, children, className }) {
  return (
    <Label className={cn("grid gap-1.5 leading-normal font-normal", className)}>
      <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="size-3.5 text-brand" />{label}
      </span>
      {children}
    </Label>
  );
}

/**
 * Home hero. Uses the shared PageHero (same look + motion as Menu / About / Events / Contact):
 * headline and two actions, arch photos with a "chef's pick" card, and the table finder on the bottom edge.
 */
export default function HeroSection() {
  const { add } = usePublicCart();
  const { openPanel, openDish } = usePublicUi();
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [time, setTime] = useState("");
  const { dishes } = useCustomerMenu();
  const { name } = useBusiness();
  const special = useMemo(() => {
    const open = dishes.filter((d) => d.available);
    return open.find((d) => d.popular || d.badge === "Chef's Special") || open[0] || null;
  }, [dishes]);

  const find = (e) => {
    e.preventDefault();
    openPanel("table-booking", { date: date || todayISO(), guests, time });
  };
  const control = "h-10 bg-card text-sm";

  return (
    <PageHero
      id="hero-title"
      headline={<>Taste the <HeroAccent>joy</HeroAccent><br />of every <HeroPill>bite.</HeroPill></>}
      description={`Good food, made to order${name ? ` at ${name}` : ""}. Dine in, pick up or have it delivered.`}
      actions={
        <>
          <Button onClick={() => openPanel("table-booking")} className={`group/button ${heroPrimaryCta}`}>
            Reserve a table <CtaArrow />
          </Button>
          <Button variant="outline" nativeButton={false} render={<Link to={PUBLIC_MENU} />} className={heroSecondaryCta}>
            <UtensilsCrossed className="size-4" /> Explore menu
          </Button>
        </>
      }
      images={{ left: img(IMG.interior3, 600), leftAlt: "Dining hall", right: HERO_IMAGE, rightAlt: "Restaurant interior" }}
      card={special && (
        <HeroCard
          lead={
            <Button variant="unstyled" type="button" onClick={() => openDish(special)} aria-label={`View ${special.name}`} className="size-14 shrink-0 overflow-hidden rounded-xl">
              <SmartImage src={special.image} alt={special.name} className="size-full" />
            </Button>
          }
          label={special.badge || "Chef's pick"}
          title={special.name}
          meta={<><span className="font-bold text-foreground">₹{special.price}</span><span className="truncate">{special.categoryName}</span></>}
          action={<Button size="sm" onClick={() => { add(special); openPanel("checkout"); }} className={heroCardButton}>Order</Button>}
        />
      )}
      footer={
        <form onSubmit={find} aria-label="Find a table">
          <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-[1.2fr_1fr_1fr_auto]">
            <Field icon={CalendarDays} label="Date" className="col-span-2 sm:col-span-1">
              <DatePicker value={date} min={todayISO()} max={maxISO()} onChange={setDate} placeholder="Select date" />
            </Field>
            <Field icon={Users} label="Guests">
              <SelectField value={guests} onChange={(e) => setGuests(e.target.value)} className={control}>
                {Array.from({ length: 8 }, (_, i) => <SelectFieldOption key={i} value={i + 1}>{i + 1} {i ? "guests" : "guest"}</SelectFieldOption>)}
              </SelectField>
            </Field>
            <Field icon={Clock3} label="Time">
              <SelectField value={time} onChange={(e) => setTime(e.target.value)} placeholder="Select time" className={control}>
                {TIME_SLOTS.map((t) => <SelectFieldOption key={t} value={t}>{t}</SelectFieldOption>)}
              </SelectField>
            </Field>
            <Button type="submit" className="col-span-2 h-10 rounded-lg px-6 text-sm font-semibold sm:col-span-1"><Search className="size-4" /> Find a table</Button>
          </div>
        </form>
      }
    />
  );
}
