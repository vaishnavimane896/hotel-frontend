import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle, heroSecondaryBtn } from "@/components/common/HeroBanner";
import { LayoutGrid, Save, TrendingUp } from "lucide-react";
import { PAGE_META } from "@/components/pages/owner/settings/digital-menu/digitalMenuConfig";
import SettingsTopNavbar from "@/components/pages/owner/settings/SettingsTopNavbar";
import { Card as UiCard } from "@/components/ui/card";
import heroImg from "@/assets/hero-menu.jpg";

/* Brand icons (removed from newer lucide-react) */
export const Facebook = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.3V13H10v8h3.5z" /></svg>
);

export const Instagram = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);

/* Compact card: smaller decorative art badge for every Digital Menu tab */
export const Card = ({ icon, art, title, desc, right, children, className = "" }) => (
  <DesignCard compact index={!!title} icon={icon} art={art} title={title} desc={desc} right={right} className={className}>{children}</DesignCard>
);

/* ───────────────────────── shared bits ───────────────────────── */
export function Hero({ tab, onSave }) {
  const [title, subtitle] = PAGE_META[tab];
  return (
    <div className="space-y-4">
      <HeroBanner
        eyebrow="SETTINGS · DIGITAL MENU"
        title={title}
        subtitle={subtitle}
        image={heroImg}
        imagePosition="right center"
        actions={
          <>
            <Button type="button" onClick={onSave} className={heroPrimaryBtn} style={heroPrimaryStyle}>
              <Save className="h-4 w-4" /> Save Preferences
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => window.dispatchEvent(new Event("settings:open-modules"))}
              className={heroSecondaryBtn}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> All Modules
            </Button>
          </>
        }
      />
      {/* rail hidden on Digital Menu; modal behind the All Modules button still works */}
      <SettingsTopNavbar hideRail />
    </div>
  );
}

/* saved logo / favicon are data URLs; older saves stored a boolean, so ignore those */
export const asImage = (v) => (typeof v === "string" && v.startsWith("data:image") ? v : "");

export const Tint = { green: "bg-emerald-50 text-emerald-600", violet: "bg-violet-50 text-violet-600", orange: "bg-primary-50 text-primary", blue: "bg-sky-50 text-sky-600" };

export const Bar = { green: "bg-emerald-400", violet: "bg-violet-400", orange: "bg-primary", blue: "bg-sky-400" };

export function Stat({ tone, label, value, sub, icon: I, live }) {
  return (
    <UiCard className="group relative p-4 transition hover:-translate-y-0.5">
      <span className={`absolute inset-x-0 top-0 h-1 ${Bar[tone]}`} />
      <div className="flex items-start justify-between gap-2">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${Tint[tone]}`}><I className="h-5 w-5" /></span>
        {live ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />Live</span>
        ) : sub ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600"><TrendingUp className="h-3 w-3" />{sub}</span>
        ) : null}
      </div>
      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-0.5 truncate text-2xl font-extrabold text-foreground">{value}</p>
    </UiCard>
  );
}

export const Divider = ({ children }) => <div className="divide-y divide-slate-100">{children}</div>;

/** Segmented picker for layout / QR style / frame style */
export function Choice({ options, value, onChange, cols = 4 }) {
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}>
      {options.map(({ id, label, icon: I }) => (
        <Button key={id} type="button" variant="outline" onClick={() => onChange(id)}
          className={`h-auto flex-col items-center gap-1.5 rounded-xl p-3 text-[11px] font-semibold transition ${value === id ? "border-primary bg-primary-50 text-primary ring-1 ring-primary/30 hover:bg-primary-50 hover:text-primary" : "border-border bg-card text-slate-600 hover:border-primary-200 hover:bg-card"}`}>
          {I && <I className="h-5 w-5" />}{label}
        </Button>
      ))}
    </div>
  );
}

/* ───────────────────────── QR print sheet ─────────────────────────
 * Printable table-stand card (logo, social links, NFC / scan hint, QR code).
 * Rendered through a portal into <body>; hidden on screen, and while printing it
 * is the ONLY thing visible, so the browser print preview shows just this card
 * instead of the whole dashboard.
 */
export const GoogleMark = (p) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.4-.2-2H12v3.8h5.9c-.1 1-.8 2.5-2.2 3.4v2.8h3.5c2-1.9 3.3-4.7 3.3-8z" />
    <path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.8c-.9.6-2.2 1.1-3.7 1.1-2.9 0-5.4-1.9-6.2-4.6H2.2v2.9C4 20.5 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.8 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.1H2.2C1.4 8.6 1 10.2 1 12s.4 3.4 1.2 4.9L5.8 14z" />
    <path fill="#EA4335" d="M12 5.4c1.7 0 3.1.6 4.3 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.7 1 4 3.5 2.2 7.1L5.8 10c.8-2.7 3.3-4.6 6.2-4.6z" />
  </svg>
);

export const TripMark = (p) => (
  <svg viewBox="0 0 24 24" {...p}>
    <circle cx="12" cy="12" r="12" fill="#34E0A1" />
    <circle cx="8" cy="12.6" r="3" fill="#fff" /><circle cx="16" cy="12.6" r="3" fill="#fff" />
    <circle cx="8" cy="12.6" r="1.4" fill="#111" /><circle cx="16" cy="12.6" r="1.4" fill="#111" />
    <path d="M4 9.8C6 8.4 9 7.8 12 7.8s6 .6 8 2" stroke="#111" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </svg>
);
