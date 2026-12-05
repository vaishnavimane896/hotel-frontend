/** Helpers for the avatar editor: load, downscale and crop images on a canvas. */
export const PREVIEW = 280; // px, the square the user drags the photo inside

export function loadImg(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("bad image"));
    img.src = src;
  });
}

/** File → JPEG data URL with the longest side capped (keeps the original shape so it can be re-edited later). */
export async function readImage(file, max = 800) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.9);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Scale at which the image just covers the preview square. */
export const coverScale = (img) => PREVIEW / Math.min(img.naturalWidth, img.naturalHeight);

/** Keep the photo covering the crop square: limits how far it can be dragged. */
export function clampOffset(img, zoom, rotation, ox, oy) {
  const s = coverScale(img) * zoom;
  const sideways = rotation % 180 !== 0;
  const halfW = ((sideways ? img.naturalHeight : img.naturalWidth) * s) / 2;
  const halfH = ((sideways ? img.naturalWidth : img.naturalHeight) * s) / 2;
  const mx = Math.max(0, halfW - PREVIEW / 2);
  const my = Math.max(0, halfH - PREVIEW / 2);
  return { x: Math.min(mx, Math.max(-mx, ox)), y: Math.min(my, Math.max(-my, oy)) };
}

/** Renders exactly what the preview shows into a square JPEG data URL. */
export function renderCrop(img, { zoom, rotation, x, y }, out = 256) {
  const k = out / PREVIEW;
  const c = document.createElement("canvas");
  c.width = out; c.height = out;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, out, out);
  ctx.translate(out / 2 + x * k, out / 2 + y * k);
  ctx.rotate((rotation * Math.PI) / 180);
  const s = coverScale(img) * zoom * k;
  ctx.scale(s, s);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  return c.toDataURL("image/jpeg", 0.88);
}
