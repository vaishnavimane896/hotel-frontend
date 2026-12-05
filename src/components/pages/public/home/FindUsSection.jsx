import { Clock3, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/common/motion";
import PageContainer from "@/components/common/PageContainer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useBusiness } from "@/hooks/public/useBusiness";
import { cn } from "@/lib/utils";

function Line({ icon: Icon, children }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-foreground">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
      <span className="min-w-0 leading-snug">{children}</span>
    </li>
  );
}

/**
 * Compact "Find us": the map fills the card and a small info card floats over it on desktop.
 * On phones the map sits on top and the info card follows, so nothing is cramped.
 */
export default function FindUsSection() {
  const biz = useBusiness();
  const { status } = biz;
  if (!biz.address && !biz.hours && !biz.phone && !biz.email) return null;
  const q = encodeURIComponent(biz.mapQuery);

  return (
    <section id="visit" className="scroll-mt-20 py-10 sm:py-14" aria-labelledby="visit-title">
      <PageContainer>
        <Reveal className="relative isolate overflow-hidden rounded-2xl border bg-muted shadow-sm md:h-[22rem]">
          {/* map */}
          {biz.mapQuery && (
            <div className="relative h-56 sm:h-64 md:absolute md:inset-0 md:h-full">
              <MapPin className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-brand" aria-hidden />
              <iframe
                title={`${biz.name || "Restaurant"} location map`}
                src={`https://www.google.com/maps?q=${q}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0 [filter:saturate(0.85)_contrast(0.98)]"
              />
            </div>
          )}

          {/* info card */}
          <div className={cn("relative bg-card p-5 sm:p-6", biz.mapQuery && "border-t md:absolute md:inset-y-4 md:left-4 md:z-10 md:flex md:w-[21rem] md:flex-col md:justify-center md:rounded-xl md:border md:shadow-xl md:shadow-black/10")}>
            {status && (
              <Badge variant="outline" className="h-6 w-fit gap-2 px-2.5">
                <span className={cn("size-2 rounded-full", status.open ? "bg-emerald-500" : "bg-slate-400")} />{status.text}
              </Badge>
            )}
            <h2 id="visit-title" className="mt-3 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">Find us</h2>
            <ul className="mt-3 grid gap-2.5">
              {biz.address && <Line icon={MapPin}>{biz.address}</Line>}
              {biz.hours && <Line icon={Clock3}>{biz.hours.days}, {biz.hours.label}</Line>}
              {biz.phone && <Line icon={Phone}><a href={biz.telHref} className="hover:text-primary">{biz.phone}</a></Line>}
              {biz.email && <Line icon={Mail}><a href={`mailto:${biz.email}`} className="break-all hover:text-primary">{biz.email}</a></Line>}
            </ul>
            {(biz.directionsHref || biz.phone) && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {biz.directionsHref && (
                  <Button nativeButton={false} render={<a href={biz.directionsHref} target="_blank" rel="noreferrer" />} className="h-10 rounded-full text-sm font-semibold">
                    <Navigation className="size-4" /> Directions
                  </Button>
                )}
                {biz.phone && (
                  <Button variant="outline" nativeButton={false} render={<a href={biz.telHref} />} className="h-10 rounded-full text-sm font-semibold">
                    <Phone className="size-4" /> Call
                  </Button>
                )}
              </div>
            )}
          </div>
        </Reveal>
      </PageContainer>
    </section>
  );
}
