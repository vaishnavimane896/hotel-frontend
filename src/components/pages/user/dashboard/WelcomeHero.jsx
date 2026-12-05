import { CalendarDays, Leaf } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { HERO_PHOTO } from "@/components/pages/user/shared/heroUi";
import useCurrentUser from "@/hooks/user/useCurrentUser";
import { Label } from "@/components/ui/label";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";

export const RANGES = ["Last 7 Days", "Last 30 Days"];

const todayLabel = () => {
  const d = new Date();
  const part = (o) => d.toLocaleDateString("en-GB", o);
  return `${part({ weekday: "short" })}, ${part({ day: "2-digit" })} ${part({ month: "short" })} ${part({ year: "numeric" })}`;
};

/** Floating leaf — drifts and sways forever (static when the OS asks for reduced motion). */
function FloatLeaf({ className, delay = 0, rotate = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden text-emerald-600 lg:block ${className}`}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={reduce ? { opacity: 1, scale: 1, rotate } : { opacity: 1, scale: 1, y: [0, -9, 0], rotate: [rotate, rotate + 14, rotate] }}
      transition={{ opacity: { delay, duration: 0.5 }, scale: { delay, type: "spring" }, y: { delay, duration: 4.5, repeat: Infinity, ease: "easeInOut" }, rotate: { delay, duration: 4.5, repeat: Infinity, ease: "easeInOut" } }}
    >
      <Leaf className="size-full fill-emerald-500/80" strokeWidth={1.4} />
    </motion.span>
  );
}

/** Dashboard heading: soft peach banner, greeting, today's date + range picker and the pasta photo on a curved wave. */
export default function WelcomeHero({ range, onRange }) {
  const me = useCurrentUser();
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-primary-100 bg-gradient-to-r from-[#fff6ee] via-[#ffe9d6] to-[#ffd4ad] shadow-[0_2px_14px_-6px_rgba(26,64,230,0.25)]">
      {/* wave layers (decorative) */}
      <motion.svg aria-hidden="true" viewBox="0 0 600 220" preserveAspectRatio="none" className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[62%] lg:block"
        initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <path d="M0 220 C90 190 120 60 260 40 C380 22 470 -10 600 0 L600 220 Z" fill="#fdba74" fillOpacity="0.55" />
        <path d="M70 220 C150 190 190 90 300 70 C400 52 500 20 600 30 L600 220 Z" fill="#6090ff" fillOpacity="0.35" />
      </motion.svg>

      <div aria-hidden="true" className="absolute -left-10 -top-12 -z-10 size-56 rounded-full bg-white/50 blur-3xl" />

      <div className="relative z-10 flex min-h-[170px] flex-col justify-center gap-1.5 px-5 py-5 sm:px-8 lg:max-w-[56%]">
        <motion.h1 initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-[1.65rem] font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-[1.9rem]">
          Welcome back,
          <span className="flex items-center gap-2 text-primary">
            {me.firstName}!
            <motion.span aria-hidden="true" initial={{ rotate: 0 }} animate={{ rotate: reduce ? 0 : [0, 18, -8, 16, 0] }} transition={{ duration: 1.4, delay: 0.7, ease: "easeInOut" }} className="inline-block origin-[70%_70%]">👋</motion.span>
          </span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-[13.5px] text-slate-600">
          Here’s what’s happening with your food today.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.2 }} className="mt-2 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary-200 bg-white/70 px-3.5 text-[13px] font-semibold text-foreground backdrop-blur">
            <CalendarDays className="size-4 text-primary" aria-hidden="true" />{todayLabel()}
          </span>
          <Label className="relative inline-flex w-auto leading-normal font-normal">
            <span className="sr-only">Date range</span>
            <SelectField value={range} onChange={(e) => onRange(e.target.value)} wrapperClassName="w-auto"
              className="h-10 cursor-pointer rounded-xl border-primary-200 bg-white/70 py-0 pl-3.5 pr-9 text-[13px] font-semibold text-foreground backdrop-blur focus-visible:ring-2 focus-visible:ring-ring">
              {RANGES.map((r) => <SelectFieldOption key={r}>{r}</SelectFieldOption>)}
            </SelectField>
          </Label>
        </motion.div>
      </div>

      {/* pasta photo on a curved edge, gently floating */}
      <motion.div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[44%] lg:block"
        initial={{ opacity: 0, x: 50, scale: 0.94 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
        <motion.img src={HERO_PHOTO} alt="" className="size-full object-cover object-[88%_50%] [clip-path:ellipse(100%_100%_at_100%_50%)]"
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>

      <FloatLeaf className="right-[41%] top-6 size-9" delay={0.5} rotate={-30} />
      <FloatLeaf className="bottom-6 right-[40%] size-8" delay={0.8} rotate={40} />
      <FloatLeaf className="right-6 top-24 size-8" delay={1.1} rotate={25} />
      {/* sparkle strokes */}
      <motion.svg aria-hidden="true" viewBox="0 0 40 40" className="absolute right-[36%] top-3 hidden size-9 text-primary-500 lg:block"
        animate={reduce ? undefined : { opacity: [0.35, 1, 0.35], scale: [0.9, 1.1, 0.9] }} transition={{ duration: 2.4, repeat: Infinity }}>
        <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M8 30 L16 22" /><path d="M20 34 L26 22" /><path d="M6 18 L16 16" /></g>
      </motion.svg>
    </section>
  );
}
