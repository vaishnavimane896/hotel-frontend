import { createContext, useContext } from "react";

const noop = () => {};

/** Safe defaults so DishCard & friends still render if used outside the customer layout. */
export const PublicUiContext = createContext({
  dish: null, panel: null, panelData: null,
  openDish: noop, closeDish: noop, openPanel: noop, closePanel: noop,
});

export const usePublicUi = () => useContext(PublicUiContext);
