import { Clock3, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useBusiness } from "@/hooks/public/useBusiness";

function Row({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><Icon className="size-4" /></span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="text-sm font-medium leading-snug">{children}</div>
      </div>
    </li>
  );
}

export default function ContactCards() {
  const biz = useBusiness();
  const any = biz.phone || biz.email || biz.address || biz.hours;
  return (
    <Card id="contact-details" className="gap-5 p-5 sm:p-6">
      <h2 className="text-lg font-bold">Get in touch</h2>
      {!any ? (
        <p className="text-sm text-muted-foreground">{biz.isLoading ? "Loading contact details…" : "Contact details will appear here soon."}</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {biz.phone && <Row icon={Phone} label="Call us"><a href={biz.telHref} className="hover:text-primary">{biz.phone}</a></Row>}
          {biz.email && <Row icon={Mail} label="Email"><a href={`mailto:${biz.email}`} className="break-all hover:text-primary">{biz.email}</a></Row>}
          {biz.address && <Row icon={MapPin} label="Visit">{biz.address}</Row>}
          {biz.hours && <Row icon={Clock3} label="Hours">{biz.hours.days}, {biz.hours.label}</Row>}
        </ul>
      )}
      {(biz.phone || biz.email || biz.directionsHref) && (
        <div className="flex flex-wrap gap-2">
          {biz.phone && <Button nativeButton={false} render={<a href={biz.telHref} />} className="h-10 rounded-full font-semibold"><Phone className="size-4" />Call</Button>}
          {biz.email && <Button variant="outline" nativeButton={false} render={<a href={`mailto:${biz.email}`} />} className="h-10 rounded-full font-semibold"><Mail className="size-4" />Email</Button>}
          {biz.directionsHref && <Button variant="outline" nativeButton={false} render={<a href={biz.directionsHref} target="_blank" rel="noreferrer" />} className="h-10 rounded-full font-semibold"><Navigation className="size-4" />Directions</Button>}
        </div>
      )}
    </Card>
  );
}
