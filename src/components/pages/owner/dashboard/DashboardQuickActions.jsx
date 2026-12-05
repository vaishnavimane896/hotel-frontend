import {
  LayoutGrid,
  Package,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { MotionCard } from "@/components/common/MotionCard";
import { OWNER_PATHS } from "@/routes/paths";

export default function DashboardQuickActions({
  navigate,
  setIsNewOrderOpen,
}) {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "New Order", desc: "Add dine-in or takeaway", icon: ShoppingBag, iconColor: "text-primary-600", onClick: () => setIsNewOrderOpen(true) },
          { label: "Manage Tables", desc: "View floor & seating", icon: LayoutGrid, iconColor: "text-blue-600", onClick: () => navigate(OWNER_PATHS.tables) },
          { label: "Update Menu", desc: "Add or edit dishes", icon: Package, iconColor: "text-emerald-600", onClick: () => navigate(OWNER_PATHS.menu) },
          { label: "View Reports", desc: "Analytics & insights", icon: TrendingUp, iconColor: "text-purple-600", onClick: () => navigate(OWNER_PATHS.orders) },
        ].map((action, idx) => {
          const Icon = action.icon;
          return (
            <MotionCard
              key={idx}
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
              whileHover={{ y: -2 }}
              onClick={action.onClick}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && action.onClick()}
              className="cursor-pointer flex-row items-center gap-3 p-3.5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 shrink-0 ${action.iconColor}`}>
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground leading-tight">{action.label}</p>
                <p className="text-[10px] text-muted-foreground truncate">{action.desc}</p>
              </div>
            </MotionCard>
          );
        })}
      </div>
    </>
  );
}
