import { History, ShieldCheck, ScrollText } from "lucide-react";
import { DesignSection, TableShell, Pill } from "../DesignKit";
import { TableRow, TableCell } from "@/components/ui/table";

export function StaffAuditLogsSection({ auditLogs, className = "" }) {
  return (
    <DesignSection
      index={5}
      icon={History}
      art={ShieldCheck}
      art2={ScrollText}
      title="System Activity & Security Audit Logs"
      desc="Recent security activities, permission changes, and system modifications."
      className={className}
    >
      <TableShell
        head={[
          "Log ID",
          "Timestamp",
          "Staff / User",
          "Action Performed",
          "IP Terminal",
          "Status",
        ]}
      >
        {auditLogs.map((log) => (
          <TableRow key={log.id} className="hover:bg-primary-50/30">
            <TableCell className="whitespace-normal font-mono font-semibold text-foreground">{log.id}</TableCell>
            <TableCell className="whitespace-normal whitespace-nowrap font-mono text-slate-600">{log.timestamp}</TableCell>
            <TableCell className="whitespace-normal font-semibold text-foreground">{log.user}</TableCell>
            <TableCell className="whitespace-normal">{log.action}</TableCell>
            <TableCell className="whitespace-normal font-mono text-slate-600">{log.ip}</TableCell>
            <TableCell className="whitespace-normal">
              <Pill tone={log.status === "Success" ? "success" : "danger"}>
                {log.status}
              </Pill>
            </TableCell>
          </TableRow>
        ))}
      </TableShell>
    </DesignSection>
  );
}

export default StaffAuditLogsSection;
