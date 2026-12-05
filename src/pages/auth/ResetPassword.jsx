import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  Lock,
  Eye,
  EyeOff,
  Store,
  Check,
  ShieldCheck,
  ArrowRight } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useResetPassword } from "@/api/authApi";
import { getErrorMessage } from "@/api/authApi";
import { FormAlert } from "@/components/pages/auth/AuthFormKit";
import { AUTH_PATHS } from "@/routes/paths";


export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const reset = useResetPassword();
  const isSubmitting = reset.isPending;
  const isSuccess = reset.isSuccess;

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const passwordCriteria = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /[0-9]/.test(formData.password) };

  const isPasswordValid = Object.values(passwordCriteria).every(Boolean);
  const doPasswordsMatch =
    formData.password && formData.password === formData.confirmPassword;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isPasswordValid || !doPasswordsMatch || !token || isSubmitting) return;
    reset.mutate({ token, password: formData.password });
  };

  return (
    <div className="min-h-screen w-full flex bg-[#f8fafc] text-[#0f172a] font-serif antialiased selection:bg-primary selection:text-white">
      {/* Left Hero Banner */}
      <div className="hidden lg:flex lg:w-5/12 bg-[#f1f5f9] border-r border-[#e2e8f0] p-[80px] flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        <div className="z-10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-[8px] bg-primary flex items-center justify-center shadow-md">
              <Store className="h-5 w-5 text-white" />
            </div>
            <span className="font-mono text-sm tracking-wider uppercase font-semibold text-[#0f172a]">
              DINEFLOW
            </span>
          </div>
          <h1 className="mt-12 text-[48px] font-normal leading-[1.04] text-[#0f172a] tracking-tight">
            Manage your restaurant smarter.
          </h1>
          <p className="mt-6 text-[#64748b] text-[16px] leading-[1.6]">
            Everything you need to handle orders, staff, menus, and multiple
            branches in one architectural operating interface.
          </p>
        </div>

        <div className="z-10 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-[8px] bg-card border border-[#e2e8f0] text-primary shrink-0">
              <Check className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#0f172a]">
                Strong Credential Security
              </p>
              <p className="text-xs text-[#64748b] mt-1">
                Updated passwords are encrypted and instantly revoked across
                older sessions.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-[8px] bg-card border border-[#e2e8f0] text-primary shrink-0">
              <Check className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#0f172a]">
                Seamless Re-authentication
              </p>
              <p className="text-xs text-[#64748b] mt-1">
                Immediately log back in with your updated security setup.
              </p>
            </div>
          </div>
        </div>

        <div className="z-10 font-mono text-xs text-[#64748b]">
          [ SINCE 2026 ] © DINEFLOW ARCHITECTURE
        </div>
      </div>

      {/* Right Form Container */}
      <div className="flex-1 flex flex-col justify-center items-center px-[24px] py-[80px] lg:px-[80px] overflow-y-auto">
        <div className="w-full max-w-xl">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-[8px] bg-primary flex items-center justify-center">
              <Store className="h-5 w-5 text-white" />
            </div>
            <span className="font-mono text-sm tracking-wider uppercase font-semibold text-[#0f172a]">
              DINEFLOW
            </span>
          </div>

          {!isSuccess ? (
            <div className="bg-card border border-[#e2e8f0] rounded-[8px] p-[24px] sm:p-[32px] backdrop-blur-sm shadow-xl shadow-slate-200/60">
              <div className="mb-8">
                <h2 className="text-[32px] font-normal leading-[1.1] text-[#0f172a]">
                  Reset your password
                </h2>
                <p className="text-[#64748b] text-[16px] leading-[1.6] mt-2">
                  Create a new password for your account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!token && (
                  <FormAlert>
                    This reset link is incomplete. Open the link from your email again, or{" "}
                    <Link to={AUTH_PATHS.forgotPassword} className="underline">request a new one</Link>.
                  </FormAlert>
                )}
                {reset.isError && (
                  <FormAlert>
                    {getErrorMessage(reset.error)}{" "}
                    <Link to={AUTH_PATHS.forgotPassword} className="underline">Request a new link</Link>
                  </FormAlert>
                )}
                <div className="space-y-1.5">
                  <Label htmlFor="password">New Password *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="••••••••"
                      className="pl-10 pr-10 bg-card border-[#e2e8f0] rounded-[8px] focus:border-primary text-[#0f172a] placeholder:text-[#94a3b8] font-sans"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <Button variant="ghost"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="h-auto border-0 absolute right-3.5 top-3 text-[#94a3b8] hover:text-[#0f172a] transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="confirmPassword">
                    Confirm New Password *
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#94a3b8]" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="••••••••"
                      className="pl-10 pr-10 bg-card border-[#e2e8f0] rounded-[8px] focus:border-primary text-[#0f172a] placeholder:text-[#94a3b8] font-sans"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <Button variant="ghost"
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="h-auto border-0 absolute right-3.5 top-3 text-[#94a3b8] hover:text-[#0f172a] transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-[#f1f5f9] border border-[#e2e8f0] rounded-[8px] space-y-2">
                  <p className="font-mono text-[12px] font-semibold text-[#64748b]">
                    PASSWORD MUST CONTAIN:
                  </p>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[12px] text-[#64748b]">
                    <span
                      className={`flex items-center gap-1.5 ${passwordCriteria.length ? "text-primary" : ""}`}
                    >
                      <Check className="h-3 w-3" /> 8+ chars
                    </span>
                    <span
                      className={`flex items-center gap-1.5 ${passwordCriteria.uppercase ? "text-primary" : ""}`}
                    >
                      <Check className="h-3 w-3" /> Uppercase
                    </span>
                    <span
                      className={`flex items-center gap-1.5 ${passwordCriteria.lowercase ? "text-primary" : ""}`}
                    >
                      <Check className="h-3 w-3" /> Lowercase
                    </span>
                    <span
                      className={`flex items-center gap-1.5 ${passwordCriteria.number ? "text-primary" : ""}`}
                    >
                      <Check className="h-3 w-3" /> Number
                    </span>
                  </div>
                  {formData.confirmPassword && !doPasswordsMatch && (
                    <p className="font-mono text-primary text-[12px] pt-1">
                      Passwords do not match.
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full mt-2 bg-primary hover:bg-primary/90 text-white rounded-[8px] h-11 font-mono text-[12px] font-semibold tracking-wider uppercase transition-colors"
                  disabled={
                    !isPasswordValid || !doPasswordsMatch || isSubmitting
                  }
                >
                  {isSubmitting ? "Resetting Password..." : "Reset Password"}
                </Button>
              </form>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card border border-[#e2e8f0] rounded-[8px] p-[32px] text-center space-y-6 shadow-xl shadow-slate-200/60"
            >
              <div className="mx-auto h-16 w-16 rounded-[9999px] bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                <ShieldCheck className="h-9 w-9" />
              </div>

              <div className="space-y-2">
                <h2 className="text-[32px] font-normal leading-[1.1] text-[#0f172a]">
                  Password reset successfully
                </h2>
                <p className="text-[#64748b] text-[16px] leading-[1.6] max-w-sm mx-auto">
                  Your password has been updated. You can now sign in with your
                  new password.
                </p>
              </div>

              <Button
                onClick={() => navigate(AUTH_PATHS.login)}
                className="w-full max-w-xs mx-auto bg-primary hover:bg-primary/90 text-white rounded-[8px] h-11 font-mono text-[12px] font-semibold tracking-wider uppercase transition-colors"
              >
                Back to Login <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
