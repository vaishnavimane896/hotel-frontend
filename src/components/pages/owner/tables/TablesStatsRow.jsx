import * as React from "react";
import { Armchair, CheckCircle2, Users, CalendarClock, Sparkles, Ban } from "lucide-react";
import MetricCard from "@/components/common/MetricCard";

export default function TablesStatsRow({ tables }) {
  const stats = React.useMemo(
    () =>
      Object.fromEntries(
        [
          "total",
          "available",
          "occupied",
          "reserved",
          "cleaning",
          "outOfService",
        ].map((key) => [
          key,
          key === "total"
            ? tables.length
          : tables.filter(
                (t) =>
                  t.status ===
                  {
                    outOfService: "Out of Service",
                    available: "Available",
                    occupied: "Occupied",
                    reserved: "Reserved",
                    cleaning: "Cleaning",
                  }[key],
              ).length,
        ]),
      ),
    [tables],
  );

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {[
        { icon: Armchair, title: "Total tables", value: stats.total, subtitle: "Across all areas", tone: "orange" },
        { icon: CheckCircle2, title: "Available", value: stats.available, subtitle: "Ready for guests", tone: "emerald" },
        { icon: Users, title: "Occupied", value: stats.occupied, subtitle: "Guests dining now", tone: "rose" },
        { icon: CalendarClock, title: "Reserved", value: stats.reserved, subtitle: "Upcoming bookings", tone: "amber" },
        { icon: Sparkles, title: "Cleaning", value: stats.cleaning, subtitle: "Being cleaned", tone: "blue" },
        { icon: Ban, title: "Out of service", value: stats.outOfService, subtitle: "Under maintenance", tone: "slate" },
      ].map((card, idx) => (
        <MetricCard key={card.title} {...card} index={idx} iconPosition="right" decor="wave" compact />
      ))}
    </div>
  );
}
