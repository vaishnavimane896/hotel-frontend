import { UtensilsCrossed, Wine, Trees, Armchair } from "lucide-react";

export const STATUSES = ["Available", "Occupied", "Reserved", "Cleaning", "Out of Service"];

export const DEFAULT_SETTINGS = {
  showGrid: true,
  snapToGrid: true,
  showTableNumber: true,
  showCapacity: true,
  showDecor: true,
  floorPatternStyle: "studio",
  defaultCapacity: 4,
  defaultShape: "Square",
  defaultQrEnabled: true,
};
// Fields the server accepts when saving a table (live order fields are server-managed).
export const TABLE_FIELDS = ["number", "name", "section", "capacity", "shape", "status", "qrEnabled", "qrCodeUrl", "posX", "posY", "chairColor", "reservationName", "reservationTime"];

export const statusConfig = {
  Available: {
    dot: "bg-[#00c853]",
    soft: "bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
    border: "border-[#00c853]",
    glow: "rgba(0, 200, 83, 0.22)",
    chair: { from: "#a7f3d0", to: "#34d399", border: "rgba(4,120,87,0.65)" },
    surface: "bg-emerald-50/90 dark:bg-emerald-950/30",
  },
  Occupied: {
    dot: "bg-[#ff1744]",
    soft: "bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
    border: "border-[#ff1744]",
    glow: "rgba(255, 23, 68, 0.22)",
    chair: { from: "#fecdd3", to: "#fb7185", border: "rgba(159,18,57,0.65)" },
    surface: "bg-rose-50/90 dark:bg-rose-950/30",
  },
  Reserved: {
    dot: "bg-[#ff9100]",
    soft: "bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
    border: "border-[#ff9100]",
    glow: "rgba(255, 145, 0, 0.22)",
    chair: { from: "#fde68a", to: "#f59e0b", border: "rgba(180,83,9,0.65)" },
    surface: "bg-amber-50/90 dark:bg-amber-950/30",
  },
  Cleaning: {
    dot: "bg-[#00b0ff]",
    soft: "bg-sky-50 text-sky-800 border-sky-300 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
    border: "border-[#00b0ff]",
    glow: "rgba(0, 176, 255, 0.22)",
    chair: { from: "#bae6fd", to: "#38bdf8", border: "rgba(3,105,161,0.65)" },
    surface: "bg-sky-50/90 dark:bg-sky-950/30",
  },
  "Out of Service": {
    dot: "bg-[#90a4ae]",
    soft: "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700",
    border: "border-[#90a4ae]",
    glow: "rgba(144, 164, 174, 0.22)",
    chair: { from: "#e2e8f0", to: "#94a3b8", border: "rgba(71,85,105,0.65)" },
    surface: "bg-slate-100/90 dark:bg-slate-900/50",
  },
};

export const nextTableNumber = (tables) => {
    const maxNumber = Math.max(0, ...tables.map((table) => Number(String(table.number || "").replace(/\D/g, "")) || 0));
  return `T-${String(maxNumber + 1).padStart(2, "0")}`;
};

export const areaMeta = {
  "Main Dining": {
    icon: UtensilsCrossed,
    tone: "orange",
    description: "Window booths and central seating",
  },
  Outdoor: {
    icon: Trees,
    tone: "emerald",
    description: "Patio and garden terrace",
  },
  Bar: {
    icon: Wine,
    tone: "violet",
    description: "High tops and cocktail counter",
  },
  "Private Dining": {
    icon: Armchair,
    tone: "blue",
    description: "VIP and executive rooms",
  },
};

export const RESIZABLE_FIXTURE_TYPES = [
  "partition",
  "walking-area",
  "divider",
  "wall",
  "glass-wall",
  "half-wall",
];
export const FIXTURE_MIN_THICKNESS = 12;
export const decorPresets = {
  partition: { label: "Partition", width: 16, height: 130 },
  "walking-area": {
    type: "walking-area",
    label: "Horizontal Walkway",
    width: 220,
    height: 44,
  },
  "walkway-v": {
    type: "walking-area",
    label: "Vertical Walkway",
    width: 44,
    height: 220,
  },
  "divider-v": { type: "divider", label: "Section divider", width: 8, height: 220 },
  "divider-h": { type: "divider", label: "Section divider", width: 220, height: 8 },
  plant: { label: "Plant", width: 36, height: 36 },
  "host-stand": { label: "Host Stand", width: 150, height: 56 },
  wall: { label: "Wall", width: 16, height: 130 },
  "glass-wall": { label: "Glass Wall", width: 14, height: 130 },
  "half-wall": { label: "Half Wall", width: 16, height: 110 },
  door: { label: "Door", width: 64, height: 40 },
  "double-door": { label: "Double Door", width: 100, height: 40 },
  window: { label: "Window", width: 90, height: 34 },
  "bar-counter": { label: "Bar Counter", width: 220, height: 76 },
  "kitchen-pass": { label: "Kitchen Pass", width: 160, height: 90 },
  pillar: { label: "Pillar", width: 30, height: 30 },
  "service-station": { label: "Service Station", width: 130, height: 60 },
  "zone-dining": { label: "Dining Area", width: 112, height: 36 },
  "zone-kitchen": { label: "Kitchen Area", width: 112, height: 36 },
};

export const tableShapeDefaults = {
  Square: 4,
  Rectangle: 6,
  Round: 6,
  Booth: 4,
  "High Top": 2,
  Sofa: 3,
};

export const TOOLKIT_TABLE_SHAPES = [
  "Square",
  "Rectangle",
  "Round",
  "Booth",
  "High Top",
  "Sofa",
];
