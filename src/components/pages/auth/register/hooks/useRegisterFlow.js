import { getErrorMessage, getFieldErrors } from "@/api/authApi";

export default function useRegisterFlow({
  doPasswordsMatch,
  formData,
  isPasswordValid,
  isSubmitting,
  register,
  setDir,
  setIsSuccess,
  setStep,
  setSubmitError,
  step,
}) {
  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1 && (!isPasswordValid || !doPasswordsMatch)) return;
    setDir(1);
    setStep((prev) => prev + 1);
  };
  const handleBack = () => {
    setDir(-1);
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreedToTerms || isSubmitting) return;
    setSubmitError("");
    const payload = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      restaurantName: formData.restaurantName.trim(),
    };
    register.mutate(payload, {
      onSuccess: () => setIsSuccess(true),
      onError: (error) => {
        const fields = getFieldErrors(error);
        const details = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join(" · ");
        setSubmitError(details ? `${getErrorMessage(error)} (${details})` : getErrorMessage(error));
        // Account-level problems (duplicate email, bad password...) live on step 1
        const accountKeys = ["firstName", "lastName", "email", "phone", "password", "confirmPassword"];
        if (error?.response?.status === 409 || accountKeys.some((k) => k in fields)) {
          setDir(-1);
          setStep(1);
        }
      },
    });
  };

  return { handleNext, handleBack, handleSubmit };
}
