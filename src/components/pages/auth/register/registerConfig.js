export const STEPS = ["01. Personal", "02. Location", "03. Details"];

export const stepVariants = {
  enter: (d) => ({ opacity: 0, x: 28 * d }),
  center: { opacity: 1, x: 0 },
  exit: (d) => ({ opacity: 0, x: -28 * d }),
};
