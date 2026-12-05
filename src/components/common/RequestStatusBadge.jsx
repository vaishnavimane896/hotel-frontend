import { Badge } from "@/components/ui/badge";
import { requestStatusTone } from "@/lib/eventRequestUtils";
import { cn } from "@/lib/utils";

/** Status pill of a custom event request: Pending, Approved, Declined, Cancelled or Completed. */
export default function RequestStatusBadge({ status, className }) {
  return <Badge variant="outline" className={cn("h-auto rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1", requestStatusTone(status), className)}>{status}</Badge>;
}
