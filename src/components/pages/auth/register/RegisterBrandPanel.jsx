import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Cloud,
  ConciergeBell,
  MonitorSmartphone,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import {
  BrandMark,
  FitBox,
  rise,
  stagger,
} from "@/components/pages/auth/AuthFormKit";
import LaptopPreview from "@/components/pages/auth/register/LaptopPreview";
import { Separator } from "@/components/ui/separator";
import { motion } from "motion/react";

export default function RegisterBrandPanel() {
  return (
    <>
      <motion.section
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative z-10 hidden h-full flex-col px-10 py-7 lg:flex lg:w-[50%] xl:px-14"
      >
        <motion.div variants={rise} className="flex items-center gap-3">
          <BrandMark className="h-12 w-12" />
          <Separator orientation="vertical" className="h-8" />
          <span className="text-2xl font-extrabold tracking-wide">DINEFLOW</span>
        </motion.div>

        <FitBox className="flex-1" innerClassName="space-y-5 py-2">
          <motion.div variants={rise}>
            <Badge className="h-auto gap-2 rounded-full border border-primary-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-primary-700">
              <Sparkles className="h-3.5 w-3.5" />
              Restaurant Operations SaaS
            </Badge>
          </motion.div>

          <motion.h1
            variants={rise}
            className="text-4xl font-extrabold leading-[1.08] tracking-tight xl:text-[52px]"
          >
            Manage your restaurant
            <br />
            smarter with <span className="text-primary-600">DineFlow.</span>
          </motion.h1>

          <motion.p variants={rise} className="max-w-md text-[15px] leading-relaxed text-slate-600">
            Everything you need to handle orders, staff, menus, inventory and
            multiple branches in one powerful platform.
          </motion.p>

          <motion.div variants={rise} className="flex items-center">
            {[
              { icon: ConciergeBell, label: "Orders & Tables" },
              { icon: Users, label: "Staff & Roles" },
              { icon: BarChart3, label: "Menus & Inventory" },
            ].map(({ icon: Icon, label }, i) => (
              <div key={label} className="flex items-center">
                {i > 0 && <Separator orientation="vertical" className="mx-5 h-9 bg-slate-300" />}
                <div className="flex items-center gap-2.5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/80 text-primary-600 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold leading-tight">{label}</span>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={rise} className="pt-3">
            <LaptopPreview />
          </motion.div>
        </FitBox>

        <motion.div
          variants={rise}
          className="flex items-center justify-between gap-3 rounded-full bg-white/85 px-6 py-3 text-sm shadow-sm backdrop-blur"
        >
          {[
            { icon: Zap, label: "Set up in minutes" },
            { icon: Cloud, label: "Cloud based & secure" },
            { icon: MonitorSmartphone, label: "Works across devices" },
          ].map(({ icon: Icon, label }, i) => (
            <div key={label} className="flex items-center gap-3">
              {i > 0 && <Separator orientation="vertical" className="h-5 bg-slate-300" />}
              <span className="flex items-center gap-2 text-slate-700">
                <Icon className="h-4 w-4 text-primary-600" />
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.section>
    </>
  );
}
