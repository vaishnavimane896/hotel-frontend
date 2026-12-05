import { BOOKING_KINDS, STATUS, inr } from "@/lib/bookingUtils";
import { Button } from "@/components/ui/button";
import {
  Check,
  ChevronRight,
  Clock3,
  Download,
  Eye,
  MapPin,
  MoreVertical,
  Phone,
  Ticket,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { DotBadge } from "@/components/pages/owner/shared/ownerKit";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { KIND_ICON } from "@/components/pages/public/booking/bookingConst";
import {
  accentOf,
  actionsFor,
  chip,
  dayParts,
  detailsOf,
  downloadSummary,
  reasonOf,
  tileTone,
} from "@/components/pages/owner/bookings/bookingsUtils";
import { cn } from "@/lib/utils";

export default function BookingsList({
  pageRows,
  runAction,
  setSel,
  setStatus,
}) {
  return (
    <>
      <ul className="space-y-3">
        {pageRows.map((b) => {
          const Icon = KIND_ICON[b.kind] || KIND_ICON.default;
          const { day, month } = dayParts(b.date);
          const acts = actionsFor(b);
          const quick = acts.find((a) => !a.reasons && a.tone === "primary");
          const others = acts.filter((a) => a !== quick);
          const reason = [STATUS.CANCELLED, STATUS.DECLINED, STATUS.NO_SHOW].includes(b.status) ? reasonOf(b) : "";
          const open = () => setSel({ id: b.id });
          return (
            <li
              key={b.id}
              role="button"
              tabIndex={0}
              onClick={open}
              onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(); } }}
              className={cn(
                "group relative flex cursor-pointer flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 pl-5 shadow-sm outline-none transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg focus-visible:ring-3 focus-visible:ring-primary/30 sm:flex-row sm:items-center",
                b.status === STATUS.PENDING && "bg-amber-50/40",
              )}
            >
              <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1.5", accentOf(b.status))} />

              <div className={cn("flex size-[68px] shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md", tileTone[b.kind] || tileTone.table)}>
                <span className="text-2xl font-extrabold leading-none">{day}</span>
                <span className="mt-1 text-[10px] font-bold tracking-widest opacity-90">{month}</span>
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="truncate text-base font-bold text-foreground">{b.name}</h3>
                  <DotBadge status={b.status} />
                </div>
                <p className="flex items-center gap-1.5 truncate text-xs text-muted-foreground"><MapPin className="size-3.5 shrink-0" />{detailsOf(b)}<span className="text-border">•</span>{b.id}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={chip}><Clock3 className="size-3.5 text-primary" />{b.time}</span>
                  <span className={chip}><Users className="size-3.5 text-primary" />{b.guests} {b.guests === 1 ? "guest" : "guests"}</span>
                  <span className={chip}><Icon className="size-3.5 text-primary" />{BOOKING_KINDS[b.kind]?.label}</span>
                  <span className={chip}><Phone className="size-3.5 text-primary" />{b.phone}</span>
                  {b.kind === "event" && <span className={chip}><Ticket className="size-3.5 text-primary" />{inr(b.total)}{b.paid ? " · paid" : ""}</span>}
                </div>
                {reason && <p className="line-clamp-1 text-[11px] font-medium text-rose-600">Reason: {reason}</p>}
              </div>

              {/* One main action + a "more" menu. Clicks here must not open the details dialog. */}
              <div className="flex shrink-0 items-center gap-2 sm:justify-end" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                {quick ? (
                  <Button type="button" onClick={() => setStatus(b.id, quick.to)} className="h-10 rounded-full bg-primary px-5 text-xs font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-600"><Check className="size-4" />{quick.label}</Button>
                ) : b.status === STATUS.COMPLETED ? (
                  <Button type="button" variant="outline" onClick={() => downloadSummary(b)} className="h-10 rounded-full border-border px-5 text-xs font-bold text-primary-700"><Download className="size-4" />Summary</Button>
                ) : (
                  <Button type="button" variant="outline" onClick={open} className="h-10 rounded-full border-border px-5 text-xs font-bold text-primary-700">Details<ChevronRight className="size-4" /></Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button type="button" variant="outline" aria-label="More actions" className="size-10 rounded-full p-0 text-muted-foreground hover:text-foreground" />}>
                    <MoreVertical className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="min-w-44 rounded-xl">
                    <DropdownMenuItem className="cursor-pointer gap-2 text-xs font-semibold" onClick={open}><Eye className="size-4" />View details</DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer gap-2 text-xs font-semibold" onClick={() => downloadSummary(b)}><Download className="size-4" />Download summary</DropdownMenuItem>
                    {others.length > 0 && <DropdownMenuSeparator />}
                    {others.map((a) => (
                      <DropdownMenuItem key={a.label} className="cursor-pointer gap-2 text-xs font-semibold text-rose-600 focus:text-rose-700" onClick={() => runAction(b, a)}>
                        {a.label === "Cancel" ? <Trash2 className="size-4" /> : <X className="size-4" />}{a.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
