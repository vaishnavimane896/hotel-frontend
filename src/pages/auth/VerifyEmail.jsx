import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertOctagon, XCircle, ArrowRight } from "lucide-react";
import { useResendVerification, useVerifyEmail } from "@/api/authApi";
import useAuthStore from "@/stores/authStore";
import { AUTH_PATHS } from "@/routes/paths";
import { VerifyLogo } from "@/components/pages/auth/verify/VerifyLogo";
import { VerifyBrandPanel } from "@/components/pages/auth/verify/VerifyBrandPanel";
import { VerifyPendingCard } from "@/components/pages/auth/verify/VerifyPendingCard";
import { VerifyResultCard } from "@/components/pages/auth/verify/VerifyResultCard";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const user = useAuthStore((s) => s.user);
  const status = useAuthStore((s) => s.status);
  const updateUser = useAuthStore((s) => s.updateUser);
  const verify = useVerifyEmail();
  const resend = useResendVerification();
  const email = user?.email || "";

  // pending (waiting for the email) | success | expired | invalid | checking
  const [verificationStatus, setVerificationStatus] = useState(token ? "checking" : "pending");
  const verifiedToken = useRef(null);

  useEffect(() => {
    if (!token || verifiedToken.current === token) return;
    verifiedToken.current = token;
    verify.mutate(token, {
      onSuccess: () => {
        updateUser({ emailVerified: true });
        setVerificationStatus("success");
      },
      onError: (error) => setVerificationStatus(error?.response?.status === 400 ? "expired" : "invalid"),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const canResend = status === "authenticated";
  const handleResendEmail = () => {
    if (canResend) resend.mutate();
  };

  return (
    <div className="min-h-screen w-full flex bg-[#f8fafc] text-[#0f172a] font-serif antialiased selection:bg-primary selection:text-white">
      <VerifyBrandPanel />

      {/* Right Form Container */}
      <div className="flex-1 flex flex-col justify-center items-center px-[24px] py-[80px] lg:px-[80px] overflow-y-auto">
        <div className="w-full max-w-xl">
          <VerifyLogo className="lg:hidden mb-8" />

          <AnimatePresence mode="wait">
            {verificationStatus === "checking" && (
              <motion.div key="checking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-sm text-[#64748b]" role="status">
                Verifying your email…
              </motion.div>
            )}

            {verificationStatus === "pending" && (
              <VerifyPendingCard
                key="pending"
                email={email}
                resend={resend}
                canResend={canResend}
                onResend={handleResendEmail}
              />
            )}

            {verificationStatus === "success" && (
              <VerifyResultCard
                key="success"
                icon={CheckCircle2}
                iconClassName="bg-primary/10 border border-primary/30 text-primary"
                title="Email verified successfully!"
                description={
                  <>
                    Your email address has been verified.
                    <br />
                    Your Restaurant SaaS account is now ready.
                  </>
                }
                onAction={() => navigate(AUTH_PATHS.login)}
              >
                Continue to Login <ArrowRight className="ml-2 h-4 w-4" />
              </VerifyResultCard>
            )}

            {verificationStatus === "expired" && (
              <VerifyResultCard
                key="expired"
                icon={AlertOctagon}
                iconClassName="bg-amber-50 border border-amber-200 text-amber-600"
                title="Verification link expired"
                description={
                  <>
                    This verification link has expired.
                    <br />
                    Request a new verification link to continue.
                  </>
                }
                onAction={() => setVerificationStatus("pending")}
              >
                Resend Verification Email
              </VerifyResultCard>
            )}

            {verificationStatus === "invalid" && (
              <VerifyResultCard
                key="invalid"
                icon={XCircle}
                iconClassName="bg-red-50 border border-red-200 text-red-600"
                title="Invalid verification link"
                description={
                  <>
                    This verification link is invalid or has already been used.
                    <br />
                    Please request a new verification email.
                  </>
                }
                onAction={() => setVerificationStatus("pending")}
              >
                Resend Verification Email
              </VerifyResultCard>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
