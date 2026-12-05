import { motion, useReducedMotion, AnimatePresence } from "motion/react";
/**
 * Shared Framer Motion presets so every page animates consistently.
 * All helpers respect the user's reduced-motion OS setting.
 */
export const EASE = [0.22, 1, 0.36, 1];
export const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } };
export const fadeIn = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.25 } } };
export const scaleIn = { hidden: { opacity: 0, scale: 0.96 }, show: { opacity: 1, scale: 1, transition: { duration: 0.28, ease: EASE } } };
export const staggerParent = (stagger = 0.06, delayChildren = 0) => ({ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren } } });
export const hoverLift = { whileHover: { y: -3, transition: { duration: 0.18 } }, whileTap: { scale: 0.985 } };
export function MotionPage({ children, className = "" }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE }}>{children}</motion.div>;
}
export function Reveal({ children, className = "", delay = 0, variants = fadeUp, once = true }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={variants} initial={reduce ? "show" : "hidden"} whileInView="show" viewport={{ once, margin: "-40px" }} transition={{ delay }}>{children}</motion.div>;
}
/** `inView` waits until the group scrolls into view (once); otherwise it plays on mount. */
export function Stagger({ children, className = "", stagger = 0.06, delay = 0, as = "div", inView = false, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  const play = inView ? { whileInView: "show", viewport: { once: true, margin: "-60px" } } : { animate: "show" };
  return <Tag className={className} variants={staggerParent(stagger, delay)} initial={reduce ? "show" : "hidden"} {...play} {...rest}>{children}</Tag>;
}
export function StaggerItem({ children, className = "", as = "div", variants = fadeUp, ...rest }) {
  const Tag = motion[as] || motion.div;
  return <Tag className={className} variants={variants} {...rest}>{children}</Tag>;
}
export function TabTransition({ k, children, className = "" }) {
  const reduce = useReducedMotion();
  return <AnimatePresence mode="wait" initial={false}><motion.div key={k} className={className} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.2, ease: EASE }}>{children}</motion.div></AnimatePresence>;
}
export { motion, AnimatePresence, useReducedMotion };
