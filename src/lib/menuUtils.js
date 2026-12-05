/**
 * Turns an admin menu record (saved by the owner dashboard's Menu module) into the shape the
 * customer site renders. The customer side never stores its own copy of the menu.
 *
 * Admin fields used: id, name, description, price, salePrice, category/categoryId/categoryName, image,
 * labels[], allergens[], prepTime, calories, isAvailable, isPopular, addedAt.
 */

export const slug = (s) => String(s || "other").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "other";

const hasLabel = (labels, ...names) => names.some((n) => labels.includes(n));

export function normalizeDish(item, index = 0) {
  const labels = Array.isArray(item.labels) ? item.labels : [];
  const base = Number(item.price) || 0;
  const sale = Number(item.salePrice) || 0;
  const onSale = sale > 0 && sale < base;
  const categoryName = item.categoryName || item.category || "Other";
  const popular = Boolean(item.isPopular) || labels.includes("Popular");

  return {
    id: item.id,
    name: String(item.name || "").trim(),
    description: String(item.description || "").trim(),
    price: onSale ? sale : base,
    mrp: onSale ? base : null,
    category: item.categoryId || slug(categoryName),
    categoryName,
    image: item.image || "",
    labels,
    allergens: Array.isArray(item.allergens) ? item.allergens : [],
    prepTime: item.prepTime ? String(item.prepTime) : "",
    calories: item.calories ? String(item.calories) : "",
    // Only dishes the owner tagged Vegetarian/Vegan get the green mark; we never guess.
    veg: hasLabel(labels, "Vegetarian", "Vegan") ? true : null,
    spicy: labels.includes("Spicy"),
    available: item.isAvailable !== false,
    popular,
    badge: labels.includes("Chef's Special") ? "Chef's Special" : labels.includes("New") ? "New" : popular ? "Popular" : null,
    order: item.addedAt ?? index,
  };
}

/** Dishes the guest can actually see: named, priced. */
export const toCustomerDishes = (rawItems) =>
  (rawItems || []).map(normalizeDish).filter((d) => d.id && d.name && d.price > 0);

/** Categories in first-seen order, with dish counts. */
export function buildCategories(dishes) {
  const map = new Map();
  dishes.forEach((d) => {
    const c = map.get(d.category) || { id: d.category, label: d.categoryName, count: 0, image: "" };
    c.count += 1;
    if (!c.image && d.image) c.image = d.image;
    map.set(d.category, c);
  });
  return [...map.values()];
}

/** Dietary / label filters. Only the ones that exist in the menu are shown to guests. */
export const DIET_FILTERS = [
  { id: "veg", label: "Vegetarian", test: (d) => d.veg === true },
  { id: "vegan", label: "Vegan", test: (d) => d.labels.includes("Vegan") },
  { id: "spicy", label: "Spicy", test: (d) => d.spicy },
  { id: "gluten-free", label: "Gluten free", test: (d) => d.labels.includes("Gluten Free") },
];

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

/** Sold-out dishes always sink to the bottom, whatever the sort. */
export function sortDishes(list, sort) {
  const by = {
    recommended: (a, b) => Number(b.popular) - Number(a.popular) || a.order - b.order,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name),
  }[sort] || (() => 0);
  return [...list].sort((a, b) => Number(b.available) - Number(a.available) || by(a, b));
}
