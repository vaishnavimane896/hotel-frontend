import SectionCard from "@/components/pages/owner/profile/ProfileSectionCard";
import { Settings } from "lucide-react";
import { motion } from "motion/react";

export default function ProfileAccountTab({
  accountRows,
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <SectionCard icon={Settings} title="Account Settings" subtitle="Manage your account preferences and plan.">
        <div className="space-y-3">
          {accountRows.map((row) => (
            <div key={row.label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
              <span className="text-xs font-semibold text-muted-foreground">{row.label}</span>
              <span className="text-xs font-bold text-foreground">{row.value}</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </motion.div>
  );
}
