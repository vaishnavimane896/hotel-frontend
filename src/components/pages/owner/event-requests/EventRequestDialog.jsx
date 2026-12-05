import { useMemo, useState } from "react";
import { Ban, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import PriceBreakdown from "@/components/common/PriceBreakdown";
import RequestStatusBadge from "@/components/common/RequestStatusBadge";
import { requestErrorText, useSetEventRequestStatus } from "@/api/eventRequestsApi";
import { fmtDate, fmtStamp, inr, localISO } from "@/lib/bookingUtils";
import { computeAmount } from "@/lib/eventRequestUtils";
import { overlappingApproved } from "./eventRequestsConfig";

function Info({ label, children }) {
  return (
    <div className="rounded-xl border bg-card p-3">
      <dt className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 break-words text-sm font-semibold">{children || "—"}</dd>
    </div>
  );
}

/**
 * Review one custom-event request: see everything the guest asked for, approve it (the amount is worked out,
 * the restaurant may change the price per person), decline it, or, once approved, complete or cancel it.
 */
export function EventRequestDialog({ request: r, allRequests, options, onClose, onDone }) {
  const setStatus = useSetEventRequestStatus();
  const [rate, setRate] = useState(String(r.estimate.ratePerPerson));
  const [adminNote, setAdminNote] = useState(r.adminNote || "");
  const [reason, setReason] = useState("");
  const [mode, setMode] = useState("review"); // review | reject (decline a pending request / cancel an approved one)
  const [error, setError] = useState("");

  const pending = r.status === "Pending";
  const approved = r.status === "Approved";
  const rateNumber = Number(rate);
  const rateError = rate.trim() === "" || !Number.isInteger(rateNumber) || rateNumber < 0 || rateNumber > 100000 ? "Enter the price per person in whole rupees." : "";
  const preview = useMemo(() => (pending && options && !rateError ? computeAmount(options, { ratePerPerson: rateNumber, seats: r.seats }) : null), [pending, options, rateError, rateNumber, r.seats]);
  const clashes = useMemo(() => (pending ? overlappingApproved(allRequests, r) : []), [pending, allRequests, r]);
  const reasonError = reason.trim().length < 3 ? "Add a short reason (at least 3 characters)." : "";
  const today = localISO();
  const arrived = r.date <= today; // an event can be completed once its date has come
  const dateGone = pending && r.date < today; // too late to approve

  const run = async (body, message) => {
    setError("");
    try {
      await setStatus.mutateAsync({ id: r.id, ...body });
      onDone(message);
    } catch (err) {
      setError(requestErrorText(err));
    }
  };

  const approve = () => {
    if (rateError) { setError(rateError); return; }
    run({ status: "Approved", ratePerPerson: rateNumber, ...(adminNote.trim() ? { adminNote: adminNote.trim() } : {}) }, `“${r.title}” approved. Amount: ${inr(preview?.total)}.`);
  };
  const reject = () => {
    if (reasonError) { setError(reasonError); return; }
    run({ status: pending ? "Declined" : "Cancelled", reason: reason.trim() }, `“${r.title}” ${pending ? "declined" : "cancelled"}.`);
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="pr-6 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <DialogTitle className="text-xl font-extrabold tracking-tight">{r.title}</DialogTitle>
            <RequestStatusBadge status={r.status} />
          </div>
          <DialogDescription>{r.id} · requested {fmtStamp(r.createdAt)}</DialogDescription>
        </DialogHeader>

        <dl className="grid gap-2 sm:grid-cols-3">
          <Info label="Event type">{r.eventType}</Info>
          <Info label="Category">{r.category}</Info>
          <Info label="Seats">{r.seats}</Info>
          <Info label="Date">{fmtDate(r.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</Info>
          <Info label="Time">{r.time}</Info>
          <Info label="Payment">{r.payment}</Info>
          <Info label="Guest">{r.name}</Info>
          <Info label="Phone"><a href={`tel:${r.phone}`} className="text-primary hover:underline">{r.phone}</a></Info>
          <Info label="Email">{r.email}</Info>
        </dl>
        {r.note && <p className="rounded-xl bg-secondary px-4 py-3 text-sm"><span className="font-bold">Guest note: </span>{r.note}</p>}
        {(r.status === "Declined" || r.status === "Cancelled") && r.cancelReason && <p className="rounded-xl bg-secondary px-4 py-3 text-sm"><span className="font-bold">Reason: </span>{r.cancelReason}</p>}
        {r.adminNote && !pending && <p className="rounded-xl bg-secondary px-4 py-3 text-sm"><span className="font-bold">Your message to the guest: </span>{r.adminNote}</p>}

        {dateGone && <Alert variant="warning"><AlertDescription>The event date has already passed, so this request can only be declined.</AlertDescription></Alert>}
        {clashes.length > 0 && (
          <Alert variant="warning"><AlertDescription>
            {clashes.length === 1 ? "Another approved event overlaps this time:" : `${clashes.length} approved events overlap this time:`}{" "}
            {clashes.map((c) => `${c.title} (${c.time})`).join(", ")}.
          </AlertDescription></Alert>
        )}

        {/* the amount: the final quote once approved, otherwise a live preview that follows the price per person */}
        {r.quote ? (
          <PriceBreakdown amount={r.quote} totalLabel="Final amount" />
        ) : pending ? (
          <div className="grid gap-3">
            <PriceBreakdown amount={preview || r.estimate} totalLabel={preview ? "Amount if approved" : "Estimated total"} />
            {mode === "review" && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="er-rate">Price per person (₹)</Label>
                  <Input id="er-rate" type="number" inputMode="numeric" min={0} value={rate} onChange={(e) => { setRate(e.target.value); setError(""); }} aria-invalid={!!rateError} className="h-11" />
                  <p className={rateError ? "text-xs text-destructive" : "text-xs text-muted-foreground"}>{rateError || `Suggested ${inr(r.estimate.ratePerPerson)} for ${r.eventType} · ${r.category}. Change it to quote a different price.`}</p>
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="er-note">Message to the guest (optional)</Label>
                  <Textarea id="er-note" value={adminNote} onChange={(e) => setAdminNote(e.target.value)} maxLength={300} rows={3} placeholder="Hall details, menu, advance, timings…" />
                </div>
              </div>
            )}
          </div>
        ) : (
          <PriceBreakdown amount={r.estimate} totalLabel="Estimated total" />
        )}

        {mode === "reject" && (
          <div className="grid gap-1.5">
            <Label htmlFor="er-reason">{pending ? "Reason for declining" : "Reason for cancelling"}</Label>
            <Textarea id="er-reason" value={reason} onChange={(e) => { setReason(e.target.value); setError(""); }} maxLength={200} rows={2} placeholder="The guest will see this" />
          </div>
        )}

        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}

        {(pending || approved) && (
          <div className="flex flex-wrap items-center gap-2">
            {mode === "review" ? (
              <>
                {pending && <Button type="button" onClick={approve} disabled={setStatus.isPending || !!rateError || dateGone} className="h-10 rounded-full bg-emerald-600 px-5 text-xs font-bold text-white hover:bg-emerald-700">{setStatus.isPending ? <Loader2 className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}Approve event</Button>}
                {approved && (
                  <Button type="button" onClick={() => run({ status: "Completed" }, `“${r.title}” marked as completed.`)} disabled={setStatus.isPending || !arrived} className="h-10 rounded-full px-5 text-xs font-bold">
                    {setStatus.isPending ? <Loader2 className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}Mark completed
                  </Button>
                )}
                <Button type="button" variant="outline" onClick={() => { setMode("reject"); setError(""); }} disabled={setStatus.isPending} className="h-10 rounded-full px-5 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700">
                  {pending ? <XCircle className="size-4" /> : <Ban className="size-4" />}{pending ? "Decline" : "Cancel event"}
                </Button>
                {approved && !arrived && <p className="text-[11px] text-muted-foreground">You can mark it completed once the event date arrives.</p>}
              </>
            ) : (
              <>
                <Button type="button" onClick={reject} disabled={setStatus.isPending} className="h-10 rounded-full bg-rose-600 px-5 text-xs font-bold text-white hover:bg-rose-700">{setStatus.isPending && <Loader2 className="size-4 animate-spin" />}{pending ? "Confirm decline" : "Confirm cancel"}</Button>
                <Button type="button" variant="ghost" onClick={() => { setMode("review"); setError(""); }} disabled={setStatus.isPending} className="h-10 rounded-full px-4 text-xs">Back</Button>
              </>
            )}
          </div>
        )}

        {r.history?.length > 0 && (
          <>
            <Separator />
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">History</p>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {r.history.map((h, i) => <li key={`${h.at}-${i}`}><span className="font-semibold text-foreground">{h.status}</span> · {h.by} · {fmtStamp(h.at)}{h.reason ? ` · ${h.reason}` : ""}</li>)}
              </ul>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
