import { useCallback, useMemo } from "react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { requestErrorText, useCancelEventRequest, useEventRequestOptions, useMyEventRequests } from "@/api/eventRequestsApi";
import { isRequestOpen } from "@/lib/eventRequestUtils";
import EventRequestCard from "./EventRequestCard";

/** Body of the "My event requests" panel on the customer's Events page. */
export default function MyEventRequests({ onCreate }) {
  const { data, isLoading, isError, error, refetch } = useMyEventRequests();
  const options = useEventRequestOptions({ scope: "guest" }).data;
  const cancel = useCancelEventRequest();

  // Open requests first (soonest event on top), then the finished ones (newest first).
  const rows = useMemo(() => {
    const list = data ?? [];
    return [
      ...list.filter(isRequestOpen).sort((a, b) => a.date.localeCompare(b.date)),
      ...list.filter((r) => !isRequestOpen(r)).sort((a, b) => b.createdAt - a.createdAt),
    ];
  }, [data]);

  const onCancel = useCallback(
    (id) => cancel.mutateAsync(id).then(() => ({ ok: true })).catch((err) => ({ ok: false, error: requestErrorText(err) })),
    [cancel],
  );

  if (isLoading) return <div className="grid gap-3 lg:grid-cols-2" role="status" aria-label="Loading your event requests"><Skeleton className="h-40 w-full rounded-2xl" /><Skeleton className="h-40 w-full rounded-2xl" /></div>;
  if (isError) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center" role="alert">
        <p className="text-sm text-muted-foreground">{requestErrorText(error)}</p>
        <Button type="button" variant="outline" size="sm" onClick={() => refetch()} className="rounded-full">Try again</Button>
      </div>
    );
  }
  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary"><Sparkles className="size-5" /></span>
        <p className="max-w-sm text-sm text-muted-foreground">Planning a birthday, reception or wedding? Create your own event and the restaurant will approve it and share the amount.</p>
        <Button type="button" onClick={onCreate} className="rounded-full font-bold"><Plus className="size-4" />Create your event</Button>
      </div>
    );
  }
  return <ul className="grid gap-3 lg:grid-cols-2">{rows.map((r) => <EventRequestCard key={r.id} request={r} cancelHours={options?.cancelHours} onCancel={onCancel} />)}</ul>;
}
