import { useLayoutEffect, useRef, useState } from "react";
import { animate, motion } from "motion/react";
import { Eye, EyeOff, Lock, Store } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* ---------- Shared styles ---------- */
export const BRAND_BTN =
  "w-full h-12 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold text-sm shadow-lg shadow-primary-600/30 transition-all hover:brightness-110 hover:shadow-primary-600/45 active:scale-[0.99] disabled:opacity-60";

/* ---------- Shared motion variants ---------- */
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
};
export const rise = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ---------- FitBox: keeps content on one screen, never scrolls ----------
   Centers its children inside the available space. If the content is taller
   (or wider) than that space, it is scaled down just enough to fit. */
export function FitBox({ children, className, innerClassName }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const calc = () => {
      const cs = getComputedStyle(outer);
      const availH =
        outer.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const availW =
        outer.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      setScale(
        Math.min(1, availH / inner.offsetHeight, availW / inner.offsetWidth)
      );
    };

    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(outer);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={outerRef}
      className={cn(
        "flex min-h-0 w-full flex-col items-center justify-center overflow-hidden",
        className
      )}
    >
      <div
        ref={innerRef}
        style={{ transform: `scale(${scale})` }}
        className={cn("w-full shrink-0", innerClassName)}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- Brand marks ---------- */
export function BrandMark({ className }) {
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 shadow-lg shadow-primary-600/25",
        className
      )}
    >
      <Store className="h-1/2 w-1/2 text-white" />
    </div>
  );
}

export function SoftMark({ className, round }) {
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center bg-primary-50 text-primary-600 shadow-inner",
        round ? "rounded-full" : "rounded-2xl",
        className
      )}
    >
      <Store className="h-1/2 w-1/2" strokeWidth={1.75} />
    </div>
  );
}

/* ---------- Animated number ---------- */
export function CountUp({ to, prefix = "", duration = 1.4 }) {
  const [n, setN] = useState(0);
  useLayoutEffect(() => {
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [to, duration]);
  return (
    <>
      {prefix}
      {n.toLocaleString("en-IN")}
    </>
  );
}

/* ---------- Decorative bits (pure SVG) ---------- */
export function Plant({ className }) {
  return (
    <svg viewBox="0 0 60 90" className={className} aria-hidden="true">
      <ellipse cx="30" cy="34" rx="9" ry="24" fill="#4ea36a" />
      <ellipse cx="17" cy="46" rx="7" ry="18" fill="#68b97f" transform="rotate(-32 17 46)" />
      <ellipse cx="43" cy="44" rx="7" ry="19" fill="#3f8f5b" transform="rotate(30 43 44)" />
      <path d="M14 62h32l-4 26H18z" fill="#ece9f8" stroke="#d6d2ee" />
    </svg>
  );
}

export function Lamp({ className }) {
  return (
    <motion.svg
      viewBox="0 0 120 110"
      className={className}
      style={{ transformOrigin: "50% 0%" }}
      animate={{ rotate: [-1.8, 1.8, -1.8] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <line x1="60" y1="0" x2="60" y2="50" stroke="#3b3f55" strokeWidth="1.5" />
      <path d="M22 88c0-21 17-38 38-38s38 17 38 38z" fill="#8a8fa9" />
      <ellipse cx="60" cy="90" rx="38" ry="5" fill="#fff1c2" />
      <ellipse cx="60" cy="92" rx="20" ry="4" fill="#ffd36b" />
    </motion.svg>
  );
}

/* ---------- Input with icon (name defaults to id) ---------- */
export function AuthField({
  id,
  label,
  icon: Icon,
  labelRight,
  right,
  upper,
  className,
  required,
  error,
  ...props
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label
          htmlFor={id}
          className={cn(
            "text-slate-700",
            upper
              ? "text-[11px] font-bold uppercase tracking-wider"
              : "text-[13px] font-semibold"
          )}
        >
          {label}
          {required && !upper && <span className="-ml-1">*</span>}
        </Label>
        {labelRight}
      </div>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        )}
        <Input
          id={id}
          name={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            error && "border-rose-400 focus-visible:border-rose-500 focus-visible:ring-rose-500/25",
            "h-11 rounded-xl border-slate-200 bg-[#f6f7fc] text-sm placeholder:text-slate-500/70 transition-all focus-visible:border-primary-600 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary-600/25",
            Icon && "pl-10",
            right && "pr-11",
            className
          )}
          {...props}
        />
        {right && (
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
            {right}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Form-level error / notice banner ---------- */
export function FormAlert({ children, tone = "error", className }) {
  if (!children) return null;
  const tones = {
    error: "border-rose-200 bg-rose-50 text-rose-700",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    info: "border-primary-200 bg-primary-50 text-primary-800",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-xl border px-3.5 py-2.5 text-sm font-medium", tones[tone], className)}>
      {children}
    </div>
  );
}

/* ---------- Password input with show/hide ---------- */
export function PasswordField({ id, label, ...props }) {
  const [show, setShow] = useState(false);
  return (
    <AuthField
      id={id}
      label={label}
      icon={Lock}
      type={show ? "text" : "password"}
      right={
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="h-8 w-8 text-slate-500 hover:bg-transparent hover:text-slate-800"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
      }
      {...props}
    />
  );
}
