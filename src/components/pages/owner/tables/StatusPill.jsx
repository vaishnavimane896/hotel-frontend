import { statusConfig } from "./tablesConfig";

export default function StatusPill({ status }) {
  const cfg = statusConfig[status] || statusConfig.Available;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none whitespace-nowrap ${cfg.soft}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
}
