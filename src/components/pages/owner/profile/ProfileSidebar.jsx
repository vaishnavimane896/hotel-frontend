import {
  Bell,
  Check,
  ChevronRight,
  Download,
  Lock,
  Monitor,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SideCard from "@/components/pages/owner/profile/ProfileSideCard";
import { motion } from "motion/react";

export default function ProfileSidebar({
  accountRows,
  completionItems,
  completionPct,
}) {
  return (
    <>
      <div className="lg:w-72 xl:w-80 space-y-4 shrink-0">
        {/* Profile Completion Card */}
        <SideCard title="Profile Completion">

          {/* Circle progress */}
          <div className="flex flex-col items-center mb-4">
            <div className="relative h-24 w-24 mb-2">
              <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#f3f4f6" strokeWidth="7" />
                <motion.circle
                  cx="40" cy="40" r="34"
                  fill="none"
                  stroke="#2d5bff"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: `0 ${2 * Math.PI * 34}` }}
                  animate={{ strokeDasharray: `${2 * Math.PI * 34 * completionPct / 100} ${2 * Math.PI * 34}` }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black text-foreground">{completionPct}%</span>
              </div>
            </div>
            <p className="text-xs font-bold text-slate-700">Profile Complete</p>
            <p className="text-[11px] text-slate-400">{completionPct === 100 ? "All set!" : "Finish the steps below"}</p>
          </div>

          <div className="space-y-2">
            {completionItems.map((item) => (
              <div key={item.label} className="flex items-center gap-2.5 text-xs">
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${item.done ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400"}`}>
                  {item.done ? <Check className="h-3 w-3" /> : <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />}
                </span>
                <span className={item.done ? "text-slate-700 font-medium" : "text-slate-400"}>{item.label}</span>
              </div>
            ))}
          </div>
        </SideCard>

        {/* Account Status */}
        <SideCard title="Account Status">
          <div className="space-y-2.5">
            {accountRows.map((row) => (
              <div key={row.label} className="flex items-start justify-between gap-2">
                <span className="text-[11px] text-slate-400 font-medium">{row.label}</span>
                <span className={`text-[11px] font-bold text-right ${row.green ? "text-emerald-600" : row.highlight ? "text-primary" : "text-foreground"}`}>
                  {row.green && <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1 align-middle" />}
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </SideCard>

        {/* Quick Actions */}
        <SideCard title="Quick Actions">
          <div className="space-y-2">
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
                  className={`h-auto w-full justify-start gap-3 rounded-xl p-2.5 text-left transition-all hover:shadow-sm ${item.danger ? "border-rose-100 hover:bg-rose-50" : "border-slate-100 hover:bg-primary-50/50"}`}
                >
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg shrink-0 ${item.danger ? "bg-rose-50 text-rose-600" : "bg-primary-50 text-primary"}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold truncate ${item.danger ? "text-rose-600" : "text-foreground"}`}>{item.label}</p>
                    <p className="text-[10px] text-slate-400 truncate">{item.sub}</p>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                </Button>
              );
            })}
          </div>
        </SideCard>
      </div>
    </>
  );
}
