import { History, ScrollText, ShieldCheck } from "lucide-react";
import { DesignSection, TableShell, Pill } from "../DesignKit";
import { TableRow, TableCell } from "@/components/ui/table";

const sevTone = { High: "danger", Medium: "warn", Low: "neutral", Info: "info" };

export function SecurityAuditLogSection({ auditLogs, className = "" }) {
  return (
    <DesignSection
      index={5}
      icon={History}
      art={ScrollText}
      art2={ShieldCheck}
      title="Real-Time Security Audit Logs"
      desc="Track critical security events, access modifications, and suspicious activities."
      className={className}
    >
      <TableShell
        head={[
          "Audit ID",
          "Security Event",
          "User / Admin",
          "Account IP",
          "Timestamp",
          "Severity",
        ]}
      >
        {auditLogs.map((log) => (
          <TableRow key={log.id} className="hover:bg-primary-50/30">
            <TableCell className="whitespace-normal font-mono font-semibold text-foreground">{log.id}</TableCell>
            <TableCell className="whitespace-normal font-semibold text-foreground">{log.event}</TableCell>
            <TableCell className="whitespace-normal">{log.user}</TableCell>
            <TableCell className="whitespace-normal font-mono text-slate-600">{log.ip}</TableCell>
            <TableCell className="whitespace-normal whitespace-nowrap font-mono text-slate-600">{log.timestamp}</TableCell>
            <TableCell className="whitespace-normal">
              <Pill tone={sevTone[log.severity] || "neutral"}>{log.severity}</Pill>
            </TableCell>
          </TableRow>
        ))}
      </TableShell>
    </DesignSection>
  );
}

export default SecurityAuditLogSection;
