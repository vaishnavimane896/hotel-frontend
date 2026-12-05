import { useState } from "react";

export default function useRegisterForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    restaurantName: "",
    restaurantPhone: "",
    restaurantEmail: "",
    address: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    restaurantType: "Restaurant",
    cuisineType: "",
    currency: "INR (₹)",
    timeZone: "UTC+5:30 (IST)",
    agreedToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSelectChange = (name, value) =>
    setFormData((prev) => ({ ...prev, [name]: value }));
  const handleCheckboxChange = (checked) =>
    setFormData((prev) => ({ ...prev, agreedToTerms: checked }));

  const passwordCriteria = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
  };
  const isPasswordValid = Object.values(passwordCriteria).every(Boolean);
  const doPasswordsMatch =
    formData.password && formData.password === formData.confirmPassword;

  return {
    formData,
    handleChange,
    handleSelectChange,
    handleCheckboxChange,
    passwordCriteria,
    isPasswordValid,
    doPasswordsMatch,
  };
}
