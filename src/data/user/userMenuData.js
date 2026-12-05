/* --------------------------------- Menu ---------------------------------- */

/** `icon` is resolved in the UI (see CategoryPills) so this file stays free of React. */
export const MENU_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "starters", label: "Starters" },
  { id: "main-course", label: "Main Course" },
  { id: "pizza", label: "Pizza" },
  { id: "burgers", label: "Burgers" },
  { id: "pasta", label: "Pasta" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export const SORT_OPTIONS = [
  { id: "popular", label: "Popularity" },
  { id: "rating", label: "Top rated" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

export const categoryLabel = (id) =>
  MENU_CATEGORIES.find((c) => c.id === id)?.label ?? id;
