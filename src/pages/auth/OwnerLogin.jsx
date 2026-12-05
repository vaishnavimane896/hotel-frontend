import { useState } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { LoginBrandPanel } from "@/components/pages/auth/login/LoginBrandPanel";
import { LoginFormCard } from "@/components/pages/auth/login/LoginFormCard";
import { getFieldErrors, useLogin } from "@/api/authApi";

export default function OwnerLogin() {
  const [rememberMe, setRememberMe] = useState(true);
  const location = useLocation();
  const login = useLogin(location.state?.from);
  const isSubmitting = login.isPending;
  const fieldErrors = getFieldErrors(login.error);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    login.mutate({ email: formData.email.trim(), password: formData.password, remember: rememberMe });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-dvh w-full overflow-hidden bg-gradient-to-br from-[#fdf9f6] via-[#eef0ff] to-[#d9e0ff] font-sans text-[#0b1437] antialiased selection:bg-primary-600 selection:text-white">
        <div className="pointer-events-none absolute -top-40 left-[38%] h-[460px] w-[460px] rounded-full bg-primary-200/50 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-24 h-[420px] w-[420px] rounded-full bg-primary-300/40 blur-[110px]" />

        <LoginBrandPanel />
        <LoginFormCard
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          login={login}
          fieldErrors={fieldErrors}
          location={location}
          rememberMe={rememberMe}
          onRememberChange={setRememberMe}
          isSubmitting={isSubmitting}
        />
      </div>
    </MotionConfig>
  );
}
