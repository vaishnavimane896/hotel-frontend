import { Mail, Phone } from "lucide-react";
import { useBusiness } from "@/hooks/public/useBusiness";

/** Questions about groups or special requests go straight to the restaurant, using the owner's real contact details. */
export default function ContactBand() {
  const biz = useBusiness();
  if (!biz.phone && !biz.email) return null;
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-primary-100 bg-primary-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm leading-relaxed text-slate-700"><strong className="text-foreground">Planning something special?</strong> Talk to us directly about groups, events or special requests.</p>
      <div className="flex shrink-0 flex-wrap gap-2">
        {biz.phone && <a href={biz.telHref} className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-bold text-white hover:bg-primary-700"><Phone className="h-3.5 w-3.5" />Call</a>}
        {biz.email && <a href={`mailto:${biz.email}`} className="inline-flex h-9 items-center gap-2 rounded-lg border border-primary-200 bg-card px-3 text-xs font-bold text-foreground hover:bg-primary-50"><Mail className="h-3.5 w-3.5" />Email</a>}
      </div>
    </section>
  );
}
