import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { CANCEL_REASONS, nextActionLabel } from "@/lib/orderUtils";

export function OrderDetailsFooter({
  order,
  cancelling,
  setCancelling,
  reason,
  setReason,
  canCancel,
  next,
  onAdvance,
  onConfirmCancel,
}) {
  return (
    <div className="shrink-0 border-t border-slate-100 bg-slate-50/70 px-5 py-3">
      {cancelling ? (
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-slate-700">Why is this order being cancelled?</p>
          <div className="flex flex-wrap gap-1.5">
            {CANCEL_REASONS.map((r) => (
              <Button variant="ghost"
                key={r}
                type="button"
                onClick={() => setReason(r)}
                className={`h-auto rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                  reason === r
                    ? "border-rose-500 bg-rose-500 text-white"
                    : "border-border bg-card text-slate-600 hover:border-rose-300"
                }`}
              >
                {r}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setCancelling(false)} className="h-9 gap-1 rounded-xl text-xs font-bold">
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </Button>
            <Button
              type="button"
              disabled={!reason}
              onClick={onConfirmCancel}
              className="h-9 flex-1 rounded-xl bg-rose-500 text-xs font-bold text-white hover:bg-rose-600 disabled:opacity-50"
            >
              Confirm Cancellation
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {canCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setCancelling(true)}
              className="h-9 rounded-xl border-rose-200 px-3 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700"
            >
              Cancel
            </Button>
          )}
          {next && (
            <Button
              type="button"
              onClick={onAdvance}
              className="h-9 flex-1 gap-1.5 rounded-xl bg-primary-500 text-xs font-bold text-white shadow-md shadow-primary-500/25 hover:bg-primary-600"
            >
              {nextActionLabel(order)} <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
