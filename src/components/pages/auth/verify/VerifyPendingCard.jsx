import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { MailCheck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/pages/auth/AuthFormKit";
import { getErrorMessage } from "@/api/authApi";
import { AUTH_PATHS } from "@/routes/paths";
import { VerifyIconCircle } from "./VerifyIconCircle";
import { CARD_MOTION } from "./verifyConfig";

/** Default "check your inbox" screen with resend action. */
export function VerifyPendingCard({ email, resend, canResend, onResend }) {
  const isResending = resend.isPending;
  const resendSuccess = resend.isSuccess;

  return (
    <motion.div
      {...CARD_MOTION}
      className="bg-card border border-[#e2e8f0] rounded-[8px] p-[24px] sm:p-[32px] backdrop-blur-sm shadow-xl shadow-slate-200/60"
    >
      <VerifyIconCircle
        icon={MailCheck}
        className="bg-primary/10 border border-primary/30 text-primary mb-6"
      />

      <div className="text-center mb-6">
        <h2 className="text-[32px] font-normal leading-[1.1] text-[#0f172a]">
          Verify your email
        </h2>
        <p className="text-[#64748b] text-[16px] leading-[1.6] mt-2">
          We've sent a verification link to your email address.
        </p>
      </div>

      {/* Email Box display */}
      <div className="p-4 bg-[#f1f5f9] border border-[#e2e8f0] rounded-[8px] text-center space-y-1 mb-6">
        <span className="font-mono text-[12px] uppercase text-[#64748b] font-semibold tracking-wider">
          REGISTERED EMAIL ADDRESS
        </span>
        <p className="text-[#0f172a] font-semibold text-[16px]">
          {email || "your inbox"}
        </p>
      </div>

      <p className="text-[#64748b] text-[14px] leading-[1.6] text-center mb-6">
        Please check your inbox and click the verification link to
        activate your account.
        <br />
        <span className="text-xs font-mono text-[#94a3b8] mt-1 block">
          The verification link will expire after 24 hours.
        </span>
      </p>

      {/* Resend success notice */}
      {resendSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-3 bg-emerald-50 border border-emerald-200 rounded-[8px] text-emerald-800 text-xs font-sans text-center"
        >
          Verification email sent successfully. Please check your
          inbox.
        </motion.div>
      )}

      {/* Email Not Received Troubleshooting Box */}
      <div className="p-4 bg-[#f1f5f9] border border-[#e2e8f0] rounded-[8px] space-y-2 mb-6">
        <p className="font-mono text-[12px] font-semibold text-[#0f172a] uppercase tracking-wider">
          Didn't receive the email?
        </p>
        <ul className="text-xs text-[#64748b] font-sans space-y-1 pl-4 list-disc">
          <li>Check your spam or junk folder</li>
          <li>Make sure your email address is correct</li>
          <li>Wait a few minutes and try again</li>
        </ul>
      </div>

      {resend.isError && <FormAlert className="mb-4">{getErrorMessage(resend.error)}</FormAlert>}
      {!canResend && (
        <p className="mb-4 text-center text-xs text-[#64748b]">
          <Link to={AUTH_PATHS.login} className="font-semibold text-primary hover:underline">Sign in</Link> to resend the verification email.
        </p>
      )}
      <Button
        onClick={onResend}
        disabled={isResending || !canResend}
        className="w-full bg-[#f1f5f9] border border-[#e2e8f0] text-[#0f172a] hover:bg-[#e2e8f0] rounded-[8px] h-11 font-mono text-[12px] font-semibold tracking-wider uppercase transition-colors"
      >
        {isResending ? (
          "Sending..."
        ) : (
          <span className="flex items-center justify-center gap-2">
            <RefreshCw className="h-4 w-4 text-primary" /> Resend
            Verification Email
          </span>
        )}
      </Button>

      <p className="mt-8 text-center text-xs font-mono text-[#64748b]">
        ALREADY VERIFIED?{" "}
        <Link
          to={AUTH_PATHS.login}
          className="text-primary font-semibold hover:underline"
        >
          LOG IN
        </Link>
      </p>
    </motion.div>
  );
}
