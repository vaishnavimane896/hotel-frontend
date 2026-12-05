import { useState } from "react";
import { MotionConfig } from "motion/react";
import { useRegisterOwner } from "@/api/authApi";
import useRegisterForm from "@/components/pages/auth/register/hooks/useRegisterForm";
import useRegisterFlow from "@/components/pages/auth/register/hooks/useRegisterFlow";
import RegisterBrandPanel from "@/components/pages/auth/register/RegisterBrandPanel";
import RegisterFormPanel from "@/components/pages/auth/register/RegisterFormPanel";

export default function OwnerRegister() {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const register = useRegisterOwner();
  const isSubmitting = register.isPending;
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    formData,
    handleChange,
    handleSelectChange,
    handleCheckboxChange,
    passwordCriteria,
    isPasswordValid,
    doPasswordsMatch,
  } = useRegisterForm();

  const { handleNext, handleBack, handleSubmit } = useRegisterFlow({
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
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-dvh w-full overflow-hidden bg-gradient-to-br from-[#eef0ff] via-[#e3e8ff] to-[#d3dbff] font-sans text-[#0b1437] antialiased selection:bg-primary-600 selection:text-white">
        {/* soft restaurant "bokeh" behind the hero */}
        <div className="pointer-events-none absolute bottom-10 left-6 h-40 w-40 rounded-full bg-amber-200/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-32 left-[28%] h-28 w-28 rounded-full bg-white/70 blur-2xl" />
        <div className="pointer-events-none absolute -top-32 left-[30%] h-[420px] w-[420px] rounded-full bg-primary-200/50 blur-[110px]" />

        {/* ---------- Left: hero ---------- */}
        <RegisterBrandPanel />

        {/* ---------- Right: wizard ---------- */}
        <RegisterFormPanel
          dir={dir}
          doPasswordsMatch={doPasswordsMatch}
          formData={formData}
          handleBack={handleBack}
          handleChange={handleChange}
          handleCheckboxChange={handleCheckboxChange}
          handleNext={handleNext}
          handleSelectChange={handleSelectChange}
          handleSubmit={handleSubmit}
          isPasswordValid={isPasswordValid}
          isSubmitting={isSubmitting}
          isSuccess={isSuccess}
          passwordCriteria={passwordCriteria}
          step={step}
          submitError={submitError}
       />
      </div>
    </MotionConfig>
  );
}
