export const ALLERGEN_OPTIONS = [
  "Milk",
  "Eggs",
  "Wheat",
  "Soy",
  "Peanuts",
  "Nuts",
  "Fish",
  "Shellfish",
];

export const LABEL_OPTIONS = [
  "Popular",
  "Chef's Special",
  "New",
  "Vegetarian",
  "Vegan",
  "Spicy",
  "Gluten Free",
];

/** Blank dish form (used for the initial state and when the modal resets). */
export const emptyDish = (categories = []) => ({
  name: "",
  description: "",
  categoryId: categories[0]?.id || "__new__",
  price: "",
  salePrice: "",
  isAvailable: true,
  isPopular: false,
  labels: [],
  allergens: [],
  prepTime: "",
  calories: "",
  image: "",
});
