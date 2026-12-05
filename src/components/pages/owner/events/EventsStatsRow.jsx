import { ArrowRight, ArrowUp, CalendarCheck, CalendarDays, History, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OwnerStat } from "@/components/pages/owner/shared/ownerKit";

export function EventsStatsRow({ stats, onViewHistory }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <OwnerStat label="Total Events" value={stats.total} icon={CalendarDays} tone="primary">
        <span className="flex items-center gap-1 text-emerald-600"><ArrowUp className="size-3.5" />+{stats.totalThisMonth} this month</span>
      </OwnerStat>
      <OwnerStat label="Upcoming Events" value={stats.upcoming} icon={CalendarCheck} tone="green">
        <span className="flex items-center gap-1 text-emerald-600"><ArrowUp className="size-3.5" />+{stats.upcomingThisMonth} this month</span>
      </OwnerStat>
      <OwnerStat label="Past Events" value={stats.past} icon={History} tone="purple">
        <Button type="button" variant="link" size="xs" onClick={onViewHistory} className="h-auto gap-1 p-0 text-[11px] font-bold text-slate-600 hover:text-primary-600 dark:text-slate-300">View history<ArrowRight className="size-3.5" /></Button>
      </OwnerStat>
      <OwnerStat label="Total Attendees" value={stats.attendees} icon={UsersRound} tone="orange">
        <span className={stats.needs ? "text-orange-600" : "text-emerald-600"}>{stats.needs ? `${stats.needs} need response` : "All requests answered"}</span>
      </OwnerStat>
    </div>
  );
}
