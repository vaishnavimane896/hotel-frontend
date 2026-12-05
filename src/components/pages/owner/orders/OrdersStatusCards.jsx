import {
  CheckCircle2,
  ChefHat,
  Clock,
  PackageCheck,
} from "lucide-react";
import MetricCard from "@/components/common/MetricCard";

export default function OrdersStatusCards({
  pickStatus,
  selectedStatus,
  stats,
}) {
  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Clock, title: "New Requests", value: stats.fresh, subtitle: "Needs confirmation", tone: "blue", status: "New" },
          { icon: ChefHat, title: "In Kitchen", value: stats.kitchen, subtitle: stats.kitchenDelayed ? `${stats.kitchenDelayed} running late` : "Cooking on schedule", tone: "orange", status: "KITCHEN" },
          { icon: PackageCheck, title: "Ready to Serve", value: stats.ready, subtitle: "Waiting for delivery / pickup", tone: "emerald", status: "Ready" },
          { icon: CheckCircle2, title: "Completed Today", value: stats.done, subtitle: "Delivered, served, picked up", tone: "purple", status: "Completed" },
        ].map(({ status, ...card }, idx) => (
          <MetricCard key={card.title} {...card} index={idx} iconPosition="left" arrow decor="spark-low" active={selectedStatus === status} onClick={() => pickStatus(status)} />
        ))}
      </div>
    </>
  );
}
