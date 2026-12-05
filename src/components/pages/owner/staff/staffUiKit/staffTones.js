/* ------------------------------------------------------------------ *
 * Shared look & feel for every Staff tab.
 * Tailwind needs complete class names, so tones are spelled out.
 * ------------------------------------------------------------------ */

const toneDefs = {
  orange: {
    tile: "from-primary-400 to-primary-600 shadow-primary-500/30",
    soft: "bg-primary-50 text-primary-700 ring-primary-200/70 dark:bg-primary-500/15 dark:text-primary-300 dark:ring-primary-500/20",
    wash: "from-primary-50 via-white to-white dark:from-primary-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-primary-400 to-amber-400",
    text: "text-primary-600 dark:text-primary-400",
    bar: "bg-primary-500",
    hex: "#2d5bff",
  },
  blue: {
    tile: "from-blue-400 to-blue-600 shadow-blue-500/30",
    soft: "bg-blue-50 text-blue-700 ring-blue-200/70 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/20",
    wash: "from-blue-50 via-white to-white dark:from-blue-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-blue-400 to-cyan-400",
    text: "text-blue-600 dark:text-blue-400",
    bar: "bg-blue-500",
    hex: "#3B82F6",
  },
  emerald: {
    tile: "from-emerald-400 to-emerald-600 shadow-emerald-500/30",
    soft: "bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/20",
    wash: "from-emerald-50 via-white to-white dark:from-emerald-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-emerald-400 to-teal-400",
    text: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    hex: "#10B981",
  },
  violet: {
    tile: "from-violet-400 to-violet-600 shadow-violet-500/30",
    soft: "bg-violet-50 text-violet-700 ring-violet-200/70 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-500/20",
    wash: "from-violet-50 via-white to-white dark:from-violet-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-violet-400 to-fuchsia-400",
    text: "text-violet-600 dark:text-violet-400",
    bar: "bg-violet-500",
    hex: "#8B5CF6",
  },
  rose: {
    tile: "from-rose-400 to-rose-600 shadow-rose-500/30",
    soft: "bg-rose-50 text-rose-700 ring-rose-200/70 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/20",
    wash: "from-rose-50 via-white to-white dark:from-rose-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-rose-400 to-pink-400",
    text: "text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
    hex: "#F43F5E",
  },
  amber: {
    tile: "from-amber-400 to-amber-600 shadow-amber-500/30",
    soft: "bg-amber-50 text-amber-700 ring-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/20",
    wash: "from-amber-50 via-white to-white dark:from-amber-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-amber-400 to-yellow-300",
    text: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
    hex: "#F59E0B",
  },
  sky: {
    tile: "from-sky-400 to-sky-600 shadow-sky-500/30",
    soft: "bg-sky-50 text-sky-700 ring-sky-200/70 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-500/20",
    wash: "from-sky-50 via-white to-white dark:from-sky-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-sky-400 to-indigo-400",
    text: "text-sky-600 dark:text-sky-400",
    bar: "bg-sky-500",
    hex: "#0EA5E9",
  },
  indigo: {
    tile: "from-indigo-400 to-indigo-600 shadow-indigo-500/30",
    soft: "bg-indigo-50 text-indigo-700 ring-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/20",
    wash: "from-indigo-50 via-white to-white dark:from-indigo-500/10 dark:via-slate-900 dark:to-slate-900",
    band: "from-indigo-400 to-purple-400",
    text: "text-indigo-600 dark:text-indigo-400",
    bar: "bg-indigo-500",
    hex: "#6366F1",
  },
  stone: {
    tile: "from-slate-400 to-slate-600 shadow-slate-500/30",
    soft: "bg-slate-100 text-slate-600 ring-slate-200/70 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
    wash: "from-slate-50 via-white to-white dark:from-slate-800/40 dark:via-slate-900 dark:to-slate-900",
    band: "from-slate-400 to-slate-300",
    text: "text-slate-600 dark:text-slate-400",
    bar: "bg-slate-400",
    hex: "#64748b",
  },
};

// Aliases for names used in data files, plus a safe fallback so an unknown
// tone name can never crash the page.
toneDefs.purple = toneDefs.violet;
toneDefs.green = toneDefs.emerald;
toneDefs.gray = toneDefs.stone;
export const tones = new Proxy(toneDefs, {
  get: (target, key) => target[key] ?? target.orange,
});

export const roleTone = {
  Chef: "blue",
  Manager: "violet",
  Waiter: "indigo",
  Cashier: "orange",
  Bartender: "amber",
  Cleaner: "rose",
  Delivery: "emerald",
  Admin: "sky",
};

export const statusTone = { Active: "emerald", "On Leave": "amber", Inactive: "stone" };
