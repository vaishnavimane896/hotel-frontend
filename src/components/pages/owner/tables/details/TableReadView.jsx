import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QrCode, Users, MapPin, Copy, Sparkles, LayoutGrid } from "lucide-react";
import FormSectionCard from "@/components/common/FormSectionCard";
import { STATUSES } from "../tablesConfig";
import { ACCENT, VIOLET, statusDotStyles } from "./detailsConfig";
import TablePreview from "./TablePreview";

/** Read-only view: overview, quick status buttons and QR ordering info. */
export default function TableReadView({ table, onSave }) {
  return (
  <motion.div
    key="read"
    initial={{ opacity: 0, x: 8 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -8 }}
    transition={{ duration: 0.18 }}
    className="space-y-4"
  >
    <TablePreview
      number={table.number}
      shape={table.shape}
      capacity={table.capacity}
      section={table.section}
    />

    {/* Table Overview */}
    <FormSectionCard icon={Sparkles} label="Table Overview">
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="space-y-0.5">
          <span className="text-muted-foreground block">
            Display Name
          </span>
          <span className="font-medium text-foreground">
            {table.name || "N/A"}
          </span>
        </div>
        <div className="space-y-0.5">
          <span className="text-muted-foreground block">
            Seating Capacity
          </span>
          <span className="font-medium text-foreground flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-muted-foreground" />
            {table.capacity} Seats
          </span>
        </div>
        <div className="space-y-0.5">
          <span className="text-muted-foreground block">
            Physical Shape
          </span>
          <span className="font-medium text-foreground">
            {table.shape}
          </span>
        </div>
        <div className="space-y-0.5">
          <span className="text-muted-foreground block">
            Layout Position
          </span>
          <span className="font-mono text-muted-foreground flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            X: {table.posX}, Y: {table.posY}
          </span>
        </div>
      </div>
    </FormSectionCard>

    {/* Quick Status Update */}
    <FormSectionCard icon={LayoutGrid} label="Quick Status Update">
      <div className="grid grid-cols-2 gap-2">
        {STATUSES.map((status) => (
          <Button
            key={status}
            variant={
              table.status === status ? "default" : "outline"
            }
            size="sm"
            className="text-xs h-9 rounded-xl justify-start bg-background border-border/80"
            style={
              table.status === status
                ? { backgroundColor: ACCENT, color: "#fff" }
                : undefined
            }
            onClick={() => onSave({ ...table, status })}
          >
            <span
              className={`h-2 w-2 rounded-full mr-2 ${statusDotStyles[status]}`}
            />
            {status}
          </Button>
        ))}
      </div>
    </FormSectionCard>

    {/* QR Code Section */}
    <FormSectionCard icon={QrCode} label="QR Ordering">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-foreground">
          Digital menu access
        </span>
        <Badge
          className="text-[10px] font-medium px-2.5 py-0.5 rounded-full"
          style={
            table.qrEnabled
              ? { backgroundColor: `${VIOLET}1A`, color: VIOLET }
              : undefined
          }
          variant={table.qrEnabled ? undefined : "secondary"}
        >
          {table.qrEnabled ? "Active" : "Disabled"}
        </Badge>
      </div>
      {table.qrEnabled && (
        <div className="flex items-center gap-4 pt-1">
          <img
            src={table.qrCodeUrl}
            alt="QR Code"
            className="h-20 w-20 rounded-xl border border-border/80 bg-card p-1 shadow-sm"
          />
          <div className="space-y-1.5 flex-1">
            <p className="text-[11px] text-muted-foreground">
              Scan to open digital menu & order directly for{" "}
              {table.number}.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="h-8 text-xs gap-1 w-full rounded-xl bg-background border-border/80"
            >
              <Copy className="h-3 w-3" /> Copy QR Link
            </Button>
          </div>
        </div>
      )}
    </FormSectionCard>
  </motion.div>
  );
}
