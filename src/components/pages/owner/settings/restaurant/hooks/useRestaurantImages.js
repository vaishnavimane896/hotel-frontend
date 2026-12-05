import { useRef, useState } from "react";

export default function useRestaurantImages({ form, setForm }) {
  const logoInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [coverPreview, setCoverPreview] = useState(null);
  const logoPreview = form.logo || null;

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, logo: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setCoverPreview(URL.createObjectURL(file));
  };

  const removeLogo = (e) => {
    e.stopPropagation();
    setForm((f) => ({ ...f, logo: "" }));
    if (logoInputRef.current) logoInputRef.current.value = "";
  };

  const removeCover = (e) => {
    e.stopPropagation();
    setCoverPreview(null);
    if (coverInputRef.current) coverInputRef.current.value = "";
  };

  return {
    logoInputRef,
    coverInputRef,
    coverPreview,
    logoPreview,
    handleLogoChange,
    handleCoverChange,
    removeLogo,
    removeCover,
  };
}
