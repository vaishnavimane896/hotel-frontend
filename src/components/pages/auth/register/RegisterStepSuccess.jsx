import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { OWNER_PATHS } from "@/routes/paths";
import { BRAND_BTN } from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";

export default function RegisterStepSuccess({ formData }) {
  const rows = [
    ["Restaurant", formData.restaurantName],
    ["Location", [formData.city, formData.state].filter(Boolean).join(", ")],
    ["Owner email", formData.email],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="gap-0 border-white bg-white/90 py-0 shadow-primary-300/40">
        <CardContent className="p-8 text-center sm:p-10">
          <div className="relative mx-auto h-20 w-20">
            <motion.span
              className="absolute inset-0 rounded-full bg-emerald-400/30"
              initial={{ scale: 0.8, opacity: 0.8 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="relative grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-400 shadow-lg shadow-emerald-500/30"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <motion.path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.25 }}
                />
              </svg>
            </motion.div>
          </div>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight">
            You're all set{formData.firstName ? `, ${formData.firstName}` : ""}!
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
            Your DineFlow account and flagship location are ready, and you are
            already signed in. We emailed a link to verify your address.
          </p>

          <Separator className="my-6 bg-slate-200" />

          <dl className="space-y-3 text-left text-sm">
            {rows.map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center justify-between gap-4"
              >
                <dt className="text-slate-500">{k}</dt>
                <dd className="truncate font-semibold text-slate-800">{v || "—"}</dd>
              </motion.div>
            ))}
          </dl>

          <Button
            render={<Link to={OWNER_PATHS.overview} />}
            className={cn(BRAND_BTN, "group mt-8")}
          >
            Open my dashboard
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
