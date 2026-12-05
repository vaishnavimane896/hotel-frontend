import { usePendingEventRequestCount } from "@/api/eventRequestsApi";

/** Orange count next to "Event Requests" in the sidebar: how many requests wait for approval (hidden when none, or when the sidebar is collapsed). */
export default function EventRequestsBadge() {
  const count = usePendingEventRequestCount();
  if (!count) return null;
  return (
    <span aria-label={`${count} waiting for approval`} className="ml-auto grid min-w-5 place-items-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold leading-5 text-white group-data-[collapsible=icon]:hidden">
      {count > 99 ? "99+" : count}
    </span>
  );
}
