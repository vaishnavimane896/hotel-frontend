import { Button } from "@/components/ui/button";
import {
  Card,
  Choice,
  GoogleMark,
  Instagram,
  TripMark,
  asImage,
} from "@/components/pages/owner/settings/digital-menu/DigitalMenuUi";
import {
  Download,
  Palette,
  Printer,
  QrCode,
  Utensils,
  Wifi,
} from "lucide-react";
import {
  Field,
  InputField,
  Orange,
  Outline,
  ToggleLine,
} from "@/components/pages/owner/settings/settingsUi";
import { Input } from "@/components/ui/input";
import { createPortal } from "react-dom";
import { usePersistedSetting, usePersistedSettings } from "@/components/pages/owner/settings/digital-menu/usePersistedSettings";
import { useState } from "react";

export function QR({ seed = 1, color = "#0f172a", size = "h-40 w-40", variant = "classic" }) {
  const N = 25;
  let s = seed * 9301 + 7;
  const rnd = () => (s = (s * 49297 + 233280) % 233280) / 233280;
  const finderDark = (lx, ly) =>
    lx >= 0 && lx < 7 && ly >= 0 && ly < 7 &&
    (lx === 0 || lx === 6 || ly === 0 || ly === 6 || (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4));
  const inFinder = (x, y) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
  const items = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const finder = inFinder(x, y);
      let on;
      if (finder) on = finderDark(x, y) || finderDark(x - (N - 7), y) || finderDark(x, y - (N - 7));
      else if (x >= 16 && x <= 20 && y >= 16 && y <= 20) {
        const ax = x - 16, ay = y - 16;
        on = ax === 0 || ax === 4 || ay === 0 || ay === 4 || (ax === 2 && ay === 2);
      } else if (y === 6) on = x % 2 === 0;
      else if (x === 6) on = y % 2 === 0;
      else on = rnd() > 0.52;
      if (!on) continue;
      const k = `${x}-${y}`;
      if (finder || variant === "classic") items.push(<rect key={k} x={x} y={y} width="1" height="1" rx={finder ? 0.15 : 0} fill={color} />);
      else if (variant === "dots") items.push(<circle key={k} cx={x + 0.5} cy={y + 0.5} r="0.42" fill={color} />);
      else items.push(<rect key={k} x={x + 0.05} y={y + 0.05} width="0.9" height="0.9" rx="0.35" fill={color} />);
    }
  }
  return (
    <svg viewBox={`-1.5 -1.5 ${N + 3} ${N + 3}`} role="img" aria-label="QR code" shapeRendering={variant === "classic" ? "crispEdges" : "geometricPrecision"} className={`mx-auto ${size} rounded-xl bg-card`}>
      {items}
    </svg>
  );
}

export function QRPrintSheet({ restaurant, tagline, label, color, qrVariant, frameCls, logo }) {
  if (typeof document === "undefined") return null;
  const cell = "flex flex-1 flex-col items-center gap-[1.5mm] text-center";
  return createPortal(
    <div id="qr-print-root" aria-hidden="true">
      <style>{`
        #qr-print-root { display: none; }
        @media print {
          @page { size: A4 portrait; margin: 0; }
          html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; height: auto !important; overflow: hidden !important; }
          body > *:not(#qr-print-root) { display: none !important; }
          #qr-print-root { display: flex !important; align-items: center; justify-content: center; width: 100vw; height: 100vh; background: #fff;
            -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          #qr-print-root * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <div className="relative flex w-[120mm] flex-col items-center overflow-hidden rounded-[8mm] border border-primary-200 bg-gradient-to-br from-primary-50 via-white to-primary-100/70 px-[9mm] pb-[8mm] pt-[9mm] shadow-[0_6px_24px_-10px_rgba(45,91,255,0.45)]">
        <span className="absolute -right-[14mm] -top-[16mm] h-[46mm] w-[46mm] rounded-full bg-primary-200/40" />
        <span className="absolute -bottom-[14mm] -left-[14mm] h-[40mm] w-[40mm] rounded-full bg-amber-200/40" />

        {/* brand / logo box */}
        <div className="relative z-10 flex min-w-[62mm] flex-col items-center rounded-[3mm] border-[0.6mm] border-primary bg-card px-[8mm] py-[3mm]">
          <span className="flex items-center gap-[2mm] text-[5mm] font-extrabold uppercase tracking-wide text-foreground">
            {logo
              ? <img src={logo} alt="Restaurant logo" className="h-[9mm] w-[9mm] rounded-[2mm] object-contain" />
              : <span className="flex h-[7mm] w-[7mm] items-center justify-center rounded-full bg-primary text-white"><Utensils className="h-[4mm] w-[4mm]" /></span>}
            {restaurant}
          </span>
          {tagline && <span className="mt-[0.5mm] text-[2.8mm] font-medium text-muted-foreground">{tagline}</span>}
        </div>

        {/* social row */}
        <div className="relative z-10 mt-[7mm] flex w-full items-start justify-between gap-[3mm]">
          <div className={cell}>
            <span className="flex h-[11mm] w-[11mm] items-center justify-center rounded-[3mm] bg-gradient-to-br from-fuchsia-500 via-pink-500 to-primary-400 text-white"><Instagram className="h-[6.5mm] w-[6.5mm]" /></span>
            <span className="text-[2.6mm] font-semibold leading-tight text-slate-700">Follow us on<br /><b className="text-foreground">Instagram</b></span>
          </div>
          <div className={cell}>
            <span className="flex h-[11mm] w-[11mm] items-center justify-center rounded-[3mm] border border-border bg-card"><GoogleMark className="h-[6.5mm] w-[6.5mm]" /></span>
            <span className="text-[2.6mm] font-semibold leading-tight text-slate-700">Review us on<br /><b className="text-foreground">Google</b></span>
          </div>
          <div className={cell}>
            <span className="flex h-[11mm] w-[11mm] items-center justify-center rounded-[3mm] border border-border bg-card"><TripMark className="h-[7mm] w-[7mm]" /></span>
            <span className="text-[2.6mm] font-semibold leading-tight text-slate-700">Review us on<br /><b className="text-foreground">Tripadvisor</b></span>
          </div>
        </div>

        {/* NFC | Scan */}
        <div className="relative z-10 mt-[6mm] flex w-full items-center justify-center gap-[7mm]">
          <div className="flex items-center gap-[2mm]">
            <span className="flex h-[9mm] w-[9mm] items-center justify-center rounded-full border border-primary-200 bg-card text-primary"><Wifi className="h-[5mm] w-[5mm] rotate-90" /></span>
            <span className="text-[2.8mm] font-bold leading-tight text-foreground">NFC<br /><span className="font-medium text-muted-foreground">Tap Here</span></span>
          </div>
          <span className="h-[10mm] w-[0.5mm] rounded-full bg-primary-300" />
          <div className="flex items-center gap-[2mm]">
            <span className="flex h-[9mm] w-[9mm] items-center justify-center rounded-full border border-primary-200 bg-card text-primary"><QrCode className="h-[5mm] w-[5mm]" /></span>
            <span className="text-[2.8mm] font-bold leading-tight text-foreground">Scan<br /><span className="font-medium text-muted-foreground">QR Code</span></span>
          </div>
        </div>

        {/* QR */}
        <div className="relative z-10 mt-[6mm] flex flex-col items-center">
          <div className={`bg-card ${frameCls || "p-[3mm]"}`}>
            <QR seed={1} variant={qrVariant} color={color} size="h-[56mm] w-[56mm]" />
          </div>
          <p className="mt-[3.5mm] text-[4.2mm] font-extrabold text-foreground">{label}</p>
          <p className="text-[3mm] font-medium text-muted-foreground">{restaurant}</p>
        </div>

        <p className="relative z-10 mt-[5mm] text-[2.4mm] font-semibold uppercase tracking-[0.25em] text-primary-400">Powered by DineFlow</p>
      </div>
    </div>,
    document.body,
  );
}

/* ───────────────────────── 3. QR Code ───────────────────────── */
export function QRTab({ show }) {
  const [mode, setMode] = useState("design");
  const [style, setStyle] = usePersistedSetting("qr-style", "classic");
  const [frame, setFrame] = usePersistedSetting("qr-frame", "card");
  const [color, setColor] = usePersistedSetting("qr-color", "#2d5bff");
  const [label, setLabel] = usePersistedSetting("qr-label", "Scan to View Menu");
  const [advanced, setAdvanced] = usePersistedSettings("qr-advanced", { logo: false, errorCorrection: true });
  const [brand] = usePersistedSettings("branding", { name: "Your Restaurant", tag: "", desc: "" });
  const [logoRaw] = usePersistedSetting("brand-logo", "");
  const qrVariant = style === "dots" ? "dots" : style === "rounded" ? "rounded" : "classic";
  const frameCls = { none: "", rounded: "rounded-3xl border-2 border-slate-300 p-4", card: "rounded-2xl border border-primary-200 bg-card p-5 shadow-lg", custom: "rounded-2xl border-2 border-dashed border-primary p-5" }[frame];
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <QRPrintSheet restaurant={brand.name || "Your Restaurant"} tagline={brand.tag} label={label} color={color} qrVariant={qrVariant} frameCls={frameCls} logo={asImage(logoRaw)} />
      <Card art={null} icon={QrCode} title="QR Code Preview" desc="Visual preview only; a scannable code needs a published menu URL." right={<span className="text-[10px] font-bold text-slate-400">Preview only</span>}>
        <div className="flex justify-center rounded-xl bg-primary-50/60 py-6">
          <div className={`text-center ${frameCls}`}>
            <QR seed={1} variant={qrVariant} color={color} size="h-44 w-44" />
            <p className="mt-3 text-sm font-extrabold text-foreground">{label}</p>
            <p className="text-[11px] text-muted-foreground">Your Restaurant</p>
          </div>
        </div>
      </Card>
      <Card art={null} icon={Palette} title="Customize QR Code" desc="Style, frame, color and label.">
        <div className="mb-4 grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-xs font-bold">
          {["design", "advanced"].map((m) => <Button key={m} type="button" variant="ghost" size="sm" onClick={() => setMode(m)} className={`h-8 rounded-md capitalize ${mode === m ? "bg-card text-primary shadow-sm hover:bg-card hover:text-primary" : "text-muted-foreground"}`}>{m}</Button>)}
        </div>
        {mode === "design" ? (
          <div className="space-y-4">
            <Field label="QR Style"><Choice value={style} onChange={setStyle} options={[{ id: "classic", label: "Classic", icon: QrCode }, { id: "dots", label: "Dots", icon: QrCode }, { id: "rounded", label: "Rounded", icon: QrCode }, { id: "branded", label: "Branded", icon: Utensils }]} /></Field>
            <Field label="Frame Style"><Choice value={frame} onChange={setFrame} options={[{ id: "none", label: "None" }, { id: "rounded", label: "Rounded" }, { id: "card", label: "Card" }, { id: "custom", label: "Custom" }]} /></Field>
            <Field label="Color"><div className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5"><Input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-6 w-6 cursor-pointer border-0 bg-transparent p-0" aria-label="QR color" /><span className="text-xs font-semibold uppercase text-slate-600">{color}</span></div></Field>
            <InputField label="Label Text" value={label} onChange={setLabel} />
          </div>
        ) : (
          <div className="divide-y divide-slate-100"><ToggleLine label="Show logo in center" hint="Embed your logo inside the QR" checked={advanced.logo} onChange={setAdvanced("logo")} /><ToggleLine label="High error correction" hint="Stays scannable even if damaged" checked={advanced.errorCorrection} onChange={setAdvanced("errorCorrection")} /></div>
        )}
        <div className="mt-4 flex gap-2"><Outline className="flex-1 py-2" onClick={() => window.print()}><Printer className="h-3.5 w-3.5" /> Print</Outline><Orange className="flex-1" onClick={() => show("A scannable QR download is available after a public menu URL is configured.")}><Download className="h-3.5 w-3.5" /> Download</Orange></div>
      </Card>
    </div>
  );
}
