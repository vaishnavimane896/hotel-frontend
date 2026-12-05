import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleCheck } from "lucide-react";
import { useUserStore } from "@/context/user/userDashboardStore";
import { Button } from "@/components/ui/button";

/** One lightweight toast (bottom centre). Triggered through `useUserStore.getState().showToast(...)`. */
export default function ToastHost() {
  const toast = useUserStore((s) => s.toast);
  const hide = useUserStore((s) => s.hideToast);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(hide, 2800);
    return () => clearTimeout(t);
  }, [toast, hide]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-2xl"
          >
            <CircleCheck className="size-4 shrink-0 text-emerald-400" />
            <span className="font-medium">{toast.message}</span>
            {toast.actionLabel ? (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => { toast.onAction?.(); hide(); }}
                className="ml-1 h-auto rounded-lg px-2 py-1 text-xs font-bold text-primary-300 hover:bg-white/10 hover:text-primary-300 dark:hover:bg-white/10"
              >
                {toast.actionLabel}
              </Button>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
