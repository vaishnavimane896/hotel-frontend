import { getErrorMessage } from "@/lib/api";

export default function useProfilePhoto({ setFormError, setPendingPhoto, showSuccess, updateProfile }) {
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) setPendingPhoto(file);
    e.target.value = ""; // allow re-selecting the same file
  };

  // Step 2: user applies the edited photo
  const handlePhotoApply = (dataUrl) => {
    setPendingPhoto(null);
    updateProfile.mutate({ avatar: dataUrl }, {
      onSuccess: () => showSuccess("Profile photo updated."),
      onError: (error) => setFormError(getErrorMessage(error)),
    });
  };

  return { handlePhotoUpload, handlePhotoApply };
}
