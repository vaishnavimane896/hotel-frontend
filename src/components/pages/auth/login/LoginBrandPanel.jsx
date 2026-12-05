import { motion } from "motion/react";
import { Sparkles, ShieldCheck, LayoutGrid } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  BrandMark,
  FitBox,
  Lamp,
  Plant,
  stagger,
  rise,
} from "@/components/pages/auth/AuthFormKit";
import { FloorPreview } from "./FloorPreview";

const FEATURES = [
  { icon: LayoutGrid, title: "Live Floor Management", text: "Real-time table allocation & order sync." },
  { icon: ShieldCheck, title: "Role Delegations", text: "Granular permissions for staff & managers." },
];

/* ---------- Left: brand + value proposition ---------- */
export function LoginBrandPanel() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      animate="show"
      className="relative z-10 hidden h-full flex-col px-10 py-7 lg:flex lg:w-1/2 xl:px-14"
    >
      <motion.div variants={rise} className="flex items-center gap-3">
        <BrandMark className="h-12 w-12" />
        <Separator orientation="vertical" className="h-9" />
        <div className="leading-tight">
          <p className="text-xl font-extrabold tracking-wide">DINEFLOW</p>
          <p className="text-[11px] font-bold tracking-[0.22em] text-primary-600">
            ENTERPRISE OS
          </p>
        </div>
      </motion.div>

      <FitBox className="flex-1" innerClassName="space-y-6 py-2">
        <motion.div variants={rise}>
          <Badge className="h-auto gap-2 rounded-full border border-primary-200 bg-primary-100/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-primary-700">
            <Sparkles className="h-3.5 w-3.5" />
            Next-gen restaurant architecture
          </Badge>
        </motion.div>

        <motion.div variants={rise} className="relative min-h-[360px]">
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight xl:text-[52px]">
            Run your restaurant.
            <br />
            <span className="text-primary-600">Own every moment.</span>
          </h1>
          <p className="mt-4 max-w-[46%] text-[15px] leading-relaxed text-slate-600">
            Streamline floor logistics, real-time kitchen dispatch, and
            enterprise multi-chain analytics from a unified control dashboard.
          </p>

          <div className="absolute right-0 top-[112px] w-[52%]">
            <Lamp className="absolute -top-[112px] right-[18%] h-28 w-28" />
            <FloorPreview />
            <Plant className="absolute -bottom-3 -right-5 h-20 w-14" />
          </div>
        </motion.div>

        <motion.div variants={rise} className="grid grid-cols-2 gap-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="gap-0 bg-white/75 py-0">
              <CardContent className="flex items-center gap-3 p-4">
                <Icon className="h-7 w-7 shrink-0 text-primary-600" strokeWidth={1.75} />
                <div>
                  <p className="text-sm font-bold">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </FitBox>

      <motion.div variants={rise}>
        <Separator className="mb-3 bg-slate-200" />
        <div className="flex items-center justify-between text-xs tracking-wide text-slate-500">
          <span>© 2026 DINEFLOW INC.</span>
          <Badge variant="success" className="h-auto gap-2 px-3 py-1 text-[11px] font-semibold tracking-wide">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            SYSTEMS ONLINE
          </Badge>
        </div>
      </motion.div>
    </motion.section>
  );
}
