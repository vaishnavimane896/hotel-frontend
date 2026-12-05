import { useEffect } from "react";

const BASE = "DineFlow Bistro";

/** Sets the browser tab title for the current page: usePageTitle("Menu") → "Menu | DineFlow Bistro". */
export default function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | ${BASE}` : previous;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
