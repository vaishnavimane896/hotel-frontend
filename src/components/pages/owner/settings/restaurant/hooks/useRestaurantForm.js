import { fromRestaurant } from "@/components/pages/owner/settings/restaurant/restaurantSettingsConfig";
import { useState } from "react";

export default function useRestaurantForm({ restaurant }) {
  const [form, setForm] = useState(() => fromRestaurant(restaurant));
  const [syncedFrom, setSyncedFrom] = useState(restaurant);
  if (restaurant !== syncedFrom) {
    setSyncedFrom(restaurant);
    setForm(fromRestaurant(restaurant));
  }
  const [legalName, setLegalName] = useState(""); // no server field yet; kept as a local draft
  const [message, setMessage] = useState(null); // { type: "ok" | "error", text }
  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const cuisines = form.cuisineType.split(",").map((c) => c.trim()).filter(Boolean);
  const [newCuisine, setNewCuisine] = useState("");
  const setCuisines = (list) => setForm((f) => ({ ...f, cuisineType: list.join(", ") }));

  return {
    form,
    setForm,
    legalName,
    setLegalName,
    message,
    setMessage,
    setField,
    cuisines,
    newCuisine,
    setNewCuisine,
    setCuisines,
  };
}
