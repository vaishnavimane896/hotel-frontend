import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Crop, ImagePlus, RotateCcw, RotateCw, Trash2, ZoomIn, ZoomOut, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import UserModal, { UserConfirm } from "@/components/pages/user/shared/UserModal";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { PREVIEW, clampOffset, coverScale, loadImg, readImage, renderCrop } from "@/lib/photoEdit";

const toast = (m) => useUserStore.getState().showToast(m);

/* ------------------------------ crop editor ------------------------------ */
function PhotoEditorDialog({ src, onCancel, onSave }) {
  const [img, setImg] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const drag = useRef(null);

  useEffect(() => {
    let live = true;
    setImg(null); setZoom(1); setRotation(0); setOff({ x: 0, y: 0 });
    if (src) loadImg(src).then((i) => live && setImg(i)).catch(() => live && onCancel());
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const apply = (nextZoom, nextRot, x = off.x, y = off.y) => {
    setZoom(nextZoom); setRotation(nextRot);
    setOff(img ? clampOffset(img, nextZoom, nextRot, x, y) : { x, y });
  };
  const nudge = (dx, dy) => img && setOff((o) => clampOffset(img, zoom, rotation, o.x + dx, o.y + dy));

  const down = (e) => { drag.current = { px: e.clientX, py: e.clientY, ...off }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => {
    if (!drag.current || !img) return;
    setOff(clampOffset(img, zoom, rotation, drag.current.x + e.clientX - drag.current.px, drag.current.y + e.clientY - drag.current.py));
  };
  const up = () => { drag.current = null; };
  const key = (e) => {
    const step = e.shiftKey ? 24 : 8;
    const m = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (m) { e.preventDefault(); nudge(...m); }
  };

  const s = img ? coverScale(img) * zoom : 1;
  return (
    <UserModal
      open={!!src}
      onOpenChange={(o) => { if (!o) onCancel(); }}
      size="sm"
      icon={Crop}
      title="Edit photo"
      description="Drag to reposition. Zoom and rotate to fit."
      footer={
        <>
          <Button variant="outline" onClick={onCancel} className="h-11 rounded-xl px-5 font-semibold">Cancel</Button>
          <Button disabled={!img} onClick={() => onSave(renderCrop(img, { zoom, rotation, x: off.x, y: off.y }), src)} className="h-11 rounded-xl px-6 font-bold">Save photo</Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-5">
        <div
          role="application"
          tabIndex={0}
          aria-label="Photo crop area. Drag or use arrow keys to move the photo."
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}
          className="relative cursor-grab touch-none overflow-hidden rounded-full bg-slate-100 ring-4 ring-primary-100 outline-none focus-visible:ring-primary active:cursor-grabbing"
          style={{ width: PREVIEW, height: PREVIEW }}
        >
          {img ? (
            <img
              src={src} alt="Profile photo being edited" draggable={false}
              className="pointer-events-none absolute max-w-none select-none"
              style={{ width: img.naturalWidth, height: img.naturalHeight, left: "50%", top: "50%", marginLeft: -img.naturalWidth / 2, marginTop: -img.naturalHeight / 2, transform: `translate(${off.x}px, ${off.y}px) rotate(${rotation}deg) scale(${s})` }}
            />
          ) : <div className="grid size-full place-items-center text-xs text-muted-foreground">Loading…</div>}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-40 [&>i]:border-white/70 [&>i]:border-[0.5px]">
            {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
          </div>
        </div>

        <div className="flex w-full items-center gap-3">
          <ZoomOut className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Slider aria-label="Zoom" min={1} max={3} step={0.01} value={[zoom]} onValueChange={(v) => apply(Array.isArray(v) ? v[0] : v, rotation)} />
          <ZoomIn className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </div>

        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => apply(zoom, (rotation + 270) % 360)} className="rounded-lg"><RotateCcw className="size-4" />Rotate left</Button>
          <Button type="button" variant="outline" size="sm" onClick={() => apply(zoom, (rotation + 90) % 360)} className="rounded-lg"><RotateCw className="size-4" />Rotate right</Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => { setZoom(1); setRotation(0); setOff({ x: 0, y: 0 }); }} className="rounded-lg text-slate-600">Reset</Button>
        </div>
      </div>
    </UserModal>
  );
}

/* ------------------------------- webcam shot ------------------------------ */
function CameraDialog({ open, onClose, onCapture }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    setError(""); setReady(false);
    if (!navigator.mediaDevices?.getUserMedia) { setError("Your browser can't open the camera. Upload a photo instead."); return undefined; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false })
      .then((stream) => {
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play().then(() => setReady(true)).catch(() => {}); }
      })
      .catch(() => !cancelled && setError("We couldn't access your camera. Allow camera permission, or upload a photo instead."));
    return () => { cancelled = true; streamRef.current?.getTracks().forEach((t) => t.stop()); streamRef.current = null; };
  }, [open]);

  const shoot = () => {
    const v = videoRef.current;
    if (!v?.videoWidth) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth; c.height = v.videoHeight;
    const ctx = c.getContext("2d");
    ctx.translate(c.width, 0); ctx.scale(-1, 1); // un-mirror so the saved photo matches what you see in the preview
    ctx.drawImage(v, 0, 0);
    onCapture(c.toDataURL("image/jpeg", 0.9));
  };

  return (
    <UserModal
      open={open} onOpenChange={(o) => { if (!o) onClose(); }} size="sm" icon={Video} title="Take a photo" description="Centre your face, then capture."
      footer={<><Button variant="outline" onClick={onClose} className="h-11 rounded-xl px-5 font-semibold">Cancel</Button><Button disabled={!ready} onClick={shoot} className="h-11 rounded-xl px-6 font-bold"><Camera className="size-4" />Capture</Button></>}
    >
      {error ? (
        <div role="alert" className="grid place-items-center gap-2 rounded-2xl bg-slate-50 px-6 py-10 text-center text-sm text-slate-600"><CameraOff className="size-8 text-slate-400" />{error}</div>
      ) : (
        <video ref={videoRef} muted playsInline className="aspect-square w-full -scale-x-100 rounded-2xl bg-slate-900 object-cover" />
      )}
    </UserModal>
  );
}

/* --------------------------------- hook ---------------------------------- */
/** Everything the camera button needs. Render `editor.elements` once on the page and `<AvatarMenu editor={editor} />` where the camera sits. */
export function useAvatarEditor() {
  const profile = useAccountStore((s) => s.profile);
  const saveProfile = useAccountStore((s) => s.saveProfile);
  const inputRef = useRef(null);
  const [src, setSrc] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [error, setError] = useState("");

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/^image\/(jpeg|png)$/.test(file.type)) return setError("Use a JPG or PNG image.");
    if (file.size > 5 * 1024 * 1024) return setError("That image is over 5MB. Pick a smaller one.");
    try { setSrc(await readImage(file)); setError(""); } catch { setError("We couldn't read that image. Try another file."); }
  };

  const editor = {
    hasAvatar: !!profile.avatar,
    error,
    pick: () => inputRef.current?.click(),
    edit: () => setSrc(profile.avatarSrc || profile.avatar),
    camera: () => setCameraOpen(true),
    remove: () => setConfirmRemove(true),
    elements: (
      <>
        <input ref={inputRef} type="file" accept="image/jpeg,image/png" onChange={onFile} className="sr-only" tabIndex={-1} aria-label="Upload profile photo" />
        <PhotoEditorDialog
          src={src}
          onCancel={() => setSrc(null)}
          onSave={(avatar, original) => { saveProfile({ avatar, avatarSrc: original }); setSrc(null); toast("Profile photo updated"); }}
        />
        <CameraDialog open={cameraOpen} onClose={() => setCameraOpen(false)} onCapture={(data) => { setCameraOpen(false); setSrc(data); }} />
        <UserConfirm
          open={confirmRemove} onOpenChange={setConfirmRemove} icon={Trash2} title="Remove profile photo?"
          description="Your initials will be shown instead. You can add a new photo any time."
          confirmText="Remove" onConfirm={() => { saveProfile({ avatar: "", avatarSrc: "" }); setConfirmRemove(false); toast("Profile photo removed"); }}
        />
      </>
    ),
  };
  return editor;
}

/** The round camera button. Opens: Edit photo / Upload new / Take photo / Remove. */
export function AvatarMenu({ editor, className }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<button type="button" aria-label="Edit profile photo" className={className} />}><Camera className="size-4" /></DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="bottom" className="w-52 rounded-xl p-1.5">
        <DropdownMenuItem disabled={!editor.hasAvatar} onClick={editor.edit} className="rounded-lg"><Crop className="size-4" />Edit photo</DropdownMenuItem>
        <DropdownMenuItem onClick={editor.pick} className="rounded-lg"><ImagePlus className="size-4" />Upload new photo</DropdownMenuItem>
        <DropdownMenuItem onClick={editor.camera} className="rounded-lg"><Camera className="size-4" />Take photo</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" disabled={!editor.hasAvatar} onClick={editor.remove} className="rounded-lg"><Trash2 className="size-4" />Remove photo</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
