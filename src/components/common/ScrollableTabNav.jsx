import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Card } from "@/components/ui/card";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTabScroll } from "./scrollableTabNav/useTabScroll";
import { ScrollArrow } from "./scrollableTabNav/ScrollArrow";
import { TabItem } from "./scrollableTabNav/TabItem";
import { AllOptionsPopup } from "./scrollableTabNav/AllOptionsPopup";

/**
 * ScrollableTabNav
 * A horizontally scrollable pill nav (hidden scrollbar, edge fade, arrow buttons).
 * Set `showAllOptions` (default true) to false to hide the "All Options" dropdown.
 *
 * Two modes, chosen per-tab:
 * - State mode (default): tabs use `id`, active state comes from `activeTab`,
 *   clicking calls `onChange(id)`.
 * - Route-link mode: give a tab an `href` and it renders as a NavLink
 *   instead of a button, with router-driven active state. Mix-and-match
 *   is fine, but typically a tab list is all-links or all-state.
 */
export default function ScrollableTabNav({
  tabs,
  activeTab,
  onChange,
  activeColor = "#2d5bff",
  className = "",
  dropdownThreshold = 6,
  action,
  showAllOptions = true,
}) {
  const [showAllDropdown, setShowAllDropdown] = useState(false);
  const showDropdown = showAllOptions && tabs.length > dropdownThreshold;
  const { scrollContainerRef, canScrollLeft, canScrollRight, scrollByAmount } =
    useTabScroll(tabs.length, activeTab);
  const closeDropdown = () => setShowAllDropdown(false);

  const fadeMask = `linear-gradient(to right, ${canScrollLeft ? "transparent 0, #000 20px" : "#000 0"}, ${canScrollRight ? "#000 calc(100% - 20px), transparent 100%" : "#000 100%"})`;

  return (
    <div className={`relative w-full ${className}`}>
      <Card className="rounded-full p-1.5 sm:p-2 overflow-hidden">
        <div className="flex items-center gap-2 w-full">
          {/* Left arrow (only when content is hidden on the left) */}
          {canScrollLeft && <ScrollArrow direction="left" onClick={() => scrollByAmount(-1)} />}

          {/* Scrollable Tabs Container (scrollbar hidden, soft edge fade) */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto flex-1 min-w-0 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            style={{ WebkitMaskImage: fadeMask, maskImage: fadeMask }}
          >
            {tabs.map((tab) => (
              <TabItem
                key={tab.href || tab.id}
                tab={tab}
                variant="pill"
                active={activeTab === tab.id}
                activeColor={activeColor}
                onChange={onChange}
                closeDropdown={closeDropdown}
              />
            ))}
          </div>

          {/* Right arrow (only when content is hidden on the right) */}
          {canScrollRight && <ScrollArrow direction="right" onClick={() => scrollByAmount(1)} />}

          {/* Divider & Action / "All Options" Fixed Section */}
          {(showDropdown || action) && (
            <div className="flex items-center gap-2 pl-2 border-l border-border dark:border-slate-800 shrink-0">
              {action}
              {showDropdown && (
                <Button variant="ghost"
                  type="button"
                  onClick={() => setShowAllDropdown((prev) => !prev)}
                  className="h-auto justify-start group flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-primary hover:text-white transition-all shadow-sm border border-slate-200/60 dark:border-slate-700 cursor-pointer"
                >
                  <LayoutGrid className="h-3.5 w-3.5 text-primary group-hover:text-white" />
                  <span>All Options</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      showAllDropdown ? "rotate-180" : ""
                    }`}
                  />
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Expanded Grid Popup Card */}
      <AnimatePresence>
        {showDropdown && showAllDropdown && (
          <AllOptionsPopup
            tabs={tabs}
            activeTab={activeTab}
            activeColor={activeColor}
            onChange={onChange}
            onClose={closeDropdown}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
