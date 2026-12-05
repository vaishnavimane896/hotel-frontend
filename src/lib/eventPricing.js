/**
 * Price of a custom event, worked out exactly like the server does (backend/src/utils/eventPricing.js):
 *   price per person x seats = subtotal, minus the group discount, plus GST. Whole rupees.
 * `options` is what the server sends in GET .../event-requests/options (types, categories, groupDiscounts, gstRate).
 * No imports on purpose, so it can be tested on its own. The server stays the authority: it recalculates on submit and on approval.
 */

/** Price per person for a type + category, or null when either one is unknown. */
export function baseRateFor(options, eventType, category) {
  const type = options?.types?.find((t) => t.value === eventType);
  const level = options?.categories?.find((c) => c.value === category);
  return type && level ? type.rate + level.addon : null;
}

export function computeAmount(options, { ratePerPerson, seats }) {
  const subtotal = Math.round(ratePerPerson * seats);
  const tier = (options?.groupDiscounts || []).find((t) => seats >= t.minSeats);
  const discountPct = tier ? tier.percent : 0;
  const discount = Math.round((subtotal * discountPct) / 100);
  const taxable = subtotal - discount;
  const gstRate = options?.gstRate ?? 0;
  const gst = Math.round(taxable * gstRate);
  return { ratePerPerson, seats, subtotal, discountPct, discount, taxable, gstRate, gst, total: taxable + gst };
}

/** The estimate for a type + category + seats, or null until all three are valid. */
export function estimateFor(options, { eventType, category, seats }) {
  const ratePerPerson = baseRateFor(options, eventType, category);
  const n = Number(seats);
  if (ratePerPerson === null || !Number.isInteger(n) || n < 1) return null;
  return computeAmount(options, { ratePerPerson, seats: n });
}
