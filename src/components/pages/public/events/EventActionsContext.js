import { createContext, useContext } from "react";

const EventActionsContext = createContext(null);

export function useEventActions() {
  const actions = useContext(EventActionsContext);
  if (!actions) {
    throw new Error("useEventActions must be used within EventActionsProvider");
  }
  return actions;
}

export default EventActionsContext;
