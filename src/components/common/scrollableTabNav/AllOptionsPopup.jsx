import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { TabItem } from "./TabItem";

/** Expanded grid popup listing every tab. */
export function AllOptionsPopup({ tabs, activeTab, activeColor, onChange, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="absolute left-0 right-0 mt-3 z-50 bg-card dark:bg-slate-900 border border-border dark:border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Select Category / Option ({tabs.length})
        </span>
        <Button variant="ghost"
          type="button"
          onClick={onClose}
          className="h-auto border-0 text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-semibold cursor-pointer"
        >
          Close ✕
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-64 overflow-y-auto p-1">
        {tabs.map((tab) => (
          <TabItem
            key={tab.href || tab.id}
            tab={tab}
            variant="grid"
            active={activeTab === tab.id}
            activeColor={activeColor}
            onChange={onChange}
            closeDropdown={onClose}
          />
        ))}
      </div>
    </motion.div>
  );
}
