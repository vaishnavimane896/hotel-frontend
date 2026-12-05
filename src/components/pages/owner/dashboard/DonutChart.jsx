import { CHART_COLORS, formatINR } from "@/components/pages/owner/dashboard/dashboardUtils";

// Donut chart segments
export default function DonutChart({ data, totalRevenue }) {
  const total = data.reduce((sum, item) => sum + item.pct, 0) || 1;
  let cumAngle = -90;
  const cx = 60, cy = 60, r = 48, innerR = 30;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const polar = (angle, radius) => [cx + radius * Math.cos(toRad(angle)), cy + radius * Math.sin(toRad(angle))];
  const arcs = data.map((item) => {
    const angle = (item.pct / total) * 360;
    const startAngle = cumAngle;
    cumAngle += angle;
    const [x1, y1] = polar(startAngle, r);
    const [x2, y2] = polar(cumAngle, r);
    const [x3, y3] = polar(cumAngle, innerR);
    const [x4, y4] = polar(startAngle, innerR);
    return { ...item, path: `M${x1},${y1} A${r},${r} 0 ${angle > 180 ? 1 : 0},1 ${x2},${y2} L${x3},${y3} A${innerR},${innerR} 0 ${angle > 180 ? 1 : 0},0 ${x4},${y4} Z` };
  });
  return (
    <div className="flex h-full flex-col items-center justify-between gap-5">
      <svg viewBox="0 0 120 120" className="w-40 h-40 shrink-0" role="img" aria-label={`Revenue by category, ${formatINR(totalRevenue)}`}>
        {data.length === 1 && data[0].pct === 100
          ? <circle cx="60" cy="60" r="39" fill={data[0].color || "#e2e8f0"} />
          : arcs.map((arc, index) => <path key={arc.name} d={arc.path} fill={arc.color || CHART_COLORS[index % CHART_COLORS.length]} />)}
        <circle cx="60" cy="60" r="30" fill="white" />
        <text x="60" y="58" textAnchor="middle" fontWeight="700" fill="#0f172a" fontSize="9">{formatINR(totalRevenue)}</text>
        <text x="60" y="69" textAnchor="middle" fill="#64748b" fontSize="6">Total Revenue</text>
      </svg>
      <div className="w-full space-y-2.5">
        {data.map((item, index) => <div key={item.name} className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color || CHART_COLORS[index % CHART_COLORS.length] }} />
          <span className="text-slate-600 flex-1">{item.name}</span>
          <span className="font-bold text-foreground">{item.pct}%</span>
        </div>)}
      </div>
    </div>
  );
}
