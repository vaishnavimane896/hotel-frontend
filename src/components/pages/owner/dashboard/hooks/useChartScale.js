export default function useChartScale({ currentChartData, metric }) {
  const isRev = metric === "revenue";
  const rawMax = Math.max(1, ...currentChartData.map((d) => d[metric]));
  const mag = Math.pow(10, Math.floor(Math.log10(rawMax)));
  const niceMax = Math.ceil(rawMax / (mag / 2)) * (mag / 2);
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((t) => niceMax * t);
  const fmtAxis = (v) => {
    if (!isRev) return Math.round(v).toLocaleString("en-IN");
    if (v >= 1e5) return `₹${+(v / 1e5).toFixed(2)}L`;
    if (v >= 1e3) return `₹${+(v / 1e3).toFixed(0)}K`;
    return `₹${v}`;
  };

  return { isRev, niceMax, ticks, fmtAxis };
}
