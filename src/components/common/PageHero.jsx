import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import PageContainer from "@/components/common/PageContainer";
import SmartImage from "@/components/common/SmartImage";
import { useBusiness } from "@/hooks/public/useBusiness";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/*  Headline helpers — same two treatments as the Home hero            */
/* ------------------------------------------------------------------ */

/** Orange → rose serif-italic word, e.g. "joy". Fades and slides in after the headline. */
export function HeroAccent({ children, delay = 0.38 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0, y: 14, skewX: -8 }}
      animate={{ opacity: 1, y: 0, skewX: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className="inline-block bg-gradient-to-r from-primary to-[#e11d48] bg-clip-text pr-[0.08em] font-serif italic text-transparent"
    >
      {children}
    </motion.span>
  );
}

/** Dark, slightly tilted pill word, e.g. "bite." Pops in with a small spring. */
export function HeroPill({ children, delay = 0.55 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: 5 }}
      animate={{ opacity: 1, scale: 1, rotate: -2 }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
      className="inline-block rounded-xl bg-slate-900 px-3 pb-0.5 text-white"
    >
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/*  Visuals                                                            */
/* ------------------------------------------------------------------ */

/** Arch photo. Rises like a curtain, settles its zoom, then drifts gently. Hover zooms the photo. */
function Arch({ src, alt, className, delay = 0, drift = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      // Insets are negative on the sides/bottom so the soft shadow isn't clipped once revealed.
      initial={reduce ? false : { clipPath: "inset(420px -40px -40px -40px)", y: 20 }}
      animate={{ clipPath: "inset(-24px -40px -40px -40px)", y: 0 }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      <motion.div
        className="group size-full"
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 7, ease: "easeInOut", repeat: Infinity, delay: delay + 1.2 + drift }}
      >
        <div className="relative size-full overflow-hidden rounded-t-[999px] rounded-b-2xl border-4 border-card bg-secondary shadow-xl shadow-primary-900/10">
          <motion.div
            className="size-full"
            initial={reduce ? false : { scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: EASE, delay }}
          >
            <SmartImage src={src} alt={alt} className="size-full transition-transform duration-700 ease-out group-hover:scale-105" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * The small card that overlaps the photos (chef's pick, next event, visit us...).
 * `lead` is the left tile (photo, icon, date), `action` the right-hand button.
 */
export function HeroCard({ lead, label, title, meta, action }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card p-2.5 shadow-lg shadow-primary-900/10">
      {lead}
      <div className="min-w-0 flex-1">
        {label && <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">{label}</p>}
        <p className="truncate text-sm font-bold text-foreground">{title}</p>
        {meta && <div className="flex items-center gap-2 text-xs text-muted-foreground">{meta}</div>}
      </div>
      {action}
    </div>
  );
}

/** Rounded square used as the left tile of a HeroCard when there is no photo. */
export function HeroCardTile({ children, className }) {
  return <span className={cn("flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-secondary text-primary", className)}>{children}</span>;
}

/** Rounded pill button used inside HeroCard, matching the Home "Order" button. */
export const heroCardButton = "h-8 rounded-full px-3.5 text-xs font-semibold";

/** Primary CTA arrow bubble (same as Home's "Reserve a table"). */
export function CtaArrow() {
  return (
    <span className="flex size-8 items-center justify-center rounded-full bg-card text-primary transition-transform group-hover/button:rotate-45">
      <ArrowUpRight className="size-4" />
    </span>
  );
}
export const heroPrimaryCta = "h-12 rounded-full pl-6 pr-2 text-base font-semibold shadow-lg shadow-primary-700/20";
export const heroSecondaryCta = "h-12 rounded-full bg-card/70 px-6 text-base font-semibold";

/* ------------------------------------------------------------------ */
/*  PageHero                                                           */
/* ------------------------------------------------------------------ */

/**
 * Shared hero for Menu / About / Events / Contact — the same design as the Home hero:
 * status badge, big headline, two actions and an info row on the left; two arch photos with one
 * overlapping card on the right; an optional panel (e.g. search) overlapping the bottom edge.
 *
 * Motion: copy rises in one after another, the headline words land last, the photos reveal
 * and then drift, the card pops in and floats. Everything is switched off for reduced motion.
 */
export default function PageHero({
  id = "page-hero",
  badge,                 // string — defaults to the live "Open now" status
  badgeLive,             // boolean — dot colour for a custom badge (default: green)
  headline,              // ReactNode, use <HeroAccent> and <HeroPill>
  description,
  actions,               // ReactNode (buttons)
  meta,                  // [{ icon, text }] — defaults to hours + area
  images,                // { left, right, leftAlt, rightAlt }
  card,                  // <HeroCard /> (optional)
  footer,                // ReactNode overlapping the bottom edge (optional)
}) {
  const reduce = useReducedMotion();
  const biz = useBusiness();
  const status = biz.status;
  const badgeText = badge ?? status?.text;
  const dotOn = badge ? badgeLive ?? true : Boolean(status?.open);
  const info = meta ?? [
    biz.hours && { icon: Clock3, text: biz.hours.label },
    biz.shortAddress && { icon: MapPin, text: biz.shortAddress },
  ].filter(Boolean);
  const rise = (delay = 0) => (reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE, delay } });

  return (
    <section className={cn("pt-3 sm:pt-4", footer ? "pb-6" : "mb-6")} aria-labelledby={id}>
      <PageContainer>
        <div className="relative">
          <div
            className={cn("relative isolate overflow-hidden rounded-3xl border px-5 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12", footer ? "pb-14 lg:pb-16" : "pb-10 lg:pb-12")}
            style={{ background: "radial-gradient(700px 380px at 90% 0%, #ffe2bd 0%, transparent 62%), linear-gradient(180deg, #fff8ee, #fff2e1)" }}
          >
            {/* soft ring in the corner — slowly breathes */}
            <motion.div
              aria-hidden
              animate={reduce ? undefined : { scale: [1, 1.07, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
              className="pointer-events-none absolute -right-20 -top-24 -z-10 size-80 rounded-full border-[24px] border-primary-200/40"
            />

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
              {/* ---- copy ---- */}
              <div className="relative z-10">
                {badgeText && <motion.div {...rise(0)}>
                  <Badge variant="outline" className="h-7 gap-2 bg-card px-3 text-xs font-medium">
                    <span className="relative flex size-2">
                      {dotOn && !reduce && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60" />}
                      <span className={cn("relative size-2 rounded-full", dotOn ? "bg-emerald-500" : "bg-slate-400")} />
                    </span>
                    {badgeText}
                  </Badge>
                </motion.div>}

                <motion.h1 id={id} {...rise(0.06)} className="mt-4 text-[2.6rem] font-black leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[4rem]">
                  {headline}
                </motion.h1>

                {description && (
                  <motion.p {...rise(0.14)} className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                    {description}
                  </motion.p>
                )}

                {actions && (
                  <motion.div {...rise(0.2)} className="mt-6 flex flex-wrap items-center gap-3">
                    {actions}
                  </motion.div>
                )}

                {info.length > 0 && <motion.ul {...rise(0.26)} className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  {info.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-1.5"><Icon className="size-4 text-brand" />{text}</li>
                  ))}
                </motion.ul>}
              </div>

              {/* ---- visuals ---- */}
              <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
                <div className="grid grid-cols-[1fr_1.1fr] items-end gap-3 sm:gap-4">
                  <Arch src={images.left} alt={images.leftAlt ?? ""} delay={0.25} drift={0.8} className="h-44 sm:h-60 lg:h-64" />
                  <Arch src={images.right} alt={images.rightAlt ?? ""} delay={0.1} className="h-56 sm:h-80 lg:h-[21rem]" />
                </div>

                {card && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 26, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 160, damping: 17, delay: 0.85 }}
                    className="mt-3 sm:absolute sm:-bottom-5 sm:left-0 sm:mt-0 sm:w-[19rem]"
                  >
                    <motion.div
                      animate={reduce ? undefined : { y: [0, -4, 0] }}
                      transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, delay: 2 }}
                    >
                      {card}
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* ---- panel overlapping the bottom edge (search, finder...) ---- */}
          {footer && (
            <motion.div
              {...rise(0.4)}
              className="relative z-20 mx-auto -mt-8 w-[calc(100%-1.5rem)] max-w-3xl rounded-2xl border bg-card p-3 shadow-xl shadow-primary-900/10 sm:w-[calc(100%-4rem)] sm:p-4"
            >
              {footer}
            </motion.div>
          )}
        </div>
      </PageContainer>
    </section>
  );
}
