import * as React from "react";
import { motion } from "motion/react";

/* ---------- motion ---------- */
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } } };
export const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } } };

export function Stagger({ className = "", children }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  );
}

export function Rise({ className = "", children }) {
  return (
    <motion.div variants={rise} className={className}>
      {children}
    </motion.div>
  );
}

/** Counts a number up on mount. Keeps suffixes like "%" or " yrs". */
export function CountUp({ value, duration = 800 }) {
  const match = String(value).match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = React.useState(match ? 0 : value);
  React.useEffect(() => {
    if (!match) return undefined;
    const target = parseFloat(match[2]);
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  if (!match) return <>{value}</>;
  const decimals = (match[2].split(".")[1] || "").length;
  return <>{match[1]}{Number(display).toFixed(decimals)}{match[3]}</>;
}
