export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const parseCsv = (text) => {
  const rows = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') { value += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(value); value = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(value); value = "";
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
    } else value += char;
  }
  row.push(value);
  if (row.some((cell) => cell.trim())) rows.push(row);
  return rows;
};

export const normalize = (item, index) => ({
  description: "",
  isAvailable: true,
  isPopular: false,
  labels: [],
  allergens: [],
  prepTime: "",
  calories: "",
  salePrice: "",
  ...item,
  categoryId: item.categoryId || slug(item.category || "other"),
  categoryName: item.categoryName || item.category || "Other",
  addedAt: item.addedAt ?? index,
});

// The API rejects unknown keys on update, so send only the fields it knows.
export const DISH_FIELDS = ["name", "description", "categoryId", "categoryName", "price", "salePrice", "image", "labels", "allergens", "prepTime", "calories", "isAvailable", "isPopular"];

export const NEW_CATEGORY = "__new__";

export const toPayload = (data) => Object.fromEntries(DISH_FIELDS.filter((k) => data[k] !== undefined).map((k) => [k, data[k]]));
