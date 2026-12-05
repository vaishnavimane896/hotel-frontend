import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { OPEN_MODULES_EVENT, SETTINGS_MODULES } from "@/components/pages/owner/settings/settingsModules";
import SettingsModuleRail from "@/components/pages/owner/settings/SettingsModuleRail";
import SettingsModulesDialog from "@/components/pages/owner/settings/SettingsModulesDialog";

export { SETTINGS_MODULES, OPEN_MODULES_EVENT } from "@/components/pages/owner/settings/settingsModules";

/**
 * One module rail for every settings page. The page title/banner now lives in
 * each page's own Hero (settingsUi → Hero), so this only renders the rail and
 * the "All Modules" quick switcher (opened from the Hero button).
 */
export default function SettingsTopNavbar({ hideRail = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [showQuickModal, setShowQuickModal] = useState(false);
  const [modalSearch, setModalSearch] = useState("");
  const searchRef = useRef(null);

  const currentPath = location.pathname;
  const activeModule =
    SETTINGS_MODULES.find((m) => currentPath.startsWith(m.href)) ||
    SETTINGS_MODULES[0];

  const updateScrollState = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  // The Hero's "All Modules" button asks this navbar to open the switcher.
  useEffect(() => {
    const open = () => {
      setModalSearch("");
      setShowQuickModal(true);
    };
    window.addEventListener(OPEN_MODULES_EVENT, open);
    return () => window.removeEventListener(OPEN_MODULES_EVENT, open);
  }, []);

  // Scroll active tab into view on route change
  useEffect(() => {
    if (!scrollRef.current) return;
    const activeEl = scrollRef.current.querySelector(
      `[data-module-id="${activeModule.id}"]`
    );
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
    updateScrollState();
  }, [location.pathname, activeModule.id]);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -260 : 260,
      behavior: "smooth",
    });
    setTimeout(updateScrollState, 350);
  };

  const filteredModules = SETTINGS_MODULES.filter(
    (m) =>
      m.label.toLowerCase().includes(modalSearch.toLowerCase()) ||
      m.fullTitle.toLowerCase().includes(modalSearch.toLowerCase()) ||
      m.subtitle.toLowerCase().includes(modalSearch.toLowerCase())
  );

  return (
    <div className="w-full">
      {/* Module pill rail (can be hidden; the All Modules switcher below keeps working) */}
      {!hideRail && (
      <SettingsModuleRail
        canScrollLeft={canScrollLeft}
        canScrollRight={canScrollRight}
        currentPath={currentPath}
        handleScroll={handleScroll}
        scrollRef={scrollRef}
        updateScrollState={updateScrollState}
     />
      )}

      {/* Quick Category Switcher Modal (shadcn Dialog: focus trap, Esc to close, aria) */}
      <SettingsModulesDialog
        currentPath={currentPath}
        filteredModules={filteredModules}
        modalSearch={modalSearch}
        navigate={navigate}
        searchRef={searchRef}
        setModalSearch={setModalSearch}
        setShowQuickModal={setShowQuickModal}
        showQuickModal={showQuickModal}
     />
    </div>
  );
}
