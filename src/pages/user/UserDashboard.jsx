import { useState } from "react";
import { MotionPage, Stagger, StaggerItem } from "@/components/common/motion";
import WelcomeHero, { RANGES } from "@/components/pages/user/dashboard/WelcomeHero";
import StatsRow from "@/components/pages/user/dashboard/StatsRow";
import TrackOrder from "@/components/pages/user/dashboard/TrackOrder";
import AnalyticsCard from "@/components/pages/user/dashboard/AnalyticsCard";
import RecentOrders from "@/components/pages/user/dashboard/RecentOrders";
import RecommendedDishes from "@/components/pages/user/dashboard/RecommendedDishes";
import FavouritesCard from "@/components/pages/user/dashboard/FavouritesCard";
import BookingCard from "@/components/pages/user/dashboard/BookingCard";
import UpcomingEventsCard from "@/components/pages/user/dashboard/UpcomingEventsCard";
import RewardsCard, { RewardsDialog } from "@/components/pages/user/dashboard/RewardsCard";

/** /dashboard/user — the customer's home: greeting, stats, live order, spending, history, suggestions. */
export default function UserDashboard() {
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [range, setRange] = useState(RANGES[0]);

  return (
    <MotionPage>
      <Stagger stagger={0.07} className="space-y-4">
        <StaggerItem><WelcomeHero range={range} onRange={setRange} /></StaggerItem>
        <StaggerItem><StatsRow onOpenRewards={() => setRewardsOpen(true)} /></StaggerItem>

        {/* row 1: live tracker + spending (equal height) */}
        <StaggerItem>
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
            <TrackOrder />
            <AnalyticsCard range={range} />
          </div>
        </StaggerItem>

        {/* row 2: full-width orders + suggestions */}
        <StaggerItem>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <RecentOrders />
            <RecommendedDishes />
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="grid gap-4 lg:grid-cols-3">
            <FavouritesCard />
            <BookingCard />
            <RewardsCard onLearnMore={() => setRewardsOpen(true)} />
          </div>
        </StaggerItem>

        <StaggerItem><UpcomingEventsCard /></StaggerItem>
      </Stagger>
      <RewardsDialog open={rewardsOpen} onOpenChange={setRewardsOpen} />
    </MotionPage>
  );
}
