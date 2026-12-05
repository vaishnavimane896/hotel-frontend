import { QrCode, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Choice } from "./CheckoutField";

/** Dine-in only: QR table card / free-table picker + guest count. */
export function DineInSection({
  qrRef,
  qrUnknown,
  qrTable,
  clearQrTable,
  freeTables,
  tablesLoading,
  tableId,
  setTableId,
  guests,
  setGuests,
  tableError,
}) {
  return (
    <div className="space-y-3">
      {qrRef && qrUnknown && (
        <p role="status" className="rounded-lg bg-amber-50 p-3 text-xs font-medium text-amber-900">
          We couldn&apos;t find a free table for that link ({qrRef}). It may be taken right now, so pick another table below or ask a team member.
          <Button variant="unstyled" type="button" onClick={clearQrTable} className="ml-1 underline">Dismiss</Button>
        </p>
      )}
      {qrTable ? (
        <div className="flex items-center gap-3 rounded-xl border border-primary/30 bg-secondary/60 p-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground"><QrCode className="size-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">Table {qrTable.number}</p>
            <p className="truncate text-xs text-muted-foreground">{qrTable.name} · {qrTable.section} · seats {qrTable.capacity}</p>
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={clearQrTable} className="text-xs">Change</Button>
        </div>
      ) : (
        <Field label="Choose your table" error={tableError}>
          {tablesLoading ? (
            <p className="text-xs text-muted-foreground">Checking free tables…</p>
          ) : freeTables.length === 0 ? (
            <p className="rounded-lg bg-amber-50 p-3 text-xs font-medium text-amber-900">All tables are taken right now. Try pickup or delivery, or book a table for later.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {freeTables.map((t) => (
                <Choice key={t.id} active={tableId === t.id} onClick={() => setTableId(t.id)} className="text-left">
                  <span className="block text-sm font-semibold">{t.number}</span>
                  <span className="block text-[11px] font-normal text-muted-foreground">{t.capacity} seats · {t.section}</span>
                </Choice>
              ))}
            </div>
          )}
        </Field>
      )}
      <Field label="Guests">
        <div className="flex flex-wrap items-center gap-1.5">
          <Users className="size-4 text-muted-foreground" />
          {[1, 2, 3, 4, 5, 6].map((n) => <Choice key={n} active={guests === n} onClick={() => setGuests(n)} className="size-9 px-0 text-center">{n}</Choice>)}
        </div>
      </Field>
    </div>
  );
}
