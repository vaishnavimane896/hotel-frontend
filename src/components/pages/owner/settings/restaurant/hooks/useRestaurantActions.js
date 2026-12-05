import { FORM_FIELDS } from "@/components/pages/owner/settings/restaurant/restaurantSettingsConfig";
import { getErrorMessage } from "@/lib/api";

export default function useRestaurantActions({
  cuisines,
  form,
  newCuisine,
  setCuisines,
  setMessage,
  setNewCuisine,
  updateRestaurant,
}) {
  const handleAddCuisine = (e) => {
    e.preventDefault();
    const value = newCuisine.trim();
    if (value && !cuisines.includes(value)) {
      setCuisines([...cuisines, value]);
      setNewCuisine("");
    }
  };

  const handleRemoveCuisine = (tagToRemove) => {
    setCuisines(cuisines.filter((tag) => tag !== tagToRemove));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setMessage({ type: "error", text: "Restaurant name is required." });
      return;
    }
    setMessage(null);
    try {
      await updateRestaurant.mutateAsync(Object.fromEntries(FORM_FIELDS.map((k) => [k, k === "name" ? form[k].trim() : form[k]])));
      setMessage({ type: "ok", text: "Restaurant settings saved. Your public website now shows these details." });
    } catch (error) {
      setMessage({ type: "error", text: getErrorMessage(error) });
    }
  };

  return { handleAddCuisine, handleRemoveCuisine, onSubmit };
}
