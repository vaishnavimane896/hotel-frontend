import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, Loader2, Mail, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AUTH_PATHS } from "@/routes/paths";
import { getErrorMessage, getFieldErrors, useSignupCustomer } from "@/api/authApi";
import { AuthField, BRAND_BTN, FormAlert, PasswordField, SoftMark, rise, stagger } from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";

/** Customer account for the public website / customer dashboard. */
export default function CustomerSignup() {
  const location = useLocation();
  const signup = useSignupCustomer(location.state?.from);
  const [agreed, setAgreed] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "" });
  const fieldErrors = getFieldErrors(signup.error);

  const rules = {
    length: form.password.length >= 8,
    uppercase: /[A-Z]/.test(form.password),
    lowercase: /[a-z]/.test(form.password),
    number: /[0-9]/.test(form.password),
  };
  const passwordOk = Object.values(rules).every(Boolean);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    if (!passwordOk || !agreed || signup.isPending) return;
    signup.mutate({ ...form, fullName: form.fullName.trim(), email: form.email.trim(), phone: form.phone.trim() });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-[#fdf9f6] via-[#eef0ff] to-[#d9e0ff] p-4 font-sans text-[#0b1437] antialiased">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <Card className="gap-0 border-white bg-white/90 py-0 shadow-primary-300/40">
            <CardContent className="p-8 sm:p-10">
              <motion.div variants={stagger} initial="hidden" animate="show">
                <motion.div variants={rise} className="text-center">
                  <SoftMark round className="mx-auto mb-3 h-14 w-14" />
                  <h1 className="text-3xl font-extrabold leading-tight tracking-tight">Create your account</h1>
                  <p className="mx-auto mt-2 max-w-[18rem] text-sm leading-snug text-slate-500">
                    Order food, book tables and track everything in one place.
                  </p>
                </motion.div>

                <form onSubmit={onSubmit} className="mt-6 space-y-3.5">
                  {signup.isError && <FormAlert>{getErrorMessage(signup.error)}</FormAlert>}
                  <AuthField id="fullName" label="Full name" icon={User} placeholder="Jane Doe" autoComplete="name"
                    value={form.fullName} onChange={onChange} error={fieldErrors.fullName} required />
                  <AuthField id="email" type="email" label="Email" icon={Mail} placeholder="you@example.com" autoComplete="email"
                    value={form.email} onChange={onChange} error={fieldErrors.email} required />
                  <AuthField id="phone" type="tel" label="Phone (optional)" icon={Phone} placeholder="+91 98765 43210" autoComplete="tel"
                    value={form.phone} onChange={onChange} error={fieldErrors.phone} />
                  <PasswordField id="password" label="Password" placeholder="At least 8 characters" autoComplete="new-password"
                    value={form.password} onChange={onChange} error={fieldErrors.password} required />
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                    {[["length", "8+ characters"], ["lowercase", "Lowercase"], ["uppercase", "Uppercase"], ["number", "Number"]].map(([k, label]) => (
                      <li key={k} className={cn(rules[k] ? "text-emerald-600" : "text-slate-400")}>{rules[k] ? "✓" : "•"} {label}</li>
                    ))}
                  </ul>
                  <div className="flex items-start gap-2.5 pt-1">
                    <Checkbox id="terms" checked={agreed} onCheckedChange={(c) => setAgreed(!!c)} />
                    <Label htmlFor="terms" className="cursor-pointer text-xs font-normal leading-snug text-slate-600">
                      I agree to the Terms of Service and Privacy Policy.
                    </Label>
                  </div>
                  <Button type="submit" disabled={signup.isPending || !passwordOk || !agreed} className={cn(BRAND_BTN, "h-12 rounded-full")}>
                    {signup.isPending ? (
                      <span className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Creating account…</span>
                    ) : (
                      <span className="flex items-center gap-2">Create account <ArrowRight className="h-4 w-4" /></span>
                    )}
                  </Button>
                </form>

                <Separator className="my-5 bg-slate-200" />
                <p className="text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link to={AUTH_PATHS.login} state={location.state} className="font-bold text-primary-600 hover:text-primary-800">Sign in</Link>
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
