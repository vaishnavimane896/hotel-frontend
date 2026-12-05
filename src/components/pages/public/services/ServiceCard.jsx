import { ArrowRight, Check } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import CtaButton from "@/components/common/CtaButton";
import { SERVICE_ICONS } from "./servicesIcons";

export default function ServiceCard({ service: s, index }) {
  const Icon = SERVICE_ICONS[s.icon];
  return (
    <article
      id={s.id}
      className="flex scroll-mt-24 flex-col rounded-2xl border border-slate-200/80 bg-card shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative">
        <div className="h-36 overflow-hidden rounded-t-2xl">
          <SmartImage src={s.image} alt={s.title} className="h-full w-full" />
          <div className="absolute inset-0 rounded-t-2xl bg-gradient-to-t from-slate-950/30 to-transparent" />
        </div>
        <span className="absolute left-3 top-3 rounded-md bg-slate-900/85 px-2 py-1 text-[11px] font-bold leading-none text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="absolute -bottom-5 left-4 flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md"
          style={{ background: "linear-gradient(180deg, #6090ff, #2d5bff)" }}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-8">
        <h3 className="text-base font-extrabold text-foreground">{s.title}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
        <ul className="mt-3 space-y-1.5">
          {s.points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-xs text-slate-600">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex justify-end pt-4">
          <CtaButton size="sm" to={s.to} className="px-4">
            {s.cta} <ArrowRight className="h-3.5 w-3.5" />
          </CtaButton>
        </div>
      </div>
    </article>
  );
}
