import { NEW_CATEGORY, parseCsv, toPayload } from "@/components/pages/owner/menu/menuModuleUtils";
import { getErrorMessage } from "@/lib/api";

export default function useMenuActions({
  categories,
  createDish,
  deleteDish,
  importCsv,
  itemToEdit,
  items,
  setAvailability,
  setIsModalOpen,
  setItemToEdit,
  setSelectedIds,
  updateDish,
}) {
  const openAdd = () => { setItemToEdit(null); setIsModalOpen(true); };
  const openEdit = (item) => { setItemToEdit(item); setIsModalOpen(true); };

  const handleSave = async (data) => {
    const normalizedName = String(data.name || "").trim().toLowerCase();
    if (!normalizedName) return "Dish name is required.";
    if (!Number.isFinite(Number(data.price)) || Number(data.price) < 0) return "Enter a valid nonnegative dish price.";
    if (data.salePrice && (!Number.isFinite(Number(data.salePrice)) || Number(data.salePrice) < 0 || Number(data.salePrice) > Number(data.price))) return "Sale price must be zero or more and cannot exceed the regular price.";
    const duplicate = items.find((item) => item.id !== itemToEdit?.id && item.name.trim().toLowerCase() === normalizedName);
    if (duplicate) return "A dish with this name already exists.";
    const isNewCategory = data.categoryId === NEW_CATEGORY;
    const newCategoryName = String(data.newCategory || "").trim();
    if (isNewCategory && !newCategoryName) return "Enter a name for the new category.";
    const cat = categories.find((c) => c.id === data.categoryId);
    const payload = toPayload({
      ...data,
      price: Number(data.price),
      categoryId: isNewCategory ? undefined : data.categoryId,
      categoryName: isNewCategory ? newCategoryName : cat?.name || data.categoryName || data.category,
    });
    try {
      if (itemToEdit) await updateDish.mutateAsync({ id: itemToEdit.id, ...payload });
      else await createDish.mutateAsync(payload);
      return true;
    } catch (err) {
      return getErrorMessage(err, "The dish could not be saved.");
    }
  };

  const handleToggle = (id, value) =>
    setAvailability.mutate({ id, isAvailable: value }, { onError: (err) => window.alert(getErrorMessage(err)) });

  const handleDelete = (id) => {
    if (!window.confirm("Delete this dish? This cannot be undone.")) return;
    deleteDish.mutate(id, {
      onSuccess: () => setSelectedIds((prev) => prev.filter((x) => x !== id)),
      onError: (err) => window.alert(getErrorMessage(err)),
    });
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > 1_000_000) { window.alert("Choose a CSV file smaller than 1 MB."); return; }
    try {
      const rows = parseCsv(await file.text());
      if (rows.length < 2) throw new Error("The CSV contains no menu rows.");
      const headers = rows[0].map((header) => header.replace(/^\uFEFF/, "").trim().toLowerCase());
      const nameIndex = headers.findIndex((header) => ["name", "dish", "item"].includes(header));
      const priceIndex = headers.findIndex((header) => ["price", "price (inr)", "price ₹"].includes(header));
      const categoryIndex = headers.findIndex((header) => header === "category");
      if (nameIndex < 0 || priceIndex < 0) throw new Error("CSV needs Name and Price columns. Category is optional.");
      const imported = rows.slice(1).map((cells, index) => {
        const name = (cells[nameIndex] || "").trim();
        const price = Number(String(cells[priceIndex] || "").replace(/[₹,\s]/g, ""));
        const category = (cells[categoryIndex] || "Other").trim() || "Other";
        if (!name || !Number.isFinite(price) || price < 0) throw new Error(`Invalid name or price on CSV row ${index + 2}.`);
        return { name, price, category };
      });
      const result = await importCsv.mutateAsync(imported);
      window.alert(`Imported ${result?.created ?? imported.length} menu row${imported.length === 1 ? "" : "s"}${result?.updated ? `, updated ${result.updated}` : ""}.`);
    } catch (error) {
      window.alert(getErrorMessage(error, "Could not read that CSV file."));
    }
  };

  return {
    openAdd,
    openEdit,
    handleSave,
    handleToggle,
    handleDelete,
    handleImportFile,
  };
}
