import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AUTH_PATHS } from "@/routes/paths";
import {
  AuthField,
  PasswordField,
  SoftMark,
  FitBox,
  FormAlert,
  BRAND_BTN,
  stagger,
  rise,
} from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";
import { getErrorMessage } from "@/api/authApi";

const LINK_CLASS = "font-bold text-primary-600 hover:text-primary-800";

/* ---------- Right: login card ---------- */
export function LoginFormCard({
  formData,
  onChange,
  onSubmit,
  login,
  fieldErrors,
  location,
  rememberMe,
  onRememberChange,
  isSubmitting,
}) {
  return (
    <section className="relative z-10 h-full flex-1 p-4 lg:p-8">
      <FitBox className="h-full p-2" innerClassName="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="gap-0 border-white bg-white/90 py-0 shadow-primary-300/40">
            <CardContent className="p-8 sm:p-10">
              <motion.div variants={stagger} initial="hidden" animate="show">
                <motion.div variants={rise} className="text-center">
                  <SoftMark round className="mx-auto mb-3 h-14 w-14" />
                  <h2 className="text-[34px] font-extrabold leading-tight tracking-tight">
                    Welcome back
                  </h2>
                  <p className="mx-auto mt-2 max-w-[18rem] text-sm leading-snug text-slate-500">
                    Enter your credentials to access your restaurant
                    management suite.
                  </p>
                </motion.div>

                <form onSubmit={onSubmit} className="mt-7 space-y-4">
                  {!login.isError && location.state?.notice && <FormAlert tone="info">{location.state.notice}</FormAlert>}
                  {login.isError && <FormAlert>{getErrorMessage(login.error)}</FormAlert>}
                  <motion.div variants={rise}>
                    <AuthField
                      id="email"
                      type="email"
                      label="Business Email"
                      upper
                      icon={Mail}
                      placeholder="owner@restaurant.com"
                      autoComplete="email"
                      value={formData.email}
                      onChange={onChange}
                      error={fieldErrors.email}
                      required
                      className="h-12"
                    />
                  </motion.div>

                  <motion.div variants={rise}>
                    <PasswordField
                      id="password"
                      label="Password"
                      upper
                      placeholder="••••••••••••"
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={onChange}
                      error={fieldErrors.password}
                      required
                      className="h-12"
                      labelRight={
                        <Link
                          to={AUTH_PATHS.forgotPassword}
                          className="text-xs font-bold text-primary-600 hover:text-primary-800"
                        >
                          Forgot password?
                        </Link>
                      }
                    />
                  </motion.div>

                  <motion.div variants={rise} className="flex items-center gap-2.5">
                    <Checkbox
                      id="rememberMe"
                      checked={rememberMe}
                      onCheckedChange={(c) => onRememberChange(!!c)}
                    />
                    <Label htmlFor="rememberMe" className="cursor-pointer text-sm font-normal text-slate-700">
                      Remember terminal session
                    </Label>
                  </motion.div>

                  <motion.div variants={rise}>
                    <Button type="submit" disabled={isSubmitting} className={cn(BRAND_BTN, "h-14 rounded-full text-base")}>
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Signing in…
                        </span>
                      ) : (
                        <span className="group flex items-center gap-2">
                          Access Dashboard
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      )}
                    </Button>
                  </motion.div>
                </form>

                <motion.div variants={rise}>
                  <Separator className="my-5 bg-slate-200" />
                  <p className="text-center text-sm text-slate-500">
                    New restaurant?{" "}
                    <Link to={AUTH_PATHS.register} className={LINK_CLASS}>
                      Create an owner account
                    </Link>
                  </p>
                  <p className="mt-2 text-center text-sm text-slate-500">
                    Ordering as a guest?{" "}
                    <Link to={AUTH_PATHS.signup} state={location.state} className={LINK_CLASS}>
                      Create a customer account
                    </Link>
                  </p>
                </motion.div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </FitBox>
    </section>
  );
}
