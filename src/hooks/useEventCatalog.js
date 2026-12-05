import { useCallback } from "react";
import { useCreateEvent, useDeleteEvent, useEventList, useUpdateEvent } from "@/api/eventsApi";

/**
 * The restaurant's events, stored on the server so every device sees the same list.
 * The owner module creates / edits / publishes them; the public Events page, the customer dashboard and
 * the booking rules (useBookings) all read the same list, so an event the owner publishes is bookable straight away.
 * An event with `published: false` is a draft: only the dashboard sees it.
 *
 * addEvent / updateEvent / removeEvent return promises (they reject with the server's message on failure).
 */
export function useEventCatalog() {
  const { events, isLoading, isError } = useEventList();
  const create = useCreateEvent();
  const update = useUpdateEvent();
  const remove = useDeleteEvent();

  const addEvent = useCallback((draft) => create.mutateAsync(draft), [create]);
  const updateEvent = useCallback((id, patch) => update.mutateAsync({ id, ...patch }), [update]);
  const removeEvent = useCallback((id) => remove.mutateAsync(id), [remove]);

  return { events, isLoading, isError, addEvent, updateEvent, removeEvent, saving: create.isPending || update.isPending || remove.isPending };
}

export default useEventCatalog;
