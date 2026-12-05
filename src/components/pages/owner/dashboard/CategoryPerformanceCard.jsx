import DesignCard from "@/components/common/DesignCard";
import DonutChart from "@/components/pages/owner/dashboard/DonutChart";
import { PieChart } from "lucide-react";

export default function CategoryPerformanceCard({
  categoryData,
  revenueToday,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
        icon={PieChart}
        title="Category Performance"
        desc="Revenue split by category"
        className="flex flex-col"
      >
        <div className="flex-1">
    
          <DonutChart data={categoryData} totalRevenue={revenueToday} />
        </div>
      </DesignCard>
    </>
  );
}
