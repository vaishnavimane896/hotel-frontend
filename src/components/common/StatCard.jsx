import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * Stat card — a shared-ui <Card> with a label, a big value, a hint line and a tinted icon chip.
 *
 * Usage:
 * <StatCard
 *   title="Total Revenue"
 *   value="₹6,75,620"
 *   subtitle="+14.2% from last period"
 *   icon={IndianRupee}
 *   textColor="text-primary"
 *   badgeBg="bg-primary/10"
 *   index={0} // optional, used for stagger animation delay
 * />
 */
export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  textColor = "text-primary",
  badgeBg = "bg-primary/10",
  index = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      <Card className="group gap-0 [--card-spacing:--spacing(5)]">
        <CardContent className="flex items-center justify-between py-(--card-spacing)">
          <div className="space-y-1">
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</span>
            <h3 className="font-mono text-2xl font-bold tracking-tight text-foreground">{value}</h3>
            <p className="text-[10px] font-medium text-muted-foreground">{subtitle}</p>
          </div>
          <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110", badgeBg, textColor)}>
            {Icon && <Icon className="size-5" />}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
