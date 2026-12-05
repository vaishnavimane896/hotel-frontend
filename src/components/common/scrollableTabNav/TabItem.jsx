import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

/**
 * One tab, rendered either in the scrollable bar ("pill") or in the
 * "All Options" popup ("grid"). A tab with `href` is a router NavLink,
 * otherwise it is a button driven by `active` / `onChange`.
 */
const VARIANTS = {
  pill: {
    layout:
      "flex flex-1 items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap select-none",
    buttonLayout: "h-auto border-0 ",
    active: "text-white scale-[1.02]",
    idle: "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200",
    iconActive: "text-white",
    iconIdle: "text-slate-400 dark:text-slate-500",
    activeStyle: (c) => ({ backgroundColor: c, boxShadow: `0 4px 14px -2px ${c}40` }),
    dataTabId: true,
    labelClass: undefined,
  },
  grid: {
    layout:
      "flex items-center gap-2.5 p-3 rounded-2xl text-xs font-semibold transition-all text-left border cursor-pointer",
    buttonLayout: "h-auto justify-start ",
    active: "border-transparent",
    idle: "bg-slate-50 dark:bg-slate-800/50 border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-primary/50 hover:bg-primary-50/20",
    iconActive: "text-white",
    iconIdle: "text-primary",
    activeStyle: (c) => ({ backgroundColor: c, color: "#ffffff", boxShadow: `0 4px 12px -2px ${c}50` }),
    dataTabId: false,
    labelClass: "truncate",
  },
};

export function TabItem({ tab, variant, active, activeColor, onChange, closeDropdown }) {
  const v = VARIANTS[variant];
  const Icon = tab.icon;
  const stateClass = (on) => (on ? v.active : v.idle);

  const content = (on) => (
    <>
      {Icon ? (
        <Icon className={`h-4 w-4 shrink-0 ${on ? v.iconActive : v.iconIdle}`} />
      ) : null}
      <span className={v.labelClass}>{tab.label}</span>
    </>
  );

  if (tab.href) {
    return (
      <NavLink
        to={tab.href}
        data-tab-id={v.dataTabId ? (tab.id ?? tab.href) : undefined}
        onClick={() => closeDropdown()}
        className={({ isActive: linkActive }) => `${v.layout} ${stateClass(linkActive)}`}
        style={({ isActive: linkActive }) =>
          linkActive ? v.activeStyle(activeColor) : undefined
        }
      >
        {({ isActive: linkActive }) => content(linkActive)}
      </NavLink>
    );
  }

  return (
    <Button variant="ghost"
      data-tab-id={v.dataTabId ? tab.id : undefined}
      type="button"
      onClick={() => {
        onChange(tab.id);
        closeDropdown();
      }}
      style={active ? v.activeStyle(activeColor) : undefined}
      className={`${v.buttonLayout}${v.layout} ${stateClass(active)}`}
    >
      {content(active)}
    </Button>
  );
}
