import { useRef, useState, useEffect, useCallback } from "react";

/**
 * Tracks horizontal overflow of the tab bar (for arrows / edge fades),
 * exposes a smooth scroll helper and keeps the active tab centered.
 */
export function useTabScroll(tabsLength, activeTab) {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const scrollByAmount = (dir) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.6, 160), behavior: "smooth" });
  };

  // Track overflow so arrows / fades only show when needed
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateScrollState);
      ro.observe(el);
    }
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      ro?.disconnect();
    };
  }, [updateScrollState, tabsLength]);

  // Keep the active tab centered inside the bar (never scrolls the page itself)
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const activeEl = el.querySelector(`[data-tab-id="${activeTab}"]`);
    if (!activeEl) return;
    const target = activeEl.offsetLeft - el.clientWidth / 2 + activeEl.offsetWidth / 2;
    el.scrollTo({ left: Math.max(target, 0), behavior: "smooth" });
  }, [activeTab]);

  return { scrollContainerRef, canScrollLeft, canScrollRight, scrollByAmount };
}
