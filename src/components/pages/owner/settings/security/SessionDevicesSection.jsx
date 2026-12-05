import React from "react";
import { Laptop, Monitor, Smartphone, ShieldOff } from "lucide-react";
import {
  DesignSection,
  FieldBox,
  TextInput,
  TableShell,
  Pill,
} from "../DesignKit";
import { Button } from "@/components/ui/button";
import { TableRow, TableCell } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";

export function SessionDevicesSection({
  register,
  activeSessions,
  onTerminate,
  onRevokeAll,
  className = "",
}) {
  const [selected, setSelected] = React.useState([]);
  const allChecked =
    activeSessions.length > 0 && selected.length === activeSessions.length;

  const toggle = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  // drop selections of sessions that no longer exist
  React.useEffect(() => {
    setSelected((prev) =>
      prev.filter((id) => activeSessions.some((s) => s.id === id)),
    );
  }, [activeSessions]);

  const hasOthers = activeSessions.some((s) => !s.current);

  return (
    <DesignSection
      index={3}
      icon={Laptop}
      art={Monitor}
      art2={Smartphone}
      title="Session Control & Active Devices"
      desc="Manage concurrent login sessions, idle timeouts, and registered devices."
      className={className}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <FieldBox label="Idle Session Timeout (Minutes)" htmlFor="sessionTimeoutMinutes">
            <TextInput id="sessionTimeoutMinutes" type="number" min="0" {...register("sessionTimeoutMinutes")} />
          </FieldBox>
          <FieldBox label="Max Concurrent Sessions per User" htmlFor="maxConcurrentSessions">
            <TextInput id="maxConcurrentSessions" type="number" min="0" {...register("maxConcurrentSessions")} />
          </FieldBox>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-foreground">
            Active Logged-In Terminals &amp; Devices
          </p>
          <Button variant="ghost"
            type="button"
            onClick={onRevokeAll}
            disabled={!hasOthers}
            className="h-auto justify-start flex items-center gap-1.5 rounded-lg border border-rose-200 bg-card px-3 py-1.5 text-[11px] font-bold text-rose-600 shadow-sm transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShieldOff className="h-3.5 w-3.5" /> Revoke All Other Sessions
          </Button>
        </div>

        <TableShell
          head={[
            {
              label: (
                <Checkbox
                  aria-label="Select all sessions"
                  checked={allChecked}
                  onCheckedChange={() =>
                    setSelected(allChecked ? [] : activeSessions.map((s) => s.id))
                  }
                  className="size-3.5 data-checked:border-primary-500 data-checked:bg-primary-500"
                />
              ),
              className: "w-10",
            },
            { label: "#", className: "w-10" },
            "Device / Browser",
            "Location / Station",
            "IP Address",
            "Last Active",
            { label: "Action", className: "text-right" },
          ]}
        >
          {activeSessions.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="whitespace-normal !py-6 text-center text-muted-foreground">
                No active sessions.
              </TableCell>
            </TableRow>
          )}
          {activeSessions.map((s, i) => (
            <TableRow key={s.id} className="hover:bg-primary-50/30">
              <TableCell className="whitespace-normal">
                <Checkbox
                  aria-label={`Select ${s.device}`}
                  checked={selected.includes(s.id)}
                  onCheckedChange={() => toggle(s.id)}
                  className="size-3.5 data-checked:border-primary-500 data-checked:bg-primary-500"
                />
              </TableCell>
              <TableCell className="whitespace-normal text-muted-foreground">{i + 1}</TableCell>
              <TableCell className="whitespace-normal">
                <span className="flex items-center gap-2 font-semibold text-foreground">
                  {s.device}
                  {s.current && (
                    <Pill tone="success" className="!font-semibold">
                      This Device
                    </Pill>
                  )}
                </span>
              </TableCell>
              <TableCell className="whitespace-normal">{s.location}</TableCell>
              <TableCell className="whitespace-normal font-mono text-slate-600">{s.ip}</TableCell>
              <TableCell className="whitespace-normal">{s.lastActive}</TableCell>
              <TableCell className="whitespace-normal text-right">
                {!s.current && (
                  <Button variant="ghost"
                    type="button"
                    onClick={() => onTerminate(s.id)}
                    className="h-auto rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-[10.5px] font-bold text-rose-600 transition-colors hover:bg-rose-100"
                  >
                    Terminate
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableShell>
      </div>
    </DesignSection>
  );
}

export default SessionDevicesSection;
