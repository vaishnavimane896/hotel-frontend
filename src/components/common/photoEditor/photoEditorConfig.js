export const FRAME = 280; // visible crop frame (px)
export const OUTPUT = 512; // exported square size (px)

export const PRESETS = [
  { id: "none", label: "Original", b: 100, c: 100, s: 100, g: 0 },
  { id: "vivid", label: "Vivid", b: 105, c: 115, s: 140, g: 0 },
  { id: "warm", label: "Soft", b: 108, c: 95, s: 110, g: 0 },
  { id: "mono", label: "B&W", b: 100, c: 110, s: 100, g: 100 },
];

export const DEFAULTS = {
  zoom: 1,
  rotation: 0, // multiples of 90
  tilt: 0, // fine rotation, -45..45
  flipX: false,
  flipY: false,
  offset: { x: 0, y: 0 },
  b: 100,
  c: 100,
  s: 100,
  g: 0,
};
