import { useCallback, useEffect, useRef, useState } from "react";
import { Check, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { FRAME, OUTPUT, DEFAULTS } from "./photoEditor/photoEditorConfig";
import { CropStage } from "./photoEditor/CropStage";
import { PhotoEditorControls } from "./photoEditor/PhotoEditorControls";

/**
 * PhotoEditorDialog
 * props:
 *  - open: boolean
 *  - file: File | null   (the image picked by the user)
 *  - onClose: () => void
 *  - onApply: (dataUrl: string) => void   (square 512x512 data URL)
 *  - title / description / applyLabel: optional texts (defaults are for profile photos)
 *  - keepTransparency: export PNG (no white fill) instead of JPEG, for logos / favicons
 */
export default function PhotoEditorDialog({
  open,
  file,
  onClose,
  onApply,
  title = "Edit Profile Photo",
  description = "Drag to reposition, scroll or use the sliders to zoom, rotate and adjust.",
  applyLabel = "Apply Photo",
  keepTransparency = false,
}) {
  const [imgUrl, setImgUrl] = useState(null);
  const [natural, setNatural] = useState({ w: 1, h: 1 });
  const [state, setState] = useState(DEFAULTS);
  const [preset, setPreset] = useState("none");
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const drag = useRef(null);
  const imgRef = useRef(null);

  const patch = (p) => setState((s) => ({ ...s, ...p }));

  // load the picked file
  useEffect(() => {
    if (!open || !file) return;
    const url = URL.createObjectURL(file);
    setImgUrl(url);
    setState(DEFAULTS);
    setPreset("none");
    const probe = new Image();
    probe.onload = () => setNatural({ w: probe.naturalWidth, h: probe.naturalHeight });
    probe.src = url;
    return () => URL.revokeObjectURL(url);
  }, [open, file]);

  // image is scaled so its shorter side exactly fills the frame at zoom = 1
  const base = FRAME / Math.min(natural.w, natural.h);
  const dispW = natural.w * base;
  const dispH = natural.h * base;
  const totalRotation = state.rotation + state.tilt;

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, ox: state.offset.x, oy: state.offset.y };
    setDragging(true);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    patch({
      offset: {
        x: drag.current.ox + (e.clientX - drag.current.x),
        y: drag.current.oy + (e.clientY - drag.current.y),
      },
    });
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };
  const onWheel = (e) => {
    const next = Math.min(4, Math.max(1, state.zoom - e.deltaY * 0.002));
    patch({ zoom: Number(next.toFixed(2)) });
  };

  const applyPreset = (p) => {
    setPreset(p.id);
    patch({ b: p.b, c: p.c, s: p.s, g: p.g });
  };

  const filterCss = `brightness(${state.b}%) contrast(${state.c}%) saturate(${state.s}%) grayscale(${state.g}%)`;

  const handleApply = useCallback(() => {
    if (!imgRef.current) return;
    setBusy(true);
    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT;
    canvas.height = OUTPUT;
    const ctx = canvas.getContext("2d");
    const k = OUTPUT / FRAME;

    if (!keepTransparency) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, OUTPUT, OUTPUT);
    }
    ctx.filter = filterCss;
    ctx.translate(OUTPUT / 2 + state.offset.x * k, OUTPUT / 2 + state.offset.y * k);
    ctx.rotate((totalRotation * Math.PI) / 180);
    ctx.scale(
      (state.flipX ? -1 : 1) * state.zoom * base * k,
      (state.flipY ? -1 : 1) * state.zoom * base * k
    );
    ctx.drawImage(imgRef.current, -natural.w / 2, -natural.h / 2, natural.w, natural.h);

    const dataUrl = keepTransparency ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.92);
    setBusy(false);
    onApply(dataUrl);
  }, [filterCss, state, totalRotation, base, natural, onApply, keepTransparency]);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="w-full gap-0 overflow-hidden rounded-3xl border-0 bg-card p-0 shadow-2xl sm:max-w-md">
        <DialogHeader className="bg-primary-500 px-6 pb-5 pt-6">
          <DialogTitle className="text-lg font-extrabold text-white">{title}</DialogTitle>
          <DialogDescription className="text-xs text-white/80">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[68vh] space-y-5 overflow-y-auto p-6">
          <CropStage
            imgRef={imgRef}
            imgUrl={imgUrl}
            dispW={dispW}
            dispH={dispH}
            state={state}
            totalRotation={totalRotation}
            filterCss={filterCss}
            dragging={dragging}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onWheel={onWheel}
          />
          <PhotoEditorControls
            state={state}
            patch={patch}
            preset={preset}
            setPreset={setPreset}
            applyPreset={applyPreset}
          />
        </div>

        <DialogFooter className="flex-row items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-6 py-4 sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            onClick={() => { setState(DEFAULTS); setPreset("none"); }}
            className="gap-1.5 rounded-xl text-xs font-bold text-muted-foreground hover:text-primary"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reset
          </Button>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose} className="rounded-xl border-border text-xs font-bold">
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleApply}
              disabled={busy || !imgUrl}
              className="gap-1.5 rounded-xl bg-primary text-xs font-bold text-white hover:bg-primary-600"
            >
              <Check className="h-3.5 w-3.5" /> {applyLabel}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
