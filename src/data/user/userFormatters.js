export const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

/** "2026-10-28" → "28 Oct 2026" */
export const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const greeting = (now = new Date()) => {
  const h = now.getHours();
  return h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
};
