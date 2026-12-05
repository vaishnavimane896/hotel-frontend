import { Link } from "react-router-dom";
import SmartImage from "@/components/common/SmartImage";
import CtaButton from "@/components/common/CtaButton";
import { SERVICES_HERO_IMAGE, SERVICES_HERO_LINKS } from "@/data/public/servicesData";
import { PUBLIC_CONTACT, PUBLIC_SERVICES } from "@/data/public/publicNav";
import { SERVICE_ICONS } from "./servicesIcons";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-primary-100 bg-[#eef2ff] shadow-sm">
      <SmartImage src={SERVICES_HERO_IMAGE} alt="A beautifully set table ready for guests" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#eef2ff] via-[#eef2ff]/90 to-slate-950/40 lg:via-[#eef2ff]/70" />
      <div className="relative grid gap-8 p-6 sm:p-10 lg:min-h-[320px] lg:grid-cols-[1.15fr_0.7fr_300px] lg:items-center">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-700">Our Services</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Dine in,
            <span className="block text-primary">pick up or deliver</span>
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-700">
            Reserve a table or order online for pickup and delivery. Pick what suits you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CtaButton size="lg" to={`${PUBLIC_SERVICES}#core-services`}>See Options →</CtaButton>
            <CtaButton size="lg" variant="white" to={PUBLIC_CONTACT}>Contact Us</CtaButton>
          </div>
        </div>
        <span aria-hidden className="hidden lg:block" />
        <nav aria-label="Popular services" className="grid gap-2 rounded-2xl border border-white/10 bg-slate-950/65 p-3 text-white backdrop-blur-md">
          {SERVICES_HERO_LINKS.map(({ icon, title, sub, to }) => {
            const Icon = SERVICE_ICONS[icon];
            return (
              <Link key={title} to={to} className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/50 text-[#6090ff]">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="block text-[11px] text-white/60">{sub}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
