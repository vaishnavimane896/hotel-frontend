import { Link } from "react-router-dom";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import PublicBrand from "@/components/layout/public/PublicBrand";
import PageContainer from "@/components/common/PageContainer";
import SocialIcon from "@/components/common/SocialIcon";
import { usePublicUi } from "@/context/public/publicUiStore";
import { PUBLIC_BASE, PUBLIC_MENU, PUBLIC_NAV_LINKS } from "@/data/public/publicNav";
import { useBusiness } from "@/hooks/public/useBusiness";

const heading = "mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400";
const link = "text-sm text-slate-300 transition-colors hover:text-white";

/** Slim, four-part footer: brand, quick links, visit details and ordering actions. */
export default function PublicFooter() {
  const { openPanel } = usePublicUi();
  const biz = useBusiness();
  const socials = biz.social;
  const hasVisitInfo = biz.address || biz.hours || biz.phone || biz.email;

  return (
    <footer className="bg-slate-950 text-slate-300">
      <PageContainer className="grid gap-8 py-10 sm:grid-cols-2 sm:gap-10 sm:py-12 lg:grid-cols-[1.4fr_0.8fr_1.3fr_1fr]">
        <div className="space-y-4">
          <PublicBrand to={PUBLIC_BASE} dark />
          {biz.tagline && <p className="max-w-xs text-sm leading-relaxed text-slate-400">{biz.tagline}</p>}
          {socials.length > 0 && (
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="flex size-9 items-center justify-center rounded-full bg-slate-800 text-slate-200 transition-colors hover:bg-brand hover:text-white">
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          )}
        </div>

        <nav aria-label="Footer">
          <h3 className={heading}>Explore</h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:gap-x-0 sm:gap-y-2.5">
            {PUBLIC_NAV_LINKS.map((l) => <li key={l.label}><Link to={l.to} className={link}>{l.label}</Link></li>)}
          </ul>
        </nav>

        {hasVisitInfo ? (
          <div>
            <h3 className={heading}>Visit us</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {biz.address && <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-primary-400" />{biz.address}</li>}
              {biz.hours && <li className="flex gap-3"><Clock3 className="mt-0.5 size-4 shrink-0 text-primary-400" />{biz.hours.days}, {biz.hours.label}</li>}
              {biz.phone && <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-primary-400" /><a href={biz.telHref} className="hover:text-white">{biz.phone}</a></li>}
              {biz.email && <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-primary-400" /><a href={`mailto:${biz.email}`} className="break-all hover:text-white">{biz.email}</a></li>}
            </ul>
          </div>
        ) : <div className="hidden lg:block" />}

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:border-0 sm:bg-transparent sm:p-0">
          <h3 className={heading}>Hungry?</h3>
          <p className="mb-4 text-sm text-slate-400">Order for pickup or delivery, or save a table for tonight.</p>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-col">
            <Button nativeButton={false} render={<Link to={PUBLIC_MENU} />} className="h-10 rounded-full px-2 text-sm font-semibold">Order online</Button>
            <Button variant="outline" onClick={() => openPanel("table-booking")} className="h-10 rounded-full border-slate-700 bg-transparent px-2 text-sm font-semibold text-slate-100 hover:bg-slate-800 hover:text-white">Book a table</Button>
          </div>
        </div>
      </PageContainer>

      <Separator className="bg-slate-800" />
      <PageContainer className="flex flex-col items-center justify-between gap-1 py-5 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()}{biz.name ? ` ${biz.name}` : ""}. All rights reserved.</p>
      </PageContainer>
    </footer>
  );
}
