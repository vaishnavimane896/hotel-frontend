import { useCallback, useMemo, useRef, useState } from "react";
import EventActionsContext from "./EventActionsContext";
import CustomEventDialog from "./CustomEventDialog";
import EventBookingDialog from "./EventBookingDialog";
import EventDetailsDialog from "./EventDetailsDialog";
import useCustomerGate from "@/hooks/public/useCustomerGate";

export function EventActionsProvider({ children }) {
  const [active, setActive] = useState(null);
  const sequence = useRef(0);
  const { requireLogin } = useCustomerGate();
  const openDetails = useCallback((event) => setActive({ type: "details", event, instance: ++sequence.current }), []);
  const openBooking = useCallback((event) => {
    if (!requireLogin("Sign in to book event seats.")) { setActive(null); return; }
    setActive({ type: "booking", event, instance: ++sequence.current });
  }, [requireLogin]);
  const openPrivateInquiry = useCallback(() => {
    if (!requireLogin("Sign in to plan a private event.")) return;
    setActive({ type: "private", instance: ++sequence.current });
  }, [requireLogin]);
  const openCustomEvent = useCallback(() => {
    if (!requireLogin("Sign in to create your own event.")) return;
    setActive({ type: "custom", instance: ++sequence.current });
  }, [requireLogin]);
  const close = useCallback(() => setActive(null), []);
  const value = useMemo(() => ({ openDetails, openBooking, openPrivateInquiry, openCustomEvent }), [openDetails, openBooking, openPrivateInquiry, openCustomEvent]);

  return <EventActionsContext.Provider value={value}>
    {children}
    {active?.type === "details" && <EventDetailsDialog key={`details-${active.instance}`} event={active.event} open onOpenChange={(open) => !open && close()} onBook={openBooking} />}
    {(active?.type === "booking" || active?.type === "private") && <EventBookingDialog key={`booking-${active.instance}`} event={active.type === "booking" ? active.event : null} privateInquiry={active.type === "private"} open onOpenChange={(open) => !open && close()} />}
    {active?.type === "custom" && <CustomEventDialog key={`custom-${active.instance}`} open onOpenChange={(open) => !open && close()} />}
  </EventActionsContext.Provider>;
}

export default EventActionsProvider;
