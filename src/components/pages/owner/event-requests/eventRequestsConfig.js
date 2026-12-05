import { toMinutes } from "@/lib/bookingUtils";
import { splitTime } from "@/lib/eventRequestUtils";

/** Tabs of the owner "Event Requests" page. `match` decides which requests a tab lists. */
export const REQUEST_TABS = [
  { id: "pending", label: "Pending", match: (r) => r.status === "Pending" },
  { id: "approved", label: "Approved", match: (r) => r.status === "Approved" },
  { id: "completed", label: "Completed", match: (r) => r.status === "Completed" },
  { id: "closed", label: "Declined / Cancelled", match: (r) => r.status === "Declined" || r.status === "Cancelled" },
  { id: "all", label: "All requests", match: () => true },
];

/** Approved events on the same day whose time overlaps this request (the restaurant may want to know before approving). */
export function overlappingApproved(requests, request) {
  const [start, end] = splitTime(request.time);
  const from = toMinutes(start);
  const to = toMinutes(end);
  return requests.filter((o) => {
    if (o.id === request.id || o.status !== "Approved" || o.date !== request.date) return false;
    const [os, oe] = splitTime(o.time);
    return toMinutes(os) < to && from < toMinutes(oe);
  });
}
