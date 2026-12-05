import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";

/** Counts up to `value` (and from the previous value when it changes). `format` shapes the text, e.g. ₹ with commas. */
export default function AnimatedNumber({ value, format = (n) => Math.round(n).toLocaleString("en-IN"), duration = 0.9, className }) {
  const ref = useRef(null);
  const from = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reduce) { node.textContent = format(value); from.current = value; return undefined; }
    const controls = animate(from.current, value, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => { node.textContent = format(v); },
      onComplete: () => { from.current = value; },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, reduce, duration]);

  return <span ref={ref} className={className}>{format(0)}</span>;
}
