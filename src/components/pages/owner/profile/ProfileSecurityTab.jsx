import {
  Bell,
  ChevronRight,
  Download,
  Lock,
  Monitor,
  Shield,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionCard from "@/components/pages/owner/profile/ProfileSectionCard";
import { motion } from "motion/react";

export default function ProfileSecurityTab() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <SectionCard icon={Shield} title="Security Settings" subtitle="Keep your account safe.">
        <div className="space-y-3">
          {[
            { icon: Lock, label: "Change Password", sub: "Update your account password" },
            { icon: Bell, label: "Manage Notifications", sub: "Email & system notifications" },
            { icon: Monitor, label: "Connected Devices", sub: "Manage active sessions" },
            { icon: Download, label: "Download Data", sub: "Export your restaurant data" },
            { icon: Trash2, label: "Delete Account", sub: "Permanently delete your account", danger: true },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.label}
                type="button"
                variant="outline"
                className={`h-auto w-full justify-start gap-3 rounded-xl p-3.5 transition-all hover:shadow-sm ${item.danger ? "border-rose-200 bg-rose-50/50 hover:bg-rose-50" : "border-border bg-slate-50/50 hover:bg-card"}`}
              >
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${item.danger ? "bg-rose-100 text-rose-600" : "bg-primary-100 text-primary"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1 text-left">
                  <p className={`text-sm font-bold ${item.danger ? "text-rose-700" : "text-foreground"}`}>{item.label}</p>
                  <p className="text-[11px] text-slate-400">{item.sub}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </Button>
            );
          })}
        </div>
      </SectionCard>
    </motion.div>
  );
}
