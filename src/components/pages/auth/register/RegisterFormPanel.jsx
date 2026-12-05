import { AUTH_PATHS } from "@/routes/paths";
import { AnimatePresence, motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { FitBox, FormAlert, SoftMark } from "@/components/pages/auth/AuthFormKit";
import { Link } from "react-router-dom";
import RegisterStepAccountInfo from "@/components/pages/auth/register/RegisterStepAccountInfo";
import RegisterStepPlanSelection from "@/components/pages/auth/register/RegisterStepPlanSelection";
import RegisterStepRestaurantDetails from "@/components/pages/auth/register/RegisterStepRestaurantDetails";
import RegisterStepSuccess from "@/components/pages/auth/register/RegisterStepSuccess";
import Stepper from "@/components/pages/auth/register/RegisterStepper";
import { stepVariants } from "@/components/pages/auth/register/registerConfig";

export default function RegisterFormPanel({
  dir,
  doPasswordsMatch,
  formData,
  handleBack,
  handleChange,
  handleCheckboxChange,
  handleNext,
  handleSelectChange,
  handleSubmit,
  isPasswordValid,
  isSubmitting,
  isSuccess,
  passwordCriteria,
  step,
  submitError,
}) {
  return (
    <>
      <section className="relative z-10 h-full flex-1 p-4 lg:p-6">
        <FitBox className="h-full p-2" innerClassName="mx-auto max-w-[680px]">
          {!isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="gap-0 border-white bg-white/90 py-0 shadow-primary-300/40">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <SoftMark className="h-16 w-16" />
                    <div>
                      <h2 className="text-2xl font-extrabold tracking-tight sm:text-[32px] sm:leading-tight">
                        Create your account
                      </h2>
                      <p className="mt-0.5 text-sm text-slate-500">
                        Start managing your restaurant with DineFlow.
                      </p>
                    </div>
                  </div>

                  <Stepper step={step} />

                  <FormAlert className="mt-4">{submitError}</FormAlert>

                  <div className="mt-5">
                    <AnimatePresence mode="wait" custom={dir} initial={false}>
                      <motion.div
                        key={step}
                        custom={dir}
                        variants={stepVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        {step === 1 && (
                          <RegisterStepAccountInfo
                            formData={formData}
                            handleChange={handleChange}
                            handleNext={handleNext}
                            passwordCriteria={passwordCriteria}
                            isPasswordValid={isPasswordValid}
                            doPasswordsMatch={doPasswordsMatch}
                          />
                        )}
                        {step === 2 && (
                          <RegisterStepRestaurantDetails
                            formData={formData}
                            handleChange={handleChange}
                            handleNext={handleNext}
                            handleBack={handleBack}
                          />
                        )}
                        {step === 3 && (
                          <RegisterStepPlanSelection
                            formData={formData}
                            handleChange={handleChange}
                            handleSelectChange={handleSelectChange}
                            handleCheckboxChange={handleCheckboxChange}
                            handleSubmit={handleSubmit}
                            handleBack={handleBack}
                            isSubmitting={isSubmitting}
                          />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <p className="mt-4 text-center text-sm text-slate-500">
                    Already have an account?{" "}
                    <Link to={AUTH_PATHS.login} className="font-bold text-primary-600 hover:text-primary-800">
                      Sign in
                    </Link>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <RegisterStepSuccess formData={formData} />
          )}
        </FitBox>
      </section>
    </>
  );
}
