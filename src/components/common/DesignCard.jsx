import { motion, useReducedMotion } from "motion/react";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { EASE } from "./motion";

/**
 * DesignCard — the app's titled panel, built on the shared-ui <Card> anatomy
 * (CardHeader → CardTitle / CardDescription / CardAction, then CardContent).
 *
 * Props
 *  - index:   "01" (explicit) | true (auto-count inside a `.sec-scope` wrapper) | false/undefined (no chip)
 *  - icon / art: lucide icon shown in the leading chip when no `index` is given (art wins over icon)
 *  - title, desc, right: header content (`right` = action node, e.g. a Button)
 *  - padded:  false → body without inner padding (for tables / lists that go edge to edge)
 *  - delay:   stagger delay in seconds
 *  - animate: false to disable the entrance animation
 *  - hover:   lift the card slightly on hover
 *  - className / bodyClassName: extra classes for the card / the body
 */
export default function DesignCard({
  index,
  icon: Icon,
  art,
  title,
  desc,
  right,
  children,
  className = "",
  bodyClassName = "",
  padded = true,
  delay = 0,
  animate = true,
  hover = false,
}) {
  const reduce = useReducedMotion();
  const ChipIcon = art === undefined ? Icon : art;
  const hasHeader = !!(title || right);
  const motionProps =
    animate && !reduce
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, ease: EASE, delay },
        }
      : {};

  return (
    <motion.div
      {...motionProps}
      {...(hover ? { whileHover: { y: -3, transition: { duration: 0.18 } } } : {})}
      className="h-full"
    >
      <Card className={cn("h-full gap-0 [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]", className)}>
        {hasHeader && (
          <CardHeader className="[container-type:normal]! border-b border-slate-200/80 py-(--card-spacing) dark:border-white/10">
            <div className="flex min-w-0 items-center gap-3">
              {title && index ? (
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary",
                    index === true && "sec-index",
                  )}
                >
                  {index === true ? null : index}
                </span>
              ) : ChipIcon && title ? (
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ChipIcon className="size-5" />
                </span>
              ) : null}
              <div className="min-w-0">
                <CardTitle className="text-base font-semibold">{title}</CardTitle>
                {desc && <CardDescription className="mt-0.5 text-xs">{desc}</CardDescription>}
              </div>
            </div>
            {right && <CardAction className="self-center">{right}</CardAction>}
          </CardHeader>
        )}
        <CardContent className={cn(padded ? "py-(--card-spacing)" : "px-0", bodyClassName)}>{children}</CardContent>
      </Card>
    </motion.div>
  );
}

export { DesignCard };
