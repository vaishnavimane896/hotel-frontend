import { getErrorMessage } from "@/lib/api";

export default function useProfileSave({
  business,
  personal,
  setEditProfileOpen,
  setFormError,
  showSuccess,
  updateProfile,
  updateRestaurant,
}) {
  const profilePayload = (v) => ({
    firstName: v.firstName.trim(),
    lastName: (v.lastName || "").trim(),
    displayName: (v.displayName || "").trim(),
    phone: (v.phone || "").trim(),
    location: (v.location || "").trim(),
    dob: v.dob || "",
    gender: v.gender || "",
    language: v.language || "",
    timezone: v.timezone || "",
  });
  const savePersonal = () => {
    const values = personal.save();
    if (!values) return;
    setFormError("");
    updateProfile.mutate(profilePayload(values), {
      onSuccess: () => { personal.done(values); showSuccess("Personal information updated."); },
      onError: (error) => setFormError(getErrorMessage(error)),
    });
  };
  const saveBusiness = () => {
    const values = business.save();
    if (!values) return;
    setFormError("");
    updateRestaurant.mutate(values, {
      onSuccess: () => { business.done(values); showSuccess("Restaurant information updated."); },
      onError: (error) => setFormError(getErrorMessage(error)),
    });
  };
  const openEditProfile = () => {
    personal.cancel();
    setEditProfileOpen(true);
  };
  const handleEditProfileSave = (values) => {
    setFormError("");
    updateProfile.mutate(profilePayload(values), {
      onSuccess: () => { setEditProfileOpen(false); showSuccess("Profile updated successfully."); },
      onError: (error) => setFormError(getErrorMessage(error)),
    });
  };

  return { savePersonal, saveBusiness, openEditProfile, handleEditProfileSave };
}
